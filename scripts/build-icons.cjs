// Rebuild Google Material Symbols subsets when a new icon is added to markup.
// The original axes are preserved. Run explicitly when online, then commit the
// resulting fonts and CSS so the deployed site never needs Google Fonts.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const files = [
  ...fs.readdirSync(root).filter(n => n.endsWith('.html')).map(n => path.join(root, n)),
  ...fs.readdirSync(path.join(root, 'assets/js')).filter(n => n.endsWith('.js')).map(n => path.join(root, 'assets/js', n)),
];
const icons = new Set();
for (const file of files) {
  const text = fs.readFileSync(file, 'utf8');
  for (const m of text.matchAll(/<(?:span|i)[^>]*material-symbols-outlined[^>]*>([^<]*)</g)) {
    if (/^[a-z0-9_]+$/.test(m[1].trim())) icons.add(m[1].trim());
  }
  for (const m of text.matchAll(/(?:\bicon|"icon")\s*:\s*["']([a-z0-9_]+)["']/g)) icons.add(m[1]);
}
const iconNames = [...icons].sort().join(',');
const variants = [
  ['2', 'material-symbols-full.css', 'Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200'],
  ['3', 'material-symbols-weight-fill.css', 'Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap'],
];
const ua = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
async function main() {
  const outputs = [];
  for (const [id, cssName, family] of variants) {
    const source = 'https://fonts.googleapis.com/css2?family=' + family + '&icon_names=' + iconNames;
    const resp = await fetch(source, {headers:{'User-Agent':ua}});
    if (!resp.ok) throw new Error('Google Fonts CSS request failed: ' + resp.status);
    const css = await resp.text();
    const url = css.match(/url\((https:\/\/[^)]+)\)/)?.[1];
    if (!url) throw new Error('Google Fonts CSS lacks a WOFF2 source');
    const fontRes = await fetch(url);
    if (!fontRes.ok) throw new Error('Google Fonts WOFF2 request failed: ' + fontRes.status);
    const font = Buffer.from(await fontRes.arrayBuffer());
    if (font.subarray(0, 4).toString() !== 'wOF2') throw new Error('Invalid WOFF2 file');
    const file = 'material-symbols-' + id + '-subset.woff2';
    outputs.push([file, font], [cssName, css.replace(url,file)]);
  }
  const dir = path.join(root, 'assets/fonts');
  for (const [name, data] of outputs) fs.writeFileSync(path.join(dir,name),data);
  fs.writeFileSync(path.join(dir,'material-symbols-icons.txt'), [...icons].sort().join('\n')+'\n');
  console.log('Built two icon subsets with', icons.size, 'icons');
}
main().catch(err => { console.error(err); process.exitCode = 1; });
