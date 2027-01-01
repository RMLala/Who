import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
const source = await readFile(path.join(root, 'www/index.html'), 'utf8');
const cloud = await readFile(path.join(root, 'www/appforge-cloud-sync.js'), 'utf8');
const replaceOnce = (text, from, to, label) => {
  const first = text.indexOf(from);
  if (first < 0 || text.indexOf(from, first + from.length) >= 0) {
    throw new Error('Standalone build: invalid or ambiguous source marker: ' + label);
  }
  return text.slice(0, first) + to + text.slice(first + from.length);
};

let html = source;
html = replaceOnce(html, '<link rel="manifest" href="manifest.webmanifest">', '', 'PWA manifest');
html = replaceOnce(html, '<link rel="apple-touch-icon" href="icons/icon-192.png">', '', 'PWA icon link');
html = replaceOnce(html, '<title>WorshipFlow</title>', '<title>WorshipFlow ' + pkg.version + ' — Standalone</title><!-- Standalone build: PWA manifest omitted -->', 'title');
html = replaceOnce(html, '<script src="appforge-cloud-sync.js"></script>\n', '', 'external cloud script');
html = replaceOnce(
  html,
  '<script>\nconst NativeAudioAPI=',
  '<script>\n/* AppForge Cloud SDK — inlined for standalone HTML */\n' + cloud + '\n</script>\n<script>\nconst NativeAudioAPI=',
  'cloud SDK insertion point'
);
html = '<!-- WorshipFlow ' + pkg.version + ' standalone HTML. Generated from www/index.html + appforge-cloud-sync.js. -->\n' + html;
if (html.includes('<script src="appforge-cloud-sync.js"') || html.includes('href="manifest.webmanifest"')) {
  throw new Error('Standalone build still references an external PWA/cloud asset.');
}
if (!html.includes("const VER='" + pkg.version + "'")) {
  throw new Error('Standalone version does not match package.json.');
}
const outDir = path.join(root, 'dist');
await mkdir(outDir, { recursive: true });
const out = path.join(outDir, 'WorshipFlow-' + pkg.version + '-standalone.html');
await writeFile(out, html, 'utf8');
console.log('Generated ' + path.relative(root, out) + ' (' + Buffer.byteLength(html) + ' bytes).');
