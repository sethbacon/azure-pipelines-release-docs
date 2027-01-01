# Changelog

> **0.1.0 through 0.1.6 were never released.** Each exists only as a *draft* GitHub Release, and
> GitHub does not create a Git tag for a draft, so this repository has no tags at all
> (`git ls-remote --tags origin` is empty). Unable to find a previous release to anchor on,
> release-please re-read the whole history on every run: that is why the same commits appear under
> every heading below, why the `compare/v0.1.5...v0.1.6` links do not resolve, and why the version
> advanced on pushes that shipped nothing. `force-tag-creation` is now set alongside `draft` in
> `.release-please-config.json`, so the next release cuts a real tag and the entry after this one
> lists only new commits. Nothing was ever published to the Visual Studio Marketplace under any of
> these versions.

## [1.2.2](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v1.2.1...v1.2.2) (2027-01-01)


### Bug Fixes

* **deps:** update js-yaml and glob for new advisories ([#364](https://github.com/sethbacon/azure-pipelines-release-docs/issues/364)) ([5b96b1b](https://github.com/sethbacon/azure-pipelines-release-docs/commit/5b96b1b1477714750a7d926d633b5f1d811f2fb9))
* no second category after a lost answer, and keep a manifest that is not a list ([#363](https://github.com/sethbacon/azure-pipelines-release-docs/issues/363)) ([e3f2f1a](https://github.com/sethbacon/azure-pipelines-release-docs/commit/e3f2f1afbad370ec42d2651d2f2e3a30b96f3db9))

## [1.2.1](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v1.2.0...v1.2.1) (2026-12-30)


### Bug Fixes

* find CSS comments as a browser does before checking author styles ([#360](https://github.com/sethbacon/azure-pipelines-release-docs/issues/360)) ([ea8ab27](https://github.com/sethbacon/azure-pipelines-release-docs/commit/ea8ab27e4573bbcc78c87843e4ba625d6291b6ee))

## [1.2.0](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v1.1.19...v1.2.0) (2026-12-28)


### Features

* run every task on Node 24 only ([#351](https://github.com/sethbacon/azure-pipelines-release-docs/issues/351)) ([b324e86](https://github.com/sethbacon/azure-pipelines-release-docs/commit/b324e86edfbdf8e7360b11f4790ded07eb83a045))


### Bug Fixes

* **security:** refuse dangling symlinks in the containment check ([#349](https://github.com/sethbacon/azure-pipelines-release-docs/issues/349)) ([ff6b0d3](https://github.com/sethbacon/azure-pipelines-release-docs/commit/ff6b0d3b9e2b3ecdacc86391b41d87bdbbd9b73e))

## [1.1.19](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v1.1.18...v1.1.19) (2026-12-23)


### Bug Fixes

* refuse deeply nested HTML and accept the unfixable domutils advisories ([#343](https://github.com/sethbacon/azure-pipelines-release-docs/issues/343)) ([646928b](https://github.com/sethbacon/azure-pipelines-release-docs/commit/646928b8889e74a99c874e1ae9261cc12f5ae94d))

## [1.1.18](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v1.1.17...v1.1.18) (2026-12-22)


### Bug Fixes

* **deps:** override parse5 to 8.1.1 for GHSA-wp8c-jm64-5g84 ([#340](https://github.com/sethbacon/azure-pipelines-release-docs/issues/340)) ([02c7c17](https://github.com/sethbacon/azure-pipelines-release-docs/commit/02c7c173731b4add8bd803733d60125eba458883))

## [1.1.17](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v1.1.16...v1.1.17) (2026-12-18)


### Bug Fixes

* **deps:** patch semver for GHSA-rfgr-cjwv-66j6 ([#332](https://github.com/sethbacon/azure-pipelines-release-docs/issues/332)) ([72bbd2f](https://github.com/sethbacon/azure-pipelines-release-docs/commit/72bbd2fae13b279348978a2c8139e46a21592a77))

## [1.1.16](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v1.1.15...v1.1.16) (2026-12-14)


### Bug Fixes

* **deps:** fail task audits at moderate and override css-what to 8.1.0 ([#327](https://github.com/sethbacon/azure-pipelines-release-docs/issues/327)) ([a517ac8](https://github.com/sethbacon/azure-pipelines-release-docs/commit/a517ac883af07f8146804b1d04c7e7313f665c61))

## [1.1.15](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v1.1.14...v1.1.15) (2026-11-06)


### Bug Fixes

* **deps:** patch follow-redirects and qs, and move glob and minimatch past their advisories ([#297](https://github.com/sethbacon/azure-pipelines-release-docs/issues/297)) ([e446990](https://github.com/sethbacon/azure-pipelines-release-docs/commit/e446990d4e8ac4309537c55440f026feb595c4f6))

## [1.1.14](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v1.1.13...v1.1.14) (2026-10-24)


### Bug Fixes

* **deps:** patch undici in every task ([#281](https://github.com/sethbacon/azure-pipelines-release-docs/issues/281)) ([b6583e5](https://github.com/sethbacon/azure-pipelines-release-docs/commit/b6583e5e3a8eae75b5a86c6e6c76f4d3969dec5f))

## [1.1.13](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v1.1.12...v1.1.13) (2026-10-22)


### Bug Fixes

* **release:** regenerate third-party notices for azure-pipelines-task-lib 5.281.1 ([#278](https://github.com/sethbacon/azure-pipelines-release-docs/issues/278)) ([a5432e6](https://github.com/sethbacon/azure-pipelines-release-docs/commit/a5432e671a9f572aac875e04870b235e65c78c65))

## [1.1.12](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v1.1.11...v1.1.12) (2026-10-22)


### Bug Fixes

* **deps:** patch follow-redirects, sanitize-html and markdown-it in every task ([#273](https://github.com/sethbacon/azure-pipelines-release-docs/issues/273)) ([76f445a](https://github.com/sethbacon/azure-pipelines-release-docs/commit/76f445a8ac802313397e5fa7174186700b445bc5))

## [1.1.11](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v1.1.10...v1.1.11) (2026-10-07)


### Bug Fixes

* **PublishKbArticle:** honour a service connection's auth scheme ([#256](https://github.com/sethbacon/azure-pipelines-release-docs/issues/256)) ([5b4c7d3](https://github.com/sethbacon/azure-pipelines-release-docs/commit/5b4c7d30eb9486bce692158637bbde1b4f669abb))

## [1.1.10](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v1.1.9...v1.1.10) (2026-10-06)


### Bug Fixes

* **deps:** bump source-map-js to 1.2.2 for GHSA-68fv-2mgg-jv7q ([#253](https://github.com/sethbacon/azure-pipelines-release-docs/issues/253)) ([d9ca66e](https://github.com/sethbacon/azure-pipelines-release-docs/commit/d9ca66e216f831e54e9e1f84c434283160b7d054))
* keep PublishKbArticle's source key in Meta ([#255](https://github.com/sethbacon/azure-pipelines-release-docs/issues/255)) ([72e565b](https://github.com/sethbacon/azure-pipelines-release-docs/commit/72e565bbf75bc2bd83b946b4b9900a8747df5c64))

## [1.1.9](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v1.1.8...v1.1.9) (2026-10-05)


### Bug Fixes

* **deps:** drop unpatched braces via a shelljs 0.8.5 override ([#242](https://github.com/sethbacon/azure-pipelines-release-docs/issues/242)) ([dba42ee](https://github.com/sethbacon/azure-pipelines-release-docs/commit/dba42ee79fa9ab71862b3ea723d10c6c844ccd99))
* **notices:** attribute what each task bundles, not what is installed ([#249](https://github.com/sethbacon/azure-pipelines-release-docs/issues/249)) ([c64baae](https://github.com/sethbacon/azure-pipelines-release-docs/commit/c64baaed7574fda1392df2b5bab2e84194e9ee3d))
* **notices:** regenerate on the Release PR and refuse a stale copy ([#252](https://github.com/sethbacon/azure-pipelines-release-docs/issues/252)) ([f90faef](https://github.com/sethbacon/azure-pipelines-release-docs/commit/f90faef50ced38bf7fa0fdcd228a505745e33023))
* **package:** ship THIRD_PARTY_NOTICES.md in the .vsix ([#251](https://github.com/sethbacon/azure-pipelines-release-docs/issues/251)) ([36a5da9](https://github.com/sethbacon/azure-pipelines-release-docs/commit/36a5da9c77654abcca94d3d6535bca4e3678b407))

## [1.1.8](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v1.1.7...v1.1.8) (2026-09-23)


### Bug Fixes

* **deps:** raise the adm-zip override floor to 0.6.1 in every task ([#224](https://github.com/sethbacon/azure-pipelines-release-docs/issues/224)) ([2e38782](https://github.com/sethbacon/azure-pipelines-release-docs/commit/2e3878241150e905f8c76247569f9cd9d4bf5b92)), closes [#223](https://github.com/sethbacon/azure-pipelines-release-docs/issues/223)

## [1.1.7](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v1.1.6...v1.1.7) (2026-09-11)


### Bug Fixes

* **gates:** adopt the union egress gate, the strongest of the three copies ([#210](https://github.com/sethbacon/azure-pipelines-release-docs/issues/210)) ([bb86ba7](https://github.com/sethbacon/azure-pipelines-release-docs/commit/bb86ba7662c71e8f83cf3a5588d5d373803a9f5b))


### Documentation

* **ci:** say when the replay started running the class signatures here ([#206](https://github.com/sethbacon/azure-pipelines-release-docs/issues/206)) ([3891b46](https://github.com/sethbacon/azure-pipelines-release-docs/commit/3891b46474dcc7e2a3bceafd1b35c8c1f6dbd4a7))

## [1.1.6](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v1.1.5...v1.1.6) (2026-09-10)


### Bug Fixes

* **deps:** resolve OSV findings and file an issue instead of reddening the weekly scan ([#197](https://github.com/sethbacon/azure-pipelines-release-docs/issues/197)) ([5e12964](https://github.com/sethbacon/azure-pipelines-release-docs/commit/5e12964806bcfc16290a217b42120e20514bddd8))

## [1.1.5](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v1.1.4...v1.1.5) (2026-09-09)


### Documentation

* **shared-modules:** the cross-repo byte diff exists now, say so ([#195](https://github.com/sethbacon/azure-pipelines-release-docs/issues/195)) ([4a4f421](https://github.com/sethbacon/azure-pipelines-release-docs/commit/4a4f421417f963f5c2d6aa6a22744b4a05660956))

## [1.1.4](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v1.1.3...v1.1.4) (2026-09-09)


### Dependencies

* pin js-yaml to the patched 4.3.2 through a root override ([#192](https://github.com/sethbacon/azure-pipelines-release-docs/issues/192)) ([5b10c96](https://github.com/sethbacon/azure-pipelines-release-docs/commit/5b10c967c01ef16a5d88bf1dc039dd176f967b08))

## [1.1.3](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v1.1.2...v1.1.3) (2026-09-08)


### Bug Fixes

* fail the proxy-parity gate when a version floor falls behind the fleet ([#184](https://github.com/sethbacon/azure-pipelines-release-docs/issues/184)) ([219753b](https://github.com/sethbacon/azure-pipelines-release-docs/commit/219753b7919fdd0fed515af44fcb74c15c442990))
* pin certificate verification on the ServiceNow transport ([#187](https://github.com/sethbacon/azure-pipelines-release-docs/issues/187)) ([bf0d8ba](https://github.com/sethbacon/azure-pipelines-release-docs/commit/bf0d8bac8fe8f58b77f424aa5d6007896e1eb52f))
* read every credential-capable input through the package silent readers ([#188](https://github.com/sethbacon/azure-pipelines-release-docs/issues/188)) ([0290cf3](https://github.com/sethbacon/azure-pipelines-release-docs/commit/0290cf313c3cf1ae3c39e1c1f0d9ec4ddf5eeb0b))
* refuse SVG image attachments in PublishKbArticle (WIP, azure-pipelines-terraform[#1106](https://github.com/sethbacon/azure-pipelines-release-docs/issues/1106) finding 1) ([#185](https://github.com/sethbacon/azure-pipelines-release-docs/issues/185)) ([fadb0e6](https://github.com/sethbacon/azure-pipelines-release-docs/commit/fadb0e66e56e0bb9bfc0fda5072e1fc1193471ed))
* reject overlay CSS in a published document's head and namespace author-supplied id/name (WIP, azure-pipelines-terraform[#1106](https://github.com/sethbacon/azure-pipelines-release-docs/issues/1106) findings 2 and 3) ([#186](https://github.com/sethbacon/azure-pipelines-release-docs/issues/186)) ([0458b6d](https://github.com/sethbacon/azure-pipelines-release-docs/commit/0458b6df57d825fcc201c01bf72f3e317b7a1958))

## [1.1.2](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v1.1.1...v1.1.2) (2026-09-07)


### Bug Fixes

* add uncaughtException/unhandledRejection guards to all three tasks ([#172](https://github.com/sethbacon/azure-pipelines-release-docs/issues/172)) ([87497a3](https://github.com/sethbacon/azure-pipelines-release-docs/commit/87497a356040f4e48982e95e3146cef3169dbb0f))
* surface non-ENOENT KB-json scan failures, name the sys_id on a mid-loop abort ([#173](https://github.com/sethbacon/azure-pipelines-release-docs/issues/173)) ([d526480](https://github.com/sethbacon/azure-pipelines-release-docs/commit/d526480edf9cf626b63f15977ff28bf2ba4aacf1))


### Dependencies

* pin @4cloudguru/pipeline-task-core ^0.9.0 in both consuming tasks ([#182](https://github.com/sethbacon/azure-pipelines-release-docs/issues/182)) ([65033c6](https://github.com/sethbacon/azure-pipelines-release-docs/commit/65033c665a61321f196b5c64c095741b7121d02c))

## [1.1.1](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v1.1.0...v1.1.1) (2026-09-04)


### Bug Fixes

* centralize the Marketplace publish and close [#23](https://github.com/sethbacon/azure-pipelines-release-docs/issues/23) for this job ([#170](https://github.com/sethbacon/azure-pipelines-release-docs/issues/170)) ([d5dea3f](https://github.com/sethbacon/azure-pipelines-release-docs/commit/d5dea3fc89a6f46200159058c80799297c7f3566))
* stop tfx's routine preamble from masking a real publish failure ([#168](https://github.com/sethbacon/azure-pipelines-release-docs/issues/168)) ([7a1a526](https://github.com/sethbacon/azure-pipelines-release-docs/commit/7a1a526903300376b5033fda69e4b7e123e871a0))

## [1.1.0](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v1.0.2...v1.1.0) (2026-08-31)


### Features

* **ci:** adopt the shared Dependabot CI-health check ([#154](https://github.com/sethbacon/azure-pipelines-release-docs/issues/154)) ([a997061](https://github.com/sethbacon/azure-pipelines-release-docs/commit/a9970614e9d37ede8f026bf7fbbf3c92009b77d7))


### Bug Fixes

* **release-docs:** reconcile drifted task metadata and prune dead coverage-gate entries ([#147](https://github.com/sethbacon/azure-pipelines-release-docs/issues/147)) ([de1b130](https://github.com/sethbacon/azure-pipelines-release-docs/commit/de1b1303115dc51a62b2d140331575960415e9e0))
* **security:** close early-throw and git argv gaps in release-docs tasks ([#151](https://github.com/sethbacon/azure-pipelines-release-docs/issues/151)) ([7ea15f1](https://github.com/sethbacon/azure-pipelines-release-docs/commit/7ea15f1a8bddab37421d1b40990179f44a401409))
* **security:** correct error-handling gaps in ChangelogV1/PublishKbArticleV1 ([#126](https://github.com/sethbacon/azure-pipelines-release-docs/issues/126), [#130](https://github.com/sethbacon/azure-pipelines-release-docs/issues/130)) ([#155](https://github.com/sethbacon/azure-pipelines-release-docs/issues/155)) ([8a11b11](https://github.com/sethbacon/azure-pipelines-release-docs/commit/8a11b113e05fd931c65a8b0f10e8d3f80b5a13e5))
* **security:** document converter.ts containment decision, add getKbCategories injection test ([#123](https://github.com/sethbacon/azure-pipelines-release-docs/issues/123), [#127](https://github.com/sethbacon/azure-pipelines-release-docs/issues/127)) ([#157](https://github.com/sethbacon/azure-pipelines-release-docs/issues/157)) ([f409395](https://github.com/sethbacon/azure-pipelines-release-docs/commit/f409395a4e01e9867c34255b468c33428bdd7060))
* **security:** reject unrecognized PublishKbArticle service-connection auth schemes ([#148](https://github.com/sethbacon/azure-pipelines-release-docs/issues/148)) ([b49c88e](https://github.com/sethbacon/azure-pipelines-release-docs/commit/b49c88ea790acccb2e99f7f10056ce70f8d195f6))
* **security:** scope path containment to content-supplied paths only ([#145](https://github.com/sethbacon/azure-pipelines-release-docs/issues/145)) ([4a4900d](https://github.com/sethbacon/azure-pipelines-release-docs/commit/4a4900debbfdadb1f0e56796649d953807c896bb))
* **security:** wire coverage into CI, document README credentials, populate PROVENANCE ([#125](https://github.com/sethbacon/azure-pipelines-release-docs/issues/125), [#128](https://github.com/sethbacon/azure-pipelines-release-docs/issues/128), [#129](https://github.com/sethbacon/azure-pipelines-release-docs/issues/129)) ([#158](https://github.com/sethbacon/azure-pipelines-release-docs/issues/158)) ([898f7e1](https://github.com/sethbacon/azure-pipelines-release-docs/commit/898f7e1ad60f282d7c903ebe88905ab96a8f4512))


### Documentation

* **security:** document manifestPath's operator-only provenance ([#159](https://github.com/sethbacon/azure-pipelines-release-docs/issues/159)) ([711f079](https://github.com/sethbacon/azure-pipelines-release-docs/commit/711f0790cad81bf25ee1a8e45132f107012a493f))
* **security:** reflect the marketplace environment's resolved self-review decision ([#152](https://github.com/sethbacon/azure-pipelines-release-docs/issues/152)) ([5c6021d](https://github.com/sethbacon/azure-pipelines-release-docs/commit/5c6021d2abc8377a658e7e7d7ae67332c95151d0))
* update overview, SECURITY, and README for the implemented extension ([#149](https://github.com/sethbacon/azure-pipelines-release-docs/issues/149)) ([6ed951e](https://github.com/sethbacon/azure-pipelines-release-docs/commit/6ed951e4e5d7f05235a2b2a1ba4c581f016dfa10))

## [1.0.2](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v1.0.1...v1.0.2) (2026-08-28)


### Bug Fixes

* **gates:** bound the proxy-parity walk by ROOT, not by the script's own location ([#144](https://github.com/sethbacon/azure-pipelines-release-docs/issues/144)) ([d579a80](https://github.com/sethbacon/azure-pipelines-release-docs/commit/d579a80ab73270769395baf0a89c3392b67f0c6d))
* **release:** stop piping gh into head, which exits 141 and leaves the release drafted ([#142](https://github.com/sethbacon/azure-pipelines-release-docs/issues/142)) ([5acffc8](https://github.com/sethbacon/azure-pipelines-release-docs/commit/5acffc8b8b29d5bea071d21938fbc9f94c90b0a3))
* symlink-aware path containment for Markdown2Html/PublishKbArticle ([#141](https://github.com/sethbacon/azure-pipelines-release-docs/issues/141)) ([da4fd47](https://github.com/sethbacon/azure-pipelines-release-docs/commit/da4fd4741ed8cf991525c18a18fc05cbc19f09b5))

## [1.0.1](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v1.0.0...v1.0.1) (2026-08-27)


### Bug Fixes

* **security:** correct false egress-policy claims for release-please/replay ([#23](https://github.com/sethbacon/azure-pipelines-release-docs/issues/23)) ([#139](https://github.com/sethbacon/azure-pipelines-release-docs/issues/139)) ([f4fca69](https://github.com/sethbacon/azure-pipelines-release-docs/commit/f4fca69b21520564376deb011c7817a64da27e1d))
* **security:** give the egress-authorization gate real sink coverage ([#124](https://github.com/sethbacon/azure-pipelines-release-docs/issues/124)) ([#138](https://github.com/sethbacon/azure-pipelines-release-docs/issues/138)) ([779e041](https://github.com/sethbacon/azure-pipelines-release-docs/commit/779e041f1dd3c51a073a761761e5a7f48452a1b4))

## [1.0.0](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v0.2.3...v1.0.0) (2026-08-25)


### Bug Fixes

* **ci:** adopt packer's check-minor-bumps, which detects runtime dependency changes ([#116](https://github.com/sethbacon/azure-pipelines-release-docs/issues/116)) ([af2c462](https://github.com/sethbacon/azure-pipelines-release-docs/commit/af2c4628fa77e4e7f26730d08e755ff99e0f63cd))
* **ci:** resolve a delegated sink's origin before attributing it to a package ([#118](https://github.com/sethbacon/azure-pipelines-release-docs/issues/118)) ([8d856e9](https://github.com/sethbacon/azure-pipelines-release-docs/commit/8d856e9148c4aeae973dca3e0234990514f3c4fe))


### Chores

* **release:** declare 1.0.0 ([#121](https://github.com/sethbacon/azure-pipelines-release-docs/issues/121)) ([b6b6c70](https://github.com/sethbacon/azure-pipelines-release-docs/commit/b6b6c70ac5b83d61aafb9ee324101ce4a70e8646))

## [0.2.3](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v0.2.2...v0.2.3) (2026-08-24)


### Bug Fixes

* **test:** stop a symlink failure from turning into a suite failure ([#114](https://github.com/sethbacon/azure-pipelines-release-docs/issues/114)) ([5bb0b32](https://github.com/sethbacon/azure-pipelines-release-docs/commit/5bb0b32e1c4c858e9b868c8f0b3d708901d803ae))

## [0.2.2](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v0.2.1...v0.2.2) (2026-08-24)


### Bug Fixes

* **gates:** adopt the cross-file resolution the sibling gate already has ([#111](https://github.com/sethbacon/azure-pipelines-release-docs/issues/111)) ([4d6318d](https://github.com/sethbacon/azure-pipelines-release-docs/commit/4d6318da1a93e1d161fab4c5111dd94b24082010)), closes [#108](https://github.com/sethbacon/azure-pipelines-release-docs/issues/108)

## [0.2.1](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v0.2.0...v0.2.1) (2026-08-24)


### Bug Fixes

* **gates:** report how many source files were read, not just what was found ([#106](https://github.com/sethbacon/azure-pipelines-release-docs/issues/106)) ([79803f5](https://github.com/sethbacon/azure-pipelines-release-docs/commit/79803f55f2bc60bca3aeb7298021bc877f44beeb))
* **security:** validate the boundaries the suite replay found unguarded ([#110](https://github.com/sethbacon/azure-pipelines-release-docs/issues/110)) ([d633658](https://github.com/sethbacon/azure-pipelines-release-docs/commit/d6336583011d223bdfaa4bf538a4aa047d5c87ce))


### Documentation

* record the OIDC subject that differs from the siblings' ([#104](https://github.com/sethbacon/azure-pipelines-release-docs/issues/104)) ([22c6efb](https://github.com/sethbacon/azure-pipelines-release-docs/commit/22c6efb87401603242973e9832a5274c5302228f))

## [0.2.0](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v0.1.6...v0.2.0) (2026-08-24)


### Features

* build the release and marketplace publish path ([#63](https://github.com/sethbacon/azure-pipelines-release-docs/issues/63)) ([492ab4c](https://github.com/sethbacon/azure-pipelines-release-docs/commit/492ab4c36bd66cccb2eb5202ce0f9c3598c5f782)), closes [#26](https://github.com/sethbacon/azure-pipelines-release-docs/issues/26) [#57](https://github.com/sethbacon/azure-pipelines-release-docs/issues/57) [#27](https://github.com/sethbacon/azure-pipelines-release-docs/issues/27)
* **changelog:** add the release task this extension is named for ([#103](https://github.com/sethbacon/azure-pipelines-release-docs/issues/103)) ([eff32af](https://github.com/sethbacon/azure-pipelines-release-docs/commit/eff32afa89a153499e677203e87fbea3d2fa5be7))
* **ci:** gate the two sanitizer modules that already claimed to be gated ([#91](https://github.com/sethbacon/azure-pipelines-release-docs/issues/91)) ([122779c](https://github.com/sethbacon/azure-pipelines-release-docs/commit/122779c790688c872c73004bca2caf75393b1f9b))
* **ci:** one version gate for all three extensions, with the checks each was missing ([#90](https://github.com/sethbacon/azure-pipelines-release-docs/issues/90)) ([4233c46](https://github.com/sethbacon/azure-pipelines-release-docs/commit/4233c46a040ed4c6c10b3db05405202495b24062))
* **ci:** take the shared security and hardening definitions, and stop forking the gate ([#94](https://github.com/sethbacon/azure-pipelines-release-docs/issues/94)) ([f3522d7](https://github.com/sethbacon/azure-pipelines-release-docs/commit/f3522d7ca891e43ddd8bf7edb8da1ea0f2821c60))
* migrate Markdown2Html and PublishKbArticle in from the Terraform extension ([#71](https://github.com/sethbacon/azure-pipelines-release-docs/issues/71)) ([de548dd](https://github.com/sethbacon/azure-pipelines-release-docs/commit/de548dd30b7d2c898498bec3cd8dab55cccdb54b))
* **release:** give each task its own SBOM, and check that before the tag ([#99](https://github.com/sethbacon/azure-pipelines-release-docs/issues/99)) ([9a6057c](https://github.com/sethbacon/azure-pipelines-release-docs/commit/9a6057c31574c7480365b22d2140d2e2def5564d))


### Bug Fixes

* **ci:** refuse to run signature-replay when Dependabot edited the workflow ([#67](https://github.com/sethbacon/azure-pipelines-release-docs/issues/67)) ([9ea5c6b](https://github.com/sethbacon/azure-pipelines-release-docs/commit/9ea5c6b794eeee3b2b077e92c3e3ca073719c94c))
* **ci:** reject a provenance marker declared twice ([#93](https://github.com/sethbacon/azure-pipelines-release-docs/issues/93)) ([e32ac58](https://github.com/sethbacon/azure-pipelines-release-docs/commit/e32ac58c8a5faa5c0ef0398acb040058637d43a4))
* **ci:** repair the mojibake introduced when the gates were ported ([#87](https://github.com/sethbacon/azure-pipelines-release-docs/issues/87)) ([10b2ed3](https://github.com/sethbacon/azure-pipelines-release-docs/commit/10b2ed3b6484a1d48ab543163c91e4d58b22f7ea))
* **ci:** run the class signatures this repository already carries ([#88](https://github.com/sethbacon/azure-pipelines-release-docs/issues/88)) ([d79b252](https://github.com/sethbacon/azure-pipelines-release-docs/commit/d79b252a0778275e24af437a716e804d797b66ca))
* **ci:** use pull_request, not pull_request_target ([6331ea3](https://github.com/sethbacon/azure-pipelines-release-docs/commit/6331ea360bc8f2ef44b0f3aa59ad219c40a7cde3))
* **release:** a slow validation is not a failed publish ([#68](https://github.com/sethbacon/azure-pipelines-release-docs/issues/68)) ([93a380d](https://github.com/sethbacon/azure-pipelines-release-docs/commit/93a380dde8b38260aa6f96b11716606d1924548b))
* **release:** create the tag, so the release pipeline can actually start ([#100](https://github.com/sethbacon/azure-pipelines-release-docs/issues/100)) ([95444d6](https://github.com/sethbacon/azure-pipelines-release-docs/commit/95444d63b46c7b395b5e8f4bc9c40a2241aa381f))


### Dependencies

* bump actions/checkout ([#86](https://github.com/sethbacon/azure-pipelines-release-docs/issues/86)) ([e4f53d3](https://github.com/sethbacon/azure-pipelines-release-docs/commit/e4f53d3d04d10f2e3e50b133be6afc5d3de0080a))
* bump step-security/harden-runner from 2.20.0 to 2.20.1 ([#2](https://github.com/sethbacon/azure-pipelines-release-docs/issues/2)) ([e2df398](https://github.com/sethbacon/azure-pipelines-release-docs/commit/e2df39853844345632a8b4cd8def2eb187163ca6))
* bump step-security/harden-runner from 2.20.0 to 2.21.0 ([#14](https://github.com/sethbacon/azure-pipelines-release-docs/issues/14)) ([6eececf](https://github.com/sethbacon/azure-pipelines-release-docs/commit/6eececf29897159bc95061ddccfb7ba5709fc84a))
* bump tfx-cli from 0.23.2 to 0.23.4 in the dev-dependencies group ([#10](https://github.com/sethbacon/azure-pipelines-release-docs/issues/10)) ([405dc77](https://github.com/sethbacon/azure-pipelines-release-docs/commit/405dc772a63fe92535ad2b5c1e74f4bd411759fc))
* bump the github-actions-dependencies group across 1 directory with 4 updates ([#66](https://github.com/sethbacon/azure-pipelines-release-docs/issues/66)) ([ba8a356](https://github.com/sethbacon/azure-pipelines-release-docs/commit/ba8a356138fd95b450571e088ba7b156b5a45cd3))
* bump the markdown2html-dependencies group across 1 directory with 7 updates ([#97](https://github.com/sethbacon/azure-pipelines-release-docs/issues/97)) ([465670c](https://github.com/sethbacon/azure-pipelines-release-docs/commit/465670ce74916214f8db68ab8ef23bad21ad2a05))
* bump the publishkbarticle-dependencies group across 1 directory with 6 updates ([#98](https://github.com/sethbacon/azure-pipelines-release-docs/issues/98)) ([c946f0e](https://github.com/sethbacon/azure-pipelines-release-docs/commit/c946f0e3fd6f82b7b5fbbc085dffa8cda2c05a00))


### Documentation

* correct the package scope, the moved repo link and the release claim ([#9](https://github.com/sethbacon/azure-pipelines-release-docs/issues/9)) ([6060b84](https://github.com/sethbacon/azure-pipelines-release-docs/commit/6060b84b4726beae5bb49ec0b7d1b1fadfdf70a6))
* record the cutover window, which this file said was undecided ([#101](https://github.com/sethbacon/azure-pipelines-release-docs/issues/101)) ([b52a59f](https://github.com/sethbacon/azure-pipelines-release-docs/commit/b52a59f99e5eafa6d868edf0796f84af1a1af20c))
* **security:** record the shared-workflow trust relationship, and fix what it invalidated ([#77](https://github.com/sethbacon/azure-pipelines-release-docs/issues/77)) ([65a1db8](https://github.com/sethbacon/azure-pipelines-release-docs/commit/65a1db8ee3eec4af82c5ca12bc5e0bd11e1d66b1))
* state the supply-chain controls this repo actually has, and gate the claim ([#61](https://github.com/sethbacon/azure-pipelines-release-docs/issues/61)) ([6e8e4fe](https://github.com/sethbacon/azure-pipelines-release-docs/commit/6e8e4feedf622e7909224990979c32f5ae4fda8f))


### Refactor

* **ci:** make the publish script one file again, not three headers ([#92](https://github.com/sethbacon/azure-pipelines-release-docs/issues/92)) ([aa9e485](https://github.com/sethbacon/azure-pipelines-release-docs/commit/aa9e4859ff660420019c3773c3825806ed752666))
* **ci:** take the sibling's CI-job section, the one this file said to port ([#95](https://github.com/sethbacon/azure-pipelines-release-docs/issues/95)) ([b653129](https://github.com/sethbacon/azure-pipelines-release-docs/commit/b6531290b525ef32d285e063b53879b98fe33b19))


### Security

* close the ten zizmor findings, and make the gate able to fail ([#79](https://github.com/sethbacon/azure-pipelines-release-docs/issues/79)) ([2b42d5e](https://github.com/sethbacon/azure-pipelines-release-docs/commit/2b42d5ed7d47e1719e6d0a69a402dfbedd76ea6f))
* compose the .vsix by allowlist and gate what would ship ([#60](https://github.com/sethbacon/azure-pipelines-release-docs/issues/60)) ([dc9a83d](https://github.com/sethbacon/azure-pipelines-release-docs/commit/dc9a83ddbc80491630afb866482be43001817464))
* enforce the workflow-hardening conventions, and end the replay token's life before foreign code runs ([#64](https://github.com/sethbacon/azure-pipelines-release-docs/issues/64)) ([35bc549](https://github.com/sethbacon/azure-pipelines-release-docs/commit/35bc549f66ddcd9387a00f061600fa9be9c01a8c))
* guard the squash, the update scope, the npm spawn and the advisory layer ([#65](https://github.com/sethbacon/azure-pipelines-release-docs/issues/65)) ([422f3fa](https://github.com/sethbacon/azure-pipelines-release-docs/commit/422f3fa9536749df2fc0793db719e4c52eaa974f)), closes [#49](https://github.com/sethbacon/azure-pipelines-release-docs/issues/49) [#25](https://github.com/sethbacon/azure-pipelines-release-docs/issues/25) [#45](https://github.com/sethbacon/azure-pipelines-release-docs/issues/45) [#58](https://github.com/sethbacon/azure-pipelines-release-docs/issues/58)
* make the required gates fail when they examine nothing ([#62](https://github.com/sethbacon/azure-pipelines-release-docs/issues/62)) ([9dddb3f](https://github.com/sethbacon/azure-pipelines-release-docs/commit/9dddb3f00e0afd35f82d51d3ad48c689b125179e)), closes [#44](https://github.com/sethbacon/azure-pipelines-release-docs/issues/44) [#39](https://github.com/sethbacon/azure-pipelines-release-docs/issues/39) [#38](https://github.com/sethbacon/azure-pipelines-release-docs/issues/38) [#20](https://github.com/sethbacon/azure-pipelines-release-docs/issues/20) [#54](https://github.com/sethbacon/azure-pipelines-release-docs/issues/54) [#56](https://github.com/sethbacon/azure-pipelines-release-docs/issues/56) [#43](https://github.com/sethbacon/azure-pipelines-release-docs/issues/43)

## [0.1.6](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v0.1.5...v0.1.6) (2026-08-19)


### Bug Fixes

* **ci:** use pull_request, not pull_request_target ([6331ea3](https://github.com/sethbacon/azure-pipelines-release-docs/commit/6331ea360bc8f2ef44b0f3aa59ad219c40a7cde3))


### Dependencies

* bump step-security/harden-runner from 2.20.0 to 2.20.1 ([#2](https://github.com/sethbacon/azure-pipelines-release-docs/issues/2)) ([e2df398](https://github.com/sethbacon/azure-pipelines-release-docs/commit/e2df39853844345632a8b4cd8def2eb187163ca6))
* bump step-security/harden-runner from 2.20.0 to 2.21.0 ([#14](https://github.com/sethbacon/azure-pipelines-release-docs/issues/14)) ([6eececf](https://github.com/sethbacon/azure-pipelines-release-docs/commit/6eececf29897159bc95061ddccfb7ba5709fc84a))
* bump tfx-cli from 0.23.2 to 0.23.4 in the dev-dependencies group ([#10](https://github.com/sethbacon/azure-pipelines-release-docs/issues/10)) ([405dc77](https://github.com/sethbacon/azure-pipelines-release-docs/commit/405dc772a63fe92535ad2b5c1e74f4bd411759fc))


### Documentation

* correct the package scope, the moved repo link and the release claim ([#9](https://github.com/sethbacon/azure-pipelines-release-docs/issues/9)) ([6060b84](https://github.com/sethbacon/azure-pipelines-release-docs/commit/6060b84b4726beae5bb49ec0b7d1b1fadfdf70a6))

## [0.1.5](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v0.1.4...v0.1.5) (2026-08-19)


### Bug Fixes

* **ci:** use pull_request, not pull_request_target ([6331ea3](https://github.com/sethbacon/azure-pipelines-release-docs/commit/6331ea360bc8f2ef44b0f3aa59ad219c40a7cde3))


### Dependencies

* bump step-security/harden-runner from 2.20.0 to 2.20.1 ([#2](https://github.com/sethbacon/azure-pipelines-release-docs/issues/2)) ([e2df398](https://github.com/sethbacon/azure-pipelines-release-docs/commit/e2df39853844345632a8b4cd8def2eb187163ca6))
* bump step-security/harden-runner from 2.20.0 to 2.21.0 ([#14](https://github.com/sethbacon/azure-pipelines-release-docs/issues/14)) ([6eececf](https://github.com/sethbacon/azure-pipelines-release-docs/commit/6eececf29897159bc95061ddccfb7ba5709fc84a))
* bump tfx-cli from 0.23.2 to 0.23.4 in the dev-dependencies group ([#10](https://github.com/sethbacon/azure-pipelines-release-docs/issues/10)) ([405dc77](https://github.com/sethbacon/azure-pipelines-release-docs/commit/405dc772a63fe92535ad2b5c1e74f4bd411759fc))


### Documentation

* correct the package scope, the moved repo link and the release claim ([#9](https://github.com/sethbacon/azure-pipelines-release-docs/issues/9)) ([6060b84](https://github.com/sethbacon/azure-pipelines-release-docs/commit/6060b84b4726beae5bb49ec0b7d1b1fadfdf70a6))

## [0.1.4](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v0.1.3...v0.1.4) (2026-08-13)


### Bug Fixes

* **ci:** use pull_request, not pull_request_target ([6331ea3](https://github.com/sethbacon/azure-pipelines-release-docs/commit/6331ea360bc8f2ef44b0f3aa59ad219c40a7cde3))


### Dependencies

* bump step-security/harden-runner from 2.20.0 to 2.20.1 ([#2](https://github.com/sethbacon/azure-pipelines-release-docs/issues/2)) ([e2df398](https://github.com/sethbacon/azure-pipelines-release-docs/commit/e2df39853844345632a8b4cd8def2eb187163ca6))

## [0.1.3](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v0.1.2...v0.1.3) (2026-08-12)


### Bug Fixes

* **ci:** use pull_request, not pull_request_target ([6331ea3](https://github.com/sethbacon/azure-pipelines-release-docs/commit/6331ea360bc8f2ef44b0f3aa59ad219c40a7cde3))


### Dependencies

* bump step-security/harden-runner from 2.20.0 to 2.20.1 ([#2](https://github.com/sethbacon/azure-pipelines-release-docs/issues/2)) ([e2df398](https://github.com/sethbacon/azure-pipelines-release-docs/commit/e2df39853844345632a8b4cd8def2eb187163ca6))

## [0.1.2](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v0.1.1...v0.1.2) (2026-08-12)


### Bug Fixes

* **ci:** use pull_request, not pull_request_target ([6331ea3](https://github.com/sethbacon/azure-pipelines-release-docs/commit/6331ea360bc8f2ef44b0f3aa59ad219c40a7cde3))


### Dependencies

* bump step-security/harden-runner from 2.20.0 to 2.20.1 ([#2](https://github.com/sethbacon/azure-pipelines-release-docs/issues/2)) ([e2df398](https://github.com/sethbacon/azure-pipelines-release-docs/commit/e2df39853844345632a8b4cd8def2eb187163ca6))

## [0.1.1](https://github.com/sethbacon/azure-pipelines-release-docs/compare/v0.1.0...v0.1.1) (2026-08-12)


### Bug Fixes

* **ci:** use pull_request, not pull_request_target ([6331ea3](https://github.com/sethbacon/azure-pipelines-release-docs/commit/6331ea360bc8f2ef44b0f3aa59ad219c40a7cde3))


### Dependencies

* bump step-security/harden-runner from 2.20.0 to 2.20.1 ([#2](https://github.com/sethbacon/azure-pipelines-release-docs/issues/2)) ([e2df398](https://github.com/sethbacon/azure-pipelines-release-docs/commit/e2df39853844345632a8b4cd8def2eb187163ca6))

## 0.1.0 (2026-08-12)


### Bug Fixes

* **ci:** use pull_request, not pull_request_target ([6331ea3](https://github.com/sethbacon/azure-pipelines-release-docs/commit/6331ea360bc8f2ef44b0f3aa59ad219c40a7cde3))


### Dependencies

* bump step-security/harden-runner from 2.20.0 to 2.20.1 ([#2](https://github.com/sethbacon/azure-pipelines-release-docs/issues/2)) ([e2df398](https://github.com/sethbacon/azure-pipelines-release-docs/commit/e2df39853844345632a8b4cd8def2eb187163ca6))
