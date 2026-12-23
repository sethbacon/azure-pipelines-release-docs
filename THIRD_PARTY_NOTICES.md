# Third-party notices

The `.vsix` this repository publishes bundles each task's pruned production
`node_modules`, so the packages below ship inside it. They remain under their own
licences and copyrights; nothing here relicenses them.

This file is REQUIRED by `scripts/check-package-composition.js` once any task
bundles dependencies (`requiredWhenBundling`), and the release build runs that
gate after `npm ci` and `npm prune --production` — so an unattributed bundle
fails the release rather than shipping quietly.

The authoritative, machine-readable inventory is the per-task CycloneDX SBOM
attested against the published `.vsix` (`sbom-changelogv1.cdx.json`,
`sbom-markdown2htmlv1.cdx.json`, `sbom-publishkbarticlev1.cdx.json`). This file
is the human-readable attribution for the same closure.

Regenerate with `node scripts/generate-third-party-notices.js` after `npm run deps`.
Membership is each task's lockfile minus its dev-only entries, which is what
`npm prune --omit=dev` leaves, so the result is the same whether or not the tree
has been pruned.

A dependency update moves a lockfile and not this file, so between releases it
can trail `main`. It is regenerated on the Release PR
(`.github/workflows/release-pr-minor-bumps.yml`), and the release build runs the
generator with `--check` and refuses a copy that does not match what it bundles.

## PipelineChangelog

Bundled packages: 20

| Package | Version | Licence |
| --- | --- | --- |
| [@4cloudguru/pipeline-task-ado](https://github.com/4cloudguru/pipeline-task-ado) | 0.11.1 | Apache-2.0 |
| [@4cloudguru/pipeline-task-core](https://github.com/4cloudguru/pipeline-task-core) | 0.9.3 | Apache-2.0 |
| agent-base | 6.0.2 | MIT |
| [azure-pipelines-task-lib](https://github.com/Microsoft/azure-pipelines-task-lib) | 5.283.3 | MIT |
| balanced-match | 4.0.4 | MIT |
| [brace-expansion](https://github.com/juliangruber/brace-expansion) | 5.0.12 | MIT |
| debug | 4.4.3 | MIT |
| follow-redirects | 1.16.2 | MIT |
| https-proxy-agent | 5.0.1 | MIT |
| mime-db | 1.52.0 | MIT |
| mime-types | 2.1.35 | MIT |
| minimatch | 3.1.5 | ISC |
| ms | 2.1.3 | MIT |
| [nodejs-file-downloader](https://github.com/ibrod83/nodejs-file-downloader) | 4.13.0 | ISC |
| q | 1.5.1 | MIT |
| sanitize-filename | 1.6.4 | WTFPL OR ISC |
| [semver](https://github.com/npm/node-semver) | 5.7.3 | ISC |
| [truncate-utf8-bytes](https://github.com/parshap/truncate-utf8-bytes) | 1.0.2 | WTFPL |
| [undici](https://github.com/nodejs/undici) | 6.29.2 | MIT |
| [utf8-byte-length](https://github.com/parshap/utf8-byte-length) | 1.0.5 | (WTFPL OR MIT) |

## PipelineMarkdown2Html

Bundled packages: 64

| Package | Version | Licence |
| --- | --- | --- |
| agent-base | 6.0.2 | MIT |
| argparse | 2.0.1 | Python-2.0 |
| [azure-pipelines-task-lib](https://github.com/Microsoft/azure-pipelines-task-lib) | 5.283.3 | MIT |
| balanced-match | 4.0.4 | MIT |
| [boolbase](https://github.com/fb55/boolbase) | 1.0.0 | ISC |
| [brace-expansion](https://github.com/juliangruber/brace-expansion) | 5.0.12 | MIT |
| cheerio | 1.2.0 | MIT |
| cheerio-select | 2.1.0 | BSD-2-Clause |
| css-select | 5.2.2 | BSD-2-Clause |
| [css-what](https://github.com/fb55/css-what) | 8.1.0 | BSD-2-Clause |
| [dayjs](https://github.com/iamkun/dayjs) | 1.11.23 | MIT |
| debug | 4.4.3 | MIT |
| dom-serializer | 2.0.0 | MIT |
| [dom-serializer](https://github.com/cheeriojs/dom-serializer) | 3.2.0 | MIT |
| domelementtype | 2.3.0 | BSD-2-Clause |
| domelementtype | 3.0.0 | BSD-2-Clause |
| domhandler | 5.0.3 | BSD-2-Clause |
| domhandler | 6.0.1 | BSD-2-Clause |
| domutils | 3.2.2 | BSD-2-Clause |
| domutils | 4.1.2 | BSD-2-Clause |
| encoding-sniffer | 0.2.1 | MIT |
| entities | 4.5.0 | BSD-2-Clause |
| [entities](https://github.com/fb55/entities) | 7.0.1 | BSD-2-Clause |
| [entities](https://github.com/fb55/entities) | 8.0.0 | BSD-2-Clause |
| [entities](https://github.com/fb55/entities) | 9.0.0 | BSD-2-Clause |
| escape-string-regexp | 4.0.0 | MIT |
| follow-redirects | 1.16.2 | MIT |
| highlight.js | 11.12.0 | BSD-3-Clause |
| htmlparser2 | 10.1.0 | MIT |
| htmlparser2 | 12.0.0 | MIT |
| https-proxy-agent | 5.0.1 | MIT |
| iconv-lite | 0.6.3 | MIT |
| is-plain-object | 5.1.0 | MIT |
| js-yaml | 4.3.2 | MIT |
| [launder](https://github.com/apostrophecms/apostrophe) | 1.7.2 | MIT |
| linkify-it | 5.0.2 | MIT |
| markdown-it | 14.3.3 | MIT |
| mdurl | 2.0.0 | MIT |
| mime-db | 1.52.0 | MIT |
| mime-types | 2.1.35 | MIT |
| minimatch | 3.1.5 | ISC |
| ms | 2.1.3 | MIT |
| nanoid | 3.3.18 | MIT |
| [nodejs-file-downloader](https://github.com/ibrod83/nodejs-file-downloader) | 4.13.0 | ISC |
| [nth-check](https://github.com/fb55/nth-check) | 2.1.1 | BSD-2-Clause |
| [parse-srcset](https://github.com/albell/parse-srcset) | 1.0.2 | MIT |
| parse5 | 8.1.1 | MIT |
| parse5-htmlparser2-tree-adapter | 7.1.0 | MIT |
| parse5-parser-stream | 7.1.2 | MIT |
| picocolors | 1.1.1 | ISC |
| postcss | 8.5.23 | MIT |
| [punycode.js](https://github.com/mathiasbynens/punycode.js) | 2.3.1 | MIT |
| q | 1.5.1 | MIT |
| [safer-buffer](https://github.com/ChALkeR/safer-buffer) | 2.1.2 | MIT |
| sanitize-filename | 1.6.4 | WTFPL OR ISC |
| [sanitize-html](https://github.com/apostrophecms/apostrophe) | 2.18.2 | MIT |
| [semver](https://github.com/npm/node-semver) | 5.7.3 | ISC |
| source-map-js | 1.2.2 | BSD-3-Clause |
| [truncate-utf8-bytes](https://github.com/parshap/truncate-utf8-bytes) | 1.0.2 | WTFPL |
| uc.micro | 2.1.0 | MIT |
| [undici](https://github.com/nodejs/undici) | 7.30.1 | MIT |
| [utf8-byte-length](https://github.com/parshap/utf8-byte-length) | 1.0.5 | (WTFPL OR MIT) |
| whatwg-encoding | 3.1.1 | MIT |
| whatwg-mimetype | 4.0.0 | MIT |

## PipelinePublishKbArticle

Bundled packages: 59

| Package | Version | Licence |
| --- | --- | --- |
| [@4cloudguru/pipeline-task-ado](https://github.com/4cloudguru/pipeline-task-ado) | 0.11.1 | Apache-2.0 |
| [@4cloudguru/pipeline-task-core](https://github.com/4cloudguru/pipeline-task-core) | 0.9.3 | Apache-2.0 |
| agent-base | 6.0.2 | MIT |
| [azure-pipelines-task-lib](https://github.com/Microsoft/azure-pipelines-task-lib) | 5.283.3 | MIT |
| balanced-match | 4.0.4 | MIT |
| [boolbase](https://github.com/fb55/boolbase) | 1.0.0 | ISC |
| [brace-expansion](https://github.com/juliangruber/brace-expansion) | 5.0.12 | MIT |
| cheerio | 1.2.0 | MIT |
| cheerio-select | 2.1.0 | BSD-2-Clause |
| css-select | 5.2.2 | BSD-2-Clause |
| [css-what](https://github.com/fb55/css-what) | 8.1.0 | BSD-2-Clause |
| [dayjs](https://github.com/iamkun/dayjs) | 1.11.23 | MIT |
| debug | 4.4.3 | MIT |
| dom-serializer | 2.0.0 | MIT |
| [dom-serializer](https://github.com/cheeriojs/dom-serializer) | 3.2.0 | MIT |
| domelementtype | 2.3.0 | BSD-2-Clause |
| domelementtype | 3.0.0 | BSD-2-Clause |
| domhandler | 5.0.3 | BSD-2-Clause |
| domhandler | 6.0.1 | BSD-2-Clause |
| domutils | 3.2.2 | BSD-2-Clause |
| domutils | 4.1.2 | BSD-2-Clause |
| encoding-sniffer | 0.2.1 | MIT |
| entities | 4.5.0 | BSD-2-Clause |
| [entities](https://github.com/fb55/entities) | 7.0.1 | BSD-2-Clause |
| [entities](https://github.com/fb55/entities) | 8.0.0 | BSD-2-Clause |
| [entities](https://github.com/fb55/entities) | 9.0.0 | BSD-2-Clause |
| escape-string-regexp | 4.0.0 | MIT |
| follow-redirects | 1.16.2 | MIT |
| htmlparser2 | 10.1.0 | MIT |
| htmlparser2 | 12.0.0 | MIT |
| https-proxy-agent | 5.0.1 | MIT |
| iconv-lite | 0.6.3 | MIT |
| is-plain-object | 5.1.0 | MIT |
| [launder](https://github.com/apostrophecms/apostrophe) | 1.7.2 | MIT |
| mime-db | 1.52.0 | MIT |
| mime-types | 2.1.35 | MIT |
| minimatch | 3.1.5 | ISC |
| ms | 2.1.3 | MIT |
| nanoid | 3.3.20 | MIT |
| [nodejs-file-downloader](https://github.com/ibrod83/nodejs-file-downloader) | 4.13.0 | ISC |
| [nth-check](https://github.com/fb55/nth-check) | 2.1.1 | BSD-2-Clause |
| [parse-srcset](https://github.com/albell/parse-srcset) | 1.0.2 | MIT |
| parse5 | 8.1.1 | MIT |
| parse5-htmlparser2-tree-adapter | 7.1.0 | MIT |
| parse5-parser-stream | 7.1.2 | MIT |
| picocolors | 1.1.1 | ISC |
| postcss | 8.5.29 | MIT |
| q | 1.5.1 | MIT |
| [safer-buffer](https://github.com/ChALkeR/safer-buffer) | 2.1.2 | MIT |
| sanitize-filename | 1.6.4 | WTFPL OR ISC |
| [sanitize-html](https://github.com/apostrophecms/apostrophe) | 2.18.2 | MIT |
| [semver](https://github.com/npm/node-semver) | 5.7.3 | ISC |
| source-map-js | 1.2.2 | BSD-3-Clause |
| [truncate-utf8-bytes](https://github.com/parshap/truncate-utf8-bytes) | 1.0.2 | WTFPL |
| [undici](https://github.com/nodejs/undici) | 6.29.2 | MIT |
| [undici](https://github.com/nodejs/undici) | 7.30.1 | MIT |
| [utf8-byte-length](https://github.com/parshap/utf8-byte-length) | 1.0.5 | (WTFPL OR MIT) |
| whatwg-encoding | 3.1.1 | MIT |
| whatwg-mimetype | 4.0.0 | MIT |
