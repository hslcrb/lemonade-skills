# Integrated development history

Read [the single Korean / English / Japanese Markdown source](history.md). This is a partial, evidence-linked investigation, not a full audit or a fresh evaluation of the skill.

## Build locally

Requires Node.js 22 (tested 22.16.0) and npm. Install the exact TypeScript 5.8.3 compiler locally in docs/history; the builder uses node_modules/typescript/bin/tsc through Node.js, never a global tsc. The first install requires registry access or a trusted local package/cache. No product runtime dependency or new hosting is introduced.

```sh
cd docs/history
npm install --prefix . --no-save --no-package-lock typescript@5.8.3
node build.mjs
node test.mjs
```

The test entrypoint includes a fresh build, parser rejection checks, locale isolation and a scoped punctuation check of the source and generated files. `node build.mjs --test` remains a compatibility alias.

Open the generated dist/ko.html, dist/en.html or dist/ja.html in an ordinary local browser. The same build generates dist/history.generated.tsx, compiles it and renders the three pages. The output is generated, not a second editable source. Edit history.md and rerun. Each evidence section must contain a unique E-number, immutable repository evidence URL, and ko/en/ja title and paragraph blocks in that order. Only this restricted Markdown grammar is supported; arbitrary HTML is rejected. The current test expects the initial seven-section dataset, so adjust that test when adding a reviewed evidence section.

No product runtime, existing skill instructions, imported sources, deployment configuration or license text is changed. See [implementation log](DEVLOG.md).
