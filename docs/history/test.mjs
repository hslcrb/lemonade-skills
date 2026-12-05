import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, generate, parse } from './build.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const md = readFileSync(join(root, 'history.md'), 'utf8');
const out = join(root, 'dist');
const sections = parse(md);
assert.equal(sections.length, 7);
assert.throws(() => parse(md.replace('### ja', '### xx')));
assert.throws(() => parse(md.replace('## E02', '## E01')));
assert.throws(() => parse(md.replace('### ko', '### ko\n<script>bad</script>')));
assert.throws(() => parse(md.replace('https://github.com/', 'javascript:')));
const altered = structuredClone(sections);
altered[0].translations.ko.paragraphs[0] += ' 수정 검사';
assert.notEqual(generate(sections), generate(altered));
assert.equal(generate(sections).split('    en:')[1], generate(altered).split('    en:')[1]);
console.log('Parser negative cases and locale isolation passed');

build(md, out);
const sources = ['.gitignore', 'README.md', 'DEVLOG.md', 'history.md', 'build.mjs', 'test.mjs'];
const generated = ['history.generated.tsx', 'history.generated.js', 'ko.html', 'en.html', 'ja.html'];
const forbidden = String.fromCodePoint(0x2014);
for (const path of [...sources.map(name => join(root, name)), ...generated.map(name => join(out, name))]) {
    assert.ok(!readFileSync(path, 'utf8').includes(forbidden), `U+2014 in ${path}`);
}
for (const lang of ['ko', 'en', 'ja']) {
    const html = readFileSync(join(out, lang + '.html'), 'utf8');
    assert.ok(html.includes('<html lang="' + lang + '">'));
    for (const section of sections) {
        assert.ok(html.includes('<h2>' + section.id + ' · '));
    }
    assert.equal((html.match(/<h2>/g) || []).length, sections.length);
}
console.log('U+2014: 0 across 6 sources and 5 generated files; 21 section headings verified');
