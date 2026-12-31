import * as fs from 'fs';
import tasks = require('azure-pipelines-task-lib/task');
import { isValidSysId } from './image-rewrite';

// Re-exported so this task's existing importers keep one import site, while the
// guard itself lives in the module the other two tasks share.
export { sanitizeOutputVariableValue } from './output-variable';

/**
 * Collapse any newline-family character (CR, LF, CRLF, and the Unicode
 * line/paragraph separators U+2028/U+2029 -- a JSON \u-escape can carry one
 * of the latter two through JSON.parse just like \n) in a value about to be
 * interpolated into a single-line console/manifest log line. The
 * `##[manifest] ...` line (and PublishKbArticleV1's ArticleNumberLine/
 * ArticleIdLine/WorkflowStateLine lines) are meant to be exactly one line
 * each -- without this, an embedded newline in an author/ServiceNow-supplied
 * field could smuggle in a fake ##vso[...]/##[...] logging command that the
 * agent would then interpret as a separate line (#693).
 */
export function sanitizeForSingleLineEcho(value: string): string {
    return value.replace(/\r\n|[\r\n\u2028\u2029]/g, ' ');
}

/** Upper bound on a kb-manifest file before it is read into memory and parsed. */
const MANIFEST_MAX_BYTES = 5 * 1024 * 1024;

/**
 * Append an article entry to the kb-manifest JSON file.
 *
 * `manifestPath` deliberately carries no path-containment check (#123 finding 3).
 * It comes from the `emitManifest` task input -- a plain string the pipeline
 * operator writes in YAML -- with no repo-content or ServiceNow-response
 * component anywhere in the path it takes to get here (traced end to end:
 * `index.ts` reads it once via `tasks.getInput` and passes it straight through
 * `emitArticleOutput` to this function; nothing derived from `article` ever
 * touches it). That is the same operator-vs-content distinction that made
 * `includes.ts`/`image-rewrite.ts`'s symlink-escape findings real (#141) and
 * this one not: there is no untrusted input that could plant a path here for a
 * containment check to catch. All 6 `Real*Succeeds` fixtures set it to a
 * `os.tmpdir()`-based path outside any working-directory concept by
 * construction -- containing it against `process.cwd()` (or against
 * `System.DefaultWorkingDirectory`, the ADO checkout root) breaks that
 * real, deliberate usage rather than closing a gap. Mutation-verified: adding
 * a naive `process.cwd()`-based guard here fails 14 tests across the 6 fixtures
 * plus 8 unit tests; see #123's closing comment.
 *
 * That said, this function does more with `manifestPath` than a plain write:
 * it opens and reads whatever is already there, and on a parse failure renames
 * it aside to a `.bak` file before writing a fresh manifest. The read is
 * TOCTOU-hardened (one fd, opened once -- see the comment below), but the
 * later rename and write re-open `manifestPath` as a bare path string, so
 * there is a window between the read and the rename/write where the path
 * could resolve to a different file than what was just read. This is a real
 * property of the function, not a containment problem, and a directory-bound
 * containment check would not close it -- it does not stop a write from
 * landing on the wrong file inside an already-allowed directory. Left as a
 * documented residual, not a defect: the path is still operator-supplied, so
 * this is not attacker-reachable under this repo's threat model.
 */
export function appendToManifest(manifestPath: string, entry: Record<string, unknown>): void {
    let entries: unknown[] = [];
    // Opened once and read via that same descriptor (not an existsSync +
    // readFileSync pair on the path) so there is no window between the
    // existence check and the read where the path could be repointed at a
    // different file (TOCTOU / CWE-367).
    let fd: number | undefined;
    try {
        fd = fs.openSync(manifestPath, 'r');
    } catch {
        fd = undefined; // Missing (or otherwise unopenable) -- start from an empty manifest.
    }
    if (fd !== undefined) {
        try {
            // Bound the read before buffering it whole: the descriptor points at an
            // operator-chosen path, so the file is not necessarily this task's own
            // manifest. fstat (not stat) so the size is measured on the SAME
            // descriptor that is about to be read, preserving the TOCTOU property
            // the openSync above exists for. A real manifest is a few KB.
            const size = fs.fstatSync(fd).size;
            if (size > MANIFEST_MAX_BYTES) {
                throw new Error(`manifest ${manifestPath} is ${size} bytes, above the ${MANIFEST_MAX_BYTES}-byte cap`);
            }
            entries = JSON.parse(fs.readFileSync(fd, 'utf-8'));
            if (!Array.isArray(entries)) {
                throw new Error('it is not a list of articles');
            }
        } catch (e: unknown) {
            // The manifest exists but is unreadable/corrupt. Do NOT silently reset it
            // to [] -- that would overwrite and permanently discard every prior article
            // mapping. Preserve the original as a timestamped .bak and warn loudly so
            // the prior entries can be recovered.
            const backup = `${manifestPath}.corrupt-${Date.now()}.bak`;
            try {
                fs.renameSync(manifestPath, backup);
                console.warn(tasks.loc('ManifestCorruptBackedUp', manifestPath, e, backup));
            } catch {
                console.warn(tasks.loc('ManifestCorruptNoBackup', manifestPath, e));
            }
            entries = [];
        } finally {
            fs.closeSync(fd);
        }
    }
    entries.push(entry);
    try {
        fs.writeFileSync(manifestPath, JSON.stringify(entries, null, 2), 'utf-8');
        console.log(tasks.loc('ManifestUpdated', manifestPath));
    } catch (e: unknown) {
        // Deliberately non-fatal: the ServiceNow write already succeeded, so
        // failing here would be misleading. Surfaced as a pipeline warning
        // (visible in the build summary) rather than a console line, because a
        // lost manifest entry can mean a later run without a sourceKey fails to
        // resolve this article and creates a duplicate (#564).
        tasks.warning(tasks.loc('ManifestWriteFailed', manifestPath, e));
    }
}

/** Write article info to a KB<number>.json file (legacy mode). */
export function outputArticleInfoToJson(article: Record<string, unknown>): void {
    // `number` comes straight from the ServiceNow response and is used here as a
    // FILE PATH relative to the working directory. Unvalidated, a response field
    // of the form '../../evil' (or one carrying a separator or NUL) would steer
    // this write outside the working directory entirely. Constrain it to the
    // shape the task's own reader can find again -- KB_ARTICLE_JSON_NAME_RE
    // below only ever matches `KB<...>.json` / `article_info.json` in the
    // current directory -- so anything else is not merely unsafe, it is a file
    // findKbArticleJson could never resolve.
    const rawNumber = (article['number'] as string) || 'article_info';
    const number = /^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(rawNumber) ? rawNumber : 'article_info';
    if (number !== rawNumber) {
        tasks.warning(`ServiceNow article number '${sanitizeForSingleLineEcho(String(rawNumber))}' is not a safe file name; writing article_info.json instead.`);
    }
    const filename = `${number}.json`;
    const info = {
        article_id: article['sys_id'],
        kb_id: article['kb_knowledge_base'],
        number,
        title: article['short_description'],
        workflow_state: article['workflow_state'],
        author: article['author'],
    };
    try {
        fs.writeFileSync(filename, JSON.stringify(info, null, 2), 'utf-8');
        console.log(tasks.loc('ArticleInfoSaved', filename));
    } catch (e: unknown) {
        // Same deliberate non-fatal tradeoff as appendToManifest above: the
        // legacy KB<number>.json is the lookup mechanism for later runs, so a
        // lost write is surfaced as a pipeline warning (#564).
        tasks.warning(tasks.loc('ArticleInfoSaveFailed', e));
    }
}

/**
 * Emit the backward-compatible manifest log line to stdout, then either
 * append to manifest file (new mode) or write legacy KB*.json file.
 */
export function emitArticleOutput(
    article: Record<string, unknown>,
    sourceKey: string | undefined,
    manifestPath: string | undefined,
    kbId: string | undefined,
): void {
    const sysId = article['sys_id'] as string;
    const number = article['number'] as string;

    if (sourceKey) {
        // The article's own sys_id comes from the same (semi-trusted) ServiceNow
        // response as an attachment sys_id -- validate it with the same strict
        // 32-hex-char check the URL/HTML sinks already use (image-rewrite.ts),
        // and neutralize embedded newlines in every interpolated field, before
        // echoing this single-line log entry (#693). Only the ECHOED copy is
        // validated/sanitized this way -- the manifest file entry below keeps
        // the raw values so a merely format-surprising (but real) sys_id is
        // never corrupted in the persisted duplicate-detection record.
        const sysIdForEcho = isValidSysId(sysId) ? sysId : '(invalid-sys_id)';
        if (sysIdForEcho === '(invalid-sys_id)') {
            tasks.warning(tasks.loc('ArticleSysIdInvalidForEcho', sysId));
        }
        // Log-scrapers depend on this exact format — do not change.
        process.stdout.write(`##[manifest] source_key=${sanitizeForSingleLineEcho(sourceKey)} sys_id=${sysIdForEcho} number=${sanitizeForSingleLineEcho(number)}\n`);
    }

    if (manifestPath) {
        const kbField = article['kb_knowledge_base'];
        let resolvedKb = kbId;
        if (!resolvedKb) {
            if (typeof kbField === 'object' && kbField !== null) {
                resolvedKb = (kbField as { value: string }).value;
            } else {
                resolvedKb = kbField as string;
            }
        }
        appendToManifest(manifestPath, {
            source_key: sourceKey,
            sys_id: sysId,
            number,
            kb_id: resolvedKb,
            title: article['short_description'],
            workflow_state: article['workflow_state'],
        });
    } else {
        outputArticleInfoToJson(article);
    }
}

/**
 * Matches only the filenames this task's own legacy `outputArticleInfoToJson`
 * writes: `KB<number>.json` (ServiceNow KB article numbers, e.g. KB0001234) or
 * the `article_info.json` fallback used when the article has no number yet.
 */
const KB_ARTICLE_JSON_NAME_RE = /^(KB\S*|article_info)\.json$/i;

/**
 * Find a KB article JSON file in the current working directory.
 * Returns parsed data if a file with `article_id` is found, null otherwise.
 *
 * Only filenames matching the exact convention this task's own legacy writer
 * uses (KB_ARTICLE_JSON_NAME_RE) are considered — an earlier, unrelated build
 * step could otherwise drop an arbitrary *.json file into the working
 * directory (e.g. a stray manifest, lockfile-adjacent artifact, or a
 * maliciously-placed file) and, with no filename pinning, have it picked up
 * as the KB article identity source (a confused-deputy risk: this function
 * feeds directly into which ServiceNow article gets updated). When more than
 * one matching file is present, the most recently modified one is used (not
 * directory-listing order, which is filesystem-dependent and not meaningful).
 */
export function findKbArticleJson(): Record<string, unknown> | null {
    let jsonFiles: string[];
    try {
        jsonFiles = fs.readdirSync('.').filter(f => KB_ARTICLE_JSON_NAME_RE.test(f));
    } catch (error) {
        // ENOENT on '.' (the working directory itself gone -- deleted mid-run,
        // an unmounted volume) is the one case indistinguishable from "no
        // matching file present" in substance, since either way there is
        // nothing to read; anything else (EACCES, ENOTDIR, ...) is a real
        // environment problem masquerading as "no KB JSON found" if left
        // silent, so surface it for whoever investigates an unexpected
        // "article created instead of updated" outcome (suite-scope residual of
        // azure-pipelines-terraform#1113 finding 5; #1126 fixed the source copy).
        const code = (error as NodeJS.ErrnoException)?.code;
        if (code !== 'ENOENT') {
            tasks.warning(tasks.loc('KbArticleJsonScanFailed', code ?? String(error)));
        }
        return null;
    }
    const candidates: { filename: string; mtimeMs: number; data: Record<string, unknown> }[] = [];
    for (const filename of jsonFiles) {
        try {
            const data = JSON.parse(fs.readFileSync(filename, 'utf-8'));
            if (data['article_id']) {
                candidates.push({ filename, mtimeMs: fs.statSync(filename).mtimeMs, data });
            }
        } catch {
            continue;
        }
    }
    if (candidates.length === 0) {
        return null;
    }
    if (candidates.length > 1) {
        console.warn(tasks.loc('MultipleKbJsonFilesFound', candidates.map(c => c.filename).join(', ')));
    }
    candidates.sort((a, b) => b.mtimeMs - a.mtimeMs);
    console.log(tasks.loc('FoundKbJsonFile', candidates[0].filename));
    return candidates[0].data;
}

/**
 * Extract the `kb-key:` value from the YAML front-matter of a markdown file.
 * Throws if the file cannot be read or the key is missing.
 */
export function readFrontMatterKey(filepath: string): string {
    let content: string;
    try {
        content = fs.readFileSync(filepath, 'utf-8');
    } catch (e: unknown) {
        throw new Error(`Error reading '${filepath}': ${e}`);
    }

    const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!match) {
        throw new Error(`No YAML front-matter found in '${filepath}'.`);
    }

    const frontMatter = match[1];
    const keyMatch = frontMatter.match(/^kb-key:\s*(.+)$/m);
    if (!keyMatch) {
        throw new Error(`No 'kb-key:' field found in front-matter of '${filepath}'.`);
    }

    return keyMatch[1].trim().replace(/^["']|["']$/g, '');
}
