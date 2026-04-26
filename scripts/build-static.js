import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const clientAssetsDir = path.join(distDir, 'client', 'assets');
const assetsDir = path.join(distDir, 'assets');

function copyRecursive(src, dest) {
  const entries = fs.readdirSync(src, { withFileTypes: true });
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

console.log('Building static site...');
execSync('npx vite build --mode production --outDir dist', { stdio: 'inherit' });

if (!fs.existsSync(clientAssetsDir)) {
  throw new Error(`Expected client assets to exist at ${clientAssetsDir}`);
}

fs.rmSync(assetsDir, { recursive: true, force: true });
copyRecursive(clientAssetsDir, assetsDir);

const assetFiles = fs.readdirSync(assetsDir);
const cssFiles = assetFiles.filter((file) => file.endsWith('.css'));
const jsFiles = assetFiles.filter((file) => file.endsWith('.js'));

const cssTag = cssFiles
  .map((file) => `<link rel="stylesheet" href="/assets/${file}" />`)
  .join('\n    ');
const jsTags = jsFiles
  .map((file) => `<script type="module" src="/assets/${file}"></script>`)
  .join('\n    ');

const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>PrataCast</title>
    ${cssTag}
  </head>
  <body>
    <div id="root"></div>
    ${jsTags}
  </body>
</html>
`;

fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf8');
console.log('Static build generated in dist/');
