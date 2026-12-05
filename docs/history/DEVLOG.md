# Development log · integrated history documentation (2026-12-04)

## Scope and reasoning

The source cutoff was main 671ff3254c946af63a6b71fc685683b7d91d9134 and publish-import 4311d3092ffce68bc2e56927ee75a169e91cdc79. The initial branch lists contained six unique reachable commits, five parent edges, and 2,152 main-tree blobs. Seven evidence sections address design intent, publication, Tide Press reclassification, language, ONSIL recorded application, upstream attribution and source preservation. The complete archive has not been semantically reviewed. An upstream PR search for repo:Leonxlnx/taste-skill author:hslcrb is:pr returned zero results; absence in this search does not prove absence of all contributions. No claim of upstream authorship or merged contribution is made.

A skill distribution is not a frontend application. The history builder is isolated in docs/history, without a new runtime dependency or deployment. The Markdown source controls the prose and shared immutable evidence links. A restricted parser rejects missing/misordered language, duplicate IDs, invalid source links and raw HTML. A generated TSX module uses a small HTML-escaping JSX factory and a pinned TypeScript compiler. Each language renders to its own HTML with lang, heading structure, navigation and the existing documented brand colors (forest green #173B2C, lemon yellow #F4DF4E, light #F8F7EC). This is a proposed documentation presentation, not a new visual preset for skill customers.

## Actual execution and failure recovery

Environment: Node v22.16.0, npm 10.9.2, TypeScript 5.8.3, Python 3.13.5, Chromium 144.0.7559.96. Full Git clone failed:
```
GIT_TERMINAL_PROMPT=0 timeout 12 git clone --no-checkout https://github.com/hslcrb/lemonade-skills.git original
fatal: unable to access 'https://github.com/hslcrb/lemonade-skills.git/': Could not resolve host: github.com
exit 128
```

The initial local revision of the generator was tested on a seven-section fixture. The first compiler run failed with TS7026: JSX element implicitly has type 'any' because no interface 'JSX.IntrinsicElements' exists (tsc exit 1). Declaring the JSX namespace in declare global and using ES2021 for replaceAll fixed the strict compile; staged output avoids replacing the previous dist on validation failure. The initial fixture passed after correction. This is not a claim that the first remote builder passed.

The actual repository Markdown was then copied byte-identically to an isolated source mirror. Git hash-object agreed with both connector blobs:
- history.md 009273112b28ef59bf865ba6c95ac736e728a628
- build.mjs 6346f1c200f52ff90b3732ab647c2436280a36f4

The corrected builder is committed at 8f244ffd3719ae65951e4ee4fb6368c0f2ffc067. Running node build.mjs --test on the byte-matched source returned exit 0:
```
Parser negative cases and locale isolation passed
Built 7 evidence sections × 3 languages with Version 5.8.3
```
A separate actual render regression rebuilt a modified Korean heading into a test directory, compared English and Japanese HTML byte-for-byte, and checked that a rejected missing-language input preserved the last successful test output. It returned exit 0:
```
actual render edit/locale isolation/rejected input preserves last output: PASS
```

Output SHA-256:
- en.html c7149e106ded780efcbd2d14595419ce58197734de494214d8de7d0a42dd5fce
- history.generated.js 5ce5e4916067ac1281d309cae416a25227362f7ceec97b39acac68a73baadcf3
- history.generated.tsx ad9027e92a113e08471c5e46ae45f2de80b4ae459f6891d6ab79ea30c41b614f
- ja.html 980933619f3b58120961cfd3799d27627712e12866861e6ba651d9a60d0fc89f
- ko.html 25778673eff60eda4bbdf49e9684cec0a3dbe18bb1746095f677fd3cf6e3e82c

Attempted Playwright Chromium file navigation to the real generated output (390/768/1440, language and keyboard assertions planned). First navigation failed, Python exit 1:
```
playwright._impl._errors.Error: Page.goto: net::ERR_BLOCKED_BY_ADMINISTRATOR at file:///tmp/p10-work/mirror/dist/ko.html
```
No browser accessibility, viewport or actual navigation PASS is claimed. The original archives, actual skill evals, fonts, ONSIL sample and historical visual assets were not rerun; full clone and clean install remain blocked/unverified. A fresh runtime with permitted local viewing is required to check responsive layout and links. The parser supports a restricted grammar, not all Markdown; nav accessibility label is currently English and visual CSS is compact. Independent translation review and generalization of the fixed seven-section test remain pending. No deployment or merge is authorized.

Product draft PR: https://github.com/hslcrb/lemonade-skills/pull/1

## P10 review follow-up (2026-12-05)

The previous execution results and output hashes above refer to the 2026-12-04 revision only. The 63 ONSIL PASS checks in E05 are historical records dated 2026-10-14; none of those checks was rerun in this follow-up, and they are not counted as current PASS results.

Reproduce from the repository root:
```sh
cd docs/history
npm install --prefix . --no-save --no-package-lock typescript@5.8.3
node build.mjs
node test.mjs
```

The compiler is invoked via the current Node executable and the local node_modules/typescript/bin/tsc path. The standalone test entrypoint preserves the previous parser and locale-isolation checks, rebuilds the three pages, and checks U+2014 and all 21 evidence headings. The previous --test flag remains a compatibility alias. Generated dist files and local node_modules remain ignored; no unrelated repository documents are changed.

Actual follow-up verification: `git ls-remote` failed with `Could not resolve host: github.com` (exit 128). The five original docs/history files were mirrored from the GitHub connector and their Git blob hashes matched main 83ab412d491a8a222df2d1171620e3f37f8454a4. Node 22.16.0 and npm 10.9.2 were used. The registry install attempt with `--fetch-retries=0 --fetch-timeout=5000` failed with `EAI_AGAIN registry.npmjs.org` (exit 1). To test the local compiler path without network, the existing environment's TypeScript 5.8.3 package was packed and installed into the isolated mirror:
```sh
npm pack /opt/nvm/versions/node/v22.16.0/lib/node_modules/typescript --ignore-scripts --pack-destination /tmp/p10-review --silent
npm install --prefix . --no-save --no-package-lock --offline --ignore-scripts /tmp/p10-review/typescript-5.8.3.tgz
node node_modules/typescript/bin/tsc --version
```
All three offline commands exited 0; a fresh registry install remains unverified. `node --check build.mjs` and `node --check test.mjs` exited 0. Both `node build.mjs` and `node test.mjs` ran with PATH=/usr/bin:/bin and the absolute Node executable, exited 0, and reported:
```
Built 7 evidence sections × 3 languages with Version 5.8.3
Parser negative cases and locale isolation passed
Built 7 evidence sections × 3 languages with Version 5.8.3
U+2014: 0 across 6 sources and 5 generated files; 21 section headings verified
```

Regenerated output SHA-256 (2026-12-05):
- en.html 01d9564ef38f456b21725da12fc2429c150b38b610310eb7e242bb9f292cec4a
- history.generated.js 3a82bfca4a0a3322322a623275f6dd525964236a705005a8ccbb12d590df81f2
- history.generated.tsx e6520b173ef74b44cf754fe6c8344903fca0a35ee56d73a1e34ca3ace86556a9
- ja.html 77ac6eec97daf56ef2109d342417e148861a352b1403b42dd0cdb9923c4021c6
- ko.html 4dcb4223beed980c766e1b4a4f4e6de9d2306502481641a32ebc8203f4c271fc

No browser or skill evaluation was rerun, and no deployment or merge is authorized.
