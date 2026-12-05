# Integrated development history

Read [the single Korean / English / Japanese Markdown source](history.md). This is a partial, evidence-linked investigation, not a full audit or a fresh evaluation of the skill.

## Build locally

Requires Node.js 22 (tested 22.16.0) and TypeScript 5.8.3 on PATH. No additional runtime dependency, network, package installation or new hosting is needed if those tools are present. The compiler version is checked at build time; installation on a clean checkout was not verified.

```sh
cd docs/history
node build.mjs --test
```

Open the generated dist/ko.html, dist/en.html or dist/ja.html in an ordinary local browser. The same build generates dist/history.generated.tsx, compiles it and renders the three pages. The output is generated, not a second editable source. Edit history.md and rerun. Each evidence section must contain a unique E-number, immutable repository evidence URL, and ko/en/ja title and paragraph blocks in that order. Only this restricted Markdown grammar is supported; arbitrary HTML is rejected. The current test expects the initial seven-section dataset, so adjust that test when adding a reviewed evidence section.

No product runtime, existing skill instructions, imported sources, deployment configuration or license text is changed. See [implementation log](DEVLOG.md).
