import { readFileSync, writeFileSync, mkdirSync, rmSync, renameSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const root = dirname(fileURLToPath(import.meta.url));
const langs = ['ko', 'en', 'ja'];
const sourcePattern = /^Source: (https:\/\/github\.com\/hslcrb\/lemonade-skills\/(?:commit|blob)\/[0-9a-f]{40}(?:\/[a-zA-Z0-9._/-]+)?)$/;
const titles = { ko: '레모네이드 통합 개발기', en: 'Lemonade development history', ja: 'Lemonade 統合開発記録' };
const labels = { ko: '원본 근거', en: 'Original evidence', ja: '原本の根拠' };

export function parse(md) {
    const lines = md.replace(/\r\n/g, '\n').trimEnd().split('\n');
    if (lines.shift() !== '# lemonade — Integrated development history') throw Error('Invalid document title');
    const sections = [];
    let current, lang;
    for (const line of lines) {
        if (!line.trim()) continue;
        const id = /^## (E\d{2})$/.exec(line);
        if (id) {
            if (sections.some(s => s.id === id[1])) throw Error('Duplicate evidence ID');
            current = { id: id[1], source: '', translations: {} };
            sections.push(current);
            lang = undefined;
            continue;
        }
        if (!current) throw Error('Missing evidence section');
        const source = sourcePattern.exec(line);
        if (source && !current.source && !lang) {
            if (source[1].split('/').some(s => s === '..' || s === '.')) throw Error('Unsafe source path');
            current.source = source[1];
            continue;
        }
        const locale = /^### (ko|en|ja)$/.exec(line);
        if (locale) {
            if (!current.source || langs[Object.keys(current.translations).length] !== locale[1]) throw Error('Missing or misordered language');
            lang = locale[1];
            current.translations[lang] = { title: '', paragraphs: [] };
            continue;
        }
        const part = current.translations[lang];
        if (!part || /[<>]/.test(line) || /^[#>*\x60]/.test(line.replace(/^#### /, ''))) throw Error('Unsupported Markdown or raw HTML');
        if (line.startsWith('#### ') && !part.title && !part.paragraphs.length) {
            part.title = line.slice(5);
        } else if (part.title && !line.startsWith('#') && !line.startsWith('Source: ')) {
            part.paragraphs.push(line);
        } else throw Error('Invalid section body');
    }
    if (!sections.length || sections.some(s => !s.source || langs.some(l => !s.translations[l]?.title || !s.translations[l]?.paragraphs.length))) throw Error('Incomplete evidence or translation');
    return sections;
}

const escapeHtml = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const literal = value => '{' + JSON.stringify(value) + '}';
const runtime = [
    'declare global { namespace JSX { interface IntrinsicElements { [name: string]: Record<string, string>; } } }',
    'type Rendered = { html: string };',
    'function escapeHtml(value: string): string { return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll(String.fromCharCode(34), "&quot;").replaceAll(String.fromCharCode(39), "&#39;"); }',
    'function h(tag: string, props: Record<string,string> | null, ...children: (Rendered|string)[]): Rendered {',
    '    const attrs = Object.entries(props || {}).map(([k,v]) => " " + k + "=\\\"" + escapeHtml(v) + "\\\"").join("");',
    '    return { html: "<" + tag + attrs + ">" + children.map(c => typeof c === "string" ? escapeHtml(c) : c.html).join("") + "</" + tag + ">" };',
    '}'
].join('\n');

export function generate(sections) {
    const pages = langs.map(lang => {
        const nav = langs.map(l => '<a href="' + l + '.html" lang="' + l + '"' + (l === lang ? ' aria-current="page"' : '') + '>' + l.toUpperCase() + '</a>').join('');
        const body = sections.map(s => {
            const t = s.translations[lang];
            return '<section id="' + s.id + '"><h2>' + literal(s.id + ' — ' + t.title) + '</h2>' + t.paragraphs.map(p => '<p>' + literal(p) + '</p>').join('') + '<p><a href=' + literal(s.source) + '>' + literal(labels[lang]) + '</a></p></section>';
        }).join('\n');
        return '    ' + lang + ': (<main><nav aria-label="Language">' + nav + '</nav><h1>' + literal(titles[lang]) + '</h1>\n' + body + '\n</main>).html';
    }).join(',\n');
    return '// Generated from history.md. Do not edit.\n' + runtime + '\nexport const pages = {\n' + pages + '\n};\n';
}

export function build(md, out) {
    const sections = parse(md);
    const version = execFileSync('tsc', ['--version'], { encoding: 'utf8' }).trim();
    if (version !== 'Version 5.8.3') throw Error('Expected TypeScript 5.8.3; got ' + version);
    const temp = out + '.tmp';
    rmSync(temp, { recursive: true, force: true });
    mkdirSync(temp, { recursive: true });
    const tsx = join(temp, 'history.generated.tsx');
    writeFileSync(tsx, generate(sections));
    execFileSync('tsc', ['--strict', '--noEmitOnError', '--target', 'ES2021', '--module', 'commonjs', '--jsx', 'react', '--jsxFactory', 'h', tsx], { stdio: 'inherit' });
    const require = createRequire(import.meta.url);
    const compiled = join(temp, 'history.generated.js');
    delete require.cache[compiled];
    const { pages } = require(compiled);
    const style = 'body{margin:0;background:#F8F7EC;color:#173B2C;font:1.1rem/1.7 system-ui,sans-serif}main{max-width:72ch;padding:clamp(1rem,4vw,3rem);margin:auto;overflow-wrap:anywhere}nav{display:flex;gap:1.2rem;flex-wrap:wrap}a{color:inherit;text-decoration:underline;text-underline-offset:.2em}a:focus-visible{outline:3px solid #173B2C;outline-offset:4px}nav a[aria-current]{background:#F4DF4E;padding:0 .4rem}h1,h2{line-height:1.25}section{border-top:1px solid #173B2C;padding:1rem 0}p{max-width:65ch}@media(prefers-color-scheme:dark){body{background:#173B2C;color:#F8F7EC}section{border-color:#F8F7EC}nav a[aria-current]{color:#173B2C}a:focus-visible{outline-color:#F4DF4E}}';
    for (const lang of langs) {
        writeFileSync(join(temp, lang + '.html'), '<!doctype html><html lang="' + lang + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; base-uri \'none\'; form-action \'none\'"><title>' + escapeHtml(titles[lang]) + '</title><style>' + style + '</style></head><body>' + pages[lang] + '</body></html>\n');
    }
    rmSync(out, { recursive: true, force: true });
    renameSync(temp, out);
    console.log('Built ' + sections.length + ' evidence sections × 3 languages with ' + version);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    const md = readFileSync(join(root, 'history.md'), 'utf8');
    const out = join(root, 'dist');
    if (process.argv.includes('--test')) {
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
    }
    build(md, out);
}
