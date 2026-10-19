// RC카 디스플레이 화면(display.html)을 파일 하나(dist-display/rc-display-demo.html)로 묶는다.
// 서버 없이 더블클릭으로 열리며, Operation Web 없이 정책 → Kill Switch 과정을 반복 재생하는 시연 모드로 동작한다.
// 사용: 프로젝트 폴더에서 `node scripts/build-display-standalone.mjs`
import { build } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = resolve(root, 'dist-display')

await build({
  root,
  configFile: false,
  plugins: [react()],
  logLevel: 'warn',
  build: {
    outDir,
    emptyOutDir: true,
    cssCodeSplit: false,
    modulePreload: false,
    assetsInlineLimit: 100_000_000,
    rollupOptions: { input: resolve(root, 'display.html') },
  },
})

const read = (path) => readFileSync(resolve(outDir, `.${path}`), 'utf8')
let html = readFileSync(resolve(outDir, 'display.html'), 'utf8')
html = html.replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/, (_, src) => `<script type="module">${read(src).replaceAll('</script', '<\\/script')}</script>`)
html = html.replace(/<link rel="stylesheet" crossorigin href="([^"]+)">/, (_, href) => `<style>${read(href)}</style>`)
html = html.replace('<head>', '<head>\n    <script>window.RC_DISPLAY_DEMO = true</script>')
if (/src="\/assets|href="\/assets/.test(html)) throw new Error('묶지 못한 파일이 남아 있습니다')
writeFileSync(resolve(outDir, 'rc-display-demo.html'), html)
console.log('dist-display/rc-display-demo.html')
