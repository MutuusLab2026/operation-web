import { defineConfig, loadEnv, type ProxyOptions } from 'vite'
import react from '@vitejs/plugin-react'

// A/B Test는 Unleash를 쓴다(unleash/docker-compose.yml, BASE_URI_PATH=/unleash).
// - `/unleash-api/...` → Unleash 관리 API(`/unleash/api/admin/...`). 관리자 토큰은 `.env`의 UNLEASH_ADMIN_TOKEN을 서버에서만 붙이고 브라우저에는 두지 않는다.
// - `/unleash/...` → Unleash 원본 관리 화면. 같은 사이트처럼 열리게 넘긴다.
const UNLEASH_URL = 'http://localhost:4242'
const createUnleashProxy = (adminToken: string) => ({
  '^/unleash-api(/|$)': {
    target: UNLEASH_URL,
    rewrite: (path: string) => path.replace(/^\/unleash-api/, '/unleash/api/admin'),
    headers: adminToken ? { Authorization: adminToken } : undefined,
  },
  '^/unleash(/|$)': { target: UNLEASH_URL, ws: true },
})

// SDK 시뮬레이터 2종을 같은 주소의 하위 경로로 연다. 시뮬레이터는 서버 안(127.0.0.1)에서만 띄운다.
// - `/unleash-simulation/...` → v1.27(Unleash SDK + OpenFeature SDK), 8089
// - `/openfeature-simulation/...` → v1.29(자체 정책 관리 + OpenFeature SDK), 8090
// 시뮬레이터 화면은 `/api/...`, `/ab-lab.js`처럼 주소 맨 앞 기준 경로를 쓴다. 원본은 고치지 않고 HTML·JS 응답에서만 하위 경로를 붙여 전달한다.
const SIMULATOR_ROOT_PATHS = /(['"`])\/(?=api\/|ab-lab\.js|action-flow\.js|architecture\.js|vehicle-status\.js|diagram\.svg)/g
// vite.config.ts는 Node 타입 정의 없이 검사하므로 프록시 응답에서 쓰는 부분만 최소 형태로 적는다.
type ProxyHeaders = Record<string, string | string[] | number | undefined>
interface SimulatorResponse {
  statusCode?: number
  headers: ProxyHeaders
  setEncoding(encoding: 'utf8'): void
  on(event: 'data', listener: (chunk: string) => void): void
  on(event: 'end', listener: () => void): void
  pipe(destination: BrowserResponse): void
}
interface BrowserResponse {
  writeHead(status: number, headers: ProxyHeaders): void
  end(body: string): void
}
interface ProxyResponseEvents {
  on(event: 'proxyRes', listener: (proxyRes: SimulatorResponse, req: unknown, res: BrowserResponse) => void): void
}
function simulatorProxy(prefix: string, target: string): ProxyOptions {
  return {
    target,
    rewrite: (path) => {
      const rest = path.slice(prefix.length)
      return rest.startsWith('/') ? rest : `/${rest}`
    },
    selfHandleResponse: true,
    configure: (proxy) => {
      ;(proxy as unknown as ProxyResponseEvents).on('proxyRes', (proxyRes, _req, res) => {
        const status = proxyRes.statusCode ?? 502
        if (!/text\/html|javascript/.test(String(proxyRes.headers['content-type'] ?? ''))) {
          res.writeHead(status, proxyRes.headers)
          proxyRes.pipe(res)
          return
        }
        let text = ''
        proxyRes.setEncoding('utf8')
        proxyRes.on('data', (chunk) => (text += chunk))
        proxyRes.on('end', () => {
          const body = text.replace(SIMULATOR_ROOT_PATHS, `$1${prefix}/`)
          const headers = { ...proxyRes.headers }
          delete headers['content-length']
          res.writeHead(status, headers)
          res.end(body)
        })
      })
    },
  }
}
const simulatorProxies = {
  '^/unleash-simulation(/|$|\\?)': simulatorProxy('/unleash-simulation', 'http://127.0.0.1:8089'),
  '^/openfeature-simulation(/|$|\\?)': simulatorProxy('/openfeature-simulation', 'http://127.0.0.1:8090'),
}

export default defineConfig(({ mode }) => {
  // `.env`의 값(VITE_ 접두어가 없어 브라우저 코드에는 들어가지 않음). 없으면 A/B Test의 Unleash 관리 API 호출이 거절된다.
  const env = loadEnv(mode, '.', '')
  const unleashToken = env.UNLEASH_ADMIN_TOKEN ?? ''
  // vite.config.ts는 Node·DOM 타입 없이 검사하므로 console을 최소 형태로 꺼내 쓴다.
  const log = (globalThis as { console?: { warn: (message: string) => void } }).console
  if (!unleashToken) log?.warn('[operation-web] .env에 UNLEASH_ADMIN_TOKEN이 없습니다. .env.example을 복사해 채우세요(A/B Test의 Unleash 연동에 필요).')
  const unleashProxy = createUnleashProxy(unleashToken)
  return {
  plugins: [react()],
  // 메인 화면과 별도로 RC카 디스플레이 화면(display.html)을 함께 빌드한다.
  build: { rollupOptions: { input: { main: 'index.html', display: 'display.html' } } },
  server: {
    host: '127.0.0.1',
    port: 5173,
    proxy: unleashProxy,
  },
  preview: {
    // 사내 프록시 도메인(app-xxxx.proxy1.ainexus.ktcloud.com)으로 접속해도 막히지 않게 하위 도메인을 허용한다.
    allowedHosts: ['.ainexus.ktcloud.com'],
    proxy: { ...unleashProxy, ...simulatorProxies },
  },
  }
})
