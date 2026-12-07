import { build } from 'esbuild';
import { mkdir, copyFile, readdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';

execFileSync('python3', ['i18n/build.py'], { stdio: 'inherit' });
const modules = 'node_modules/';
for (const folder of ['vendor/css', 'vendor/webfonts', 'dist/css', 'dist/js']) {
  await mkdir(folder, { recursive: true });
}
const assets = [
  ['@fortawesome/fontawesome-free/LICENSE.txt', 'vendor/fontawesome-LICENSE.txt'],
  ['bootstrap/LICENSE', 'vendor/bootstrap-LICENSE.txt'],
  ['jquery/LICENSE.txt', 'vendor/jquery-LICENSE.txt'],
  ['animate.css/LICENSE', 'vendor/animate-LICENSE.txt'],
  ['bootstrap/dist/css/bootstrap.min.css', 'vendor/bootstrap.min.css'],
  ['bootstrap/dist/js/bootstrap.bundle.min.js', 'vendor/bootstrap.bundle.min.js'],
  ['jquery/dist/jquery.min.js', 'vendor/jquery.min.js'],
  ['@fortawesome/fontawesome-free/css/all.min.css', 'vendor/css/all.min.css'],
  ...['fa-brands-400', 'fa-solid-900', 'fa-regular-400', 'fa-v4compatibility'].map(font =>
    ['@fortawesome/fontawesome-free/webfonts/' + font + '.woff2', 'vendor/webfonts/' + font + '.woff2'])
];
for (const [src, dest] of assets) await copyFile(modules + src, dest);
for (const dir of ['js', 'css']) {
  const files = (await readdir(dir)).filter(f => f.endsWith('.' + dir) && !f.endsWith('.min.' + dir));
  for (const file of files) {
    await build({entryPoints: [dir + '/' + file], outfile: 'dist/' + dir + '/' + file.replace(/\.(js|css)$/, '.min.$1'), minify: true, legalComments: 'inline'});
  }
}
await build({entryPoints: [modules + 'animate.css/animate.compat.css'], outfile: 'dist/css/animate.min.css', minify: true, legalComments: 'inline'});
