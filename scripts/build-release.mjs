import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const tempOut = path.join(rootDir, '.singlefile-tmp');
const releaseDir = path.join(rootDir, 'release');

fs.mkdirSync(releaseDir, { recursive: true });

// Build an IIFE bundle so the standalone single HTML works even via file:// double-click
await build({
  root: rootDir,
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    outDir: tempOut,
    emptyOutDir: true,
    cssCodeSplit: false,
    assetsInlineLimit: 100000000,
    rollupOptions: {
      output: {
        format: 'iife',
        inlineDynamicImports: true,
        entryFileNames: 'bundle.js',
        assetFileNames: 'bundle.[ext]',
      },
    },
  },
});

const cssPath = path.join(tempOut, 'bundle.css');
const jsPath = path.join(tempOut, 'bundle.js');

const css = fs.existsSync(cssPath) ? fs.readFileSync(cssPath, 'utf8') : '';
const js = fs.readFileSync(jsPath, 'utf8').replace(/<\/script/gi, '<\\/script');

const standaloneHtml = `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
    <meta name="description" content="麦肯基颈椎临床序列引导小游戏与颈椎功能障碍指数（NDI）在线评估系统，免登录打开即用。" />
    <meta name="theme-color" content="#F6F4EF" />
    <title>颈愈 · 麦肯基颈椎康复引导与NDI评估</title>
    <style>${css}</style>
  </head>
  <body class="bg-[#F6F4EF] text-[#1F2926] antialiased selection:bg-[#2C6E58]/15 selection:text-[#1E503F]">
    <div id="root"></div>
    <script>${js}</script>
  </body>
</html>
`;

const singleOutPath = path.join(releaseDir, '颈愈-麦肯基颈椎康复小游戏.html');
fs.writeFileSync(singleOutPath, standaloneHtml, 'utf8');
fs.rmSync(tempOut, { recursive: true, force: true });

console.log('Generated standalone HTML:', singleOutPath, `(${(standaloneHtml.length / 1024).toFixed(1)} KB)`);
