import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const distAssetsDir = path.join(distDir, 'assets');
const publicDir = path.join(rootDir, 'public');
const docsDir = path.join(rootDir, 'docs');

if (!fs.existsSync(distAssetsDir)) {
  throw new Error('dist/assets not found. Run `npm run build` first.');
}

const cssFile = fs.readdirSync(distAssetsDir).find((f) => f.endsWith('.css'));
if (!cssFile) {
  throw new Error('Compiled CSS file not found in dist/assets.');
}

const rawCss = fs
  .readFileSync(path.join(distAssetsDir, cssFile), 'utf8')
  .replace(/<\/style/gi, '<\\/style');

const esbuildResult = await build({
  entryPoints: [path.join(rootDir, 'src/main.tsx')],
  bundle: true,
  minify: true,
  write: false,
  format: 'iife',
  jsx: 'automatic',
  target: ['es2020'],
  define: {
    'process.env.NODE_ENV': '"production"',
  },
  loader: {
    '.css': 'empty',
  },
});

let bundleJs = esbuildResult.outputFiles[0].text;

const imageAssets = [
  'src/assets/images/qurandrive_morning_commute_1797511875968.jpg',
  'src/assets/images/qurandrive_carplay_controls_1797511875262.jpg',
];

for (const assetRel of imageAssets) {
  const diskPath = path.join(rootDir, assetRel);
  if (fs.existsSync(diskPath)) {
    const b64 = fs.readFileSync(diskPath).toString('base64');
    const dataUrl = `data:image/jpeg;base64,${b64}`;
    bundleJs = bundleJs
      .split(`./${assetRel}`)
      .join(dataUrl)
      .split(`/${assetRel}`)
      .join(dataUrl);
  }
}

bundleJs = bundleJs.replace(/<\/script/gi, '<\\/script');

const htmlTemplate = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');

const standaloneHtml = htmlTemplate
  .replace(
    '<script type="module" src="/src/main.tsx"></script>',
    () => `<script>${bundleJs}</script>`
  )
  .replace(
    '</head>',
    () => `  <style>${rawCss}</style>\n  </head>`
  );

fs.mkdirSync(publicDir, { recursive: true });
fs.mkdirSync(docsDir, { recursive: true });

const publicOut = path.join(publicDir, 'qurandrive-website.html');
const docsOut = path.join(docsDir, 'index.html');
const rootOut = path.join(rootDir, 'qurandrive-github-pages.html');

fs.writeFileSync(publicOut, standaloneHtml, 'utf8');
fs.writeFileSync(docsOut, standaloneHtml, 'utf8');
fs.writeFileSync(path.join(docsDir, '.nojekyll'), '', 'utf8');
fs.writeFileSync(rootOut, standaloneHtml, 'utf8');

const sizeKb = (Buffer.byteLength(standaloneHtml, 'utf8') / 1024).toFixed(1);
console.log(`Generated standalone HTML (${sizeKb} KB):`);
console.log(`- ${docsOut}`);
console.log(`- ${publicOut}`);
console.log(`- ${rootOut}`);
