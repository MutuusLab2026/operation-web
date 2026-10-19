import type { RcCarAdapter } from './types'

// 연동을 켜지 않았을 때 쓰는 adapter. 같은 입력에 항상 같은 결과를 내고 네트워크를 쓰지 않는다.
export const mockRcCarAdapter: RcCarAdapter = {
  enabled: false,
  endpoint: '',
  async send() {
    return { ok: true }
  },
  async probe() {
    return false
  },
}
