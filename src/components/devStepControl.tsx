import { useEffect, useRef, useState } from 'react'

// 개발자 전용: 시연용 모달의 자동 진행을 멈추고 한 단계씩 넘겨 보는 기능.
// 주소 끝에 `?dev`를 붙여 한 번 열면(예: /registry?dev) 브라우저 탭을 닫을 때까지 유지되고, `?dev=off`로 끈다.
// 켜지 않으면 화면에 아무것도 나타나지 않고 키 입력도 받지 않는다. (발표 화면에는 영향 없음)
const KEY = 'fp-dev'

export const isDevMode = () => {
  try {
    const flag = new URLSearchParams(window.location.search).get('dev')
    if (flag === 'off') sessionStorage.removeItem(KEY)
    else if (flag !== null) sessionStorage.setItem(KEY, '1')
    return sessionStorage.getItem(KEY) === '1'
  } catch {
    return new URLSearchParams(window.location.search).has('dev')
  }
}

// Space: 일시정지/재개, →: 다음 단계, ←: 이전 단계(둘 다 누르면 일시정지). 일시정지 중인지를 돌려준다.
export function useDevStepControl(onNext: () => void, onPrev: () => void) {
  const [dev] = useState(isDevMode)
  const [paused, setPaused] = useState(false)
  const nextRef = useRef(onNext)
  const prevRef = useRef(onPrev)
  useEffect(() => { nextRef.current = onNext; prevRef.current = onPrev })

  useEffect(() => {
    if (!dev) return undefined
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code === 'Space') { event.preventDefault(); setPaused((current) => !current) }
      if (event.key === 'ArrowRight') { setPaused(true); nextRef.current() }
      if (event.key === 'ArrowLeft') { setPaused(true); prevRef.current() }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [dev])

  return { dev, paused }
}

export const DevPausedBadge = ({ dev, paused }: { dev: boolean; paused: boolean }) =>
  dev ? (
    <small style={{ position: 'absolute', top: 10, right: 56, padding: '2px 8px', borderRadius: 4, background: paused ? '#fde8e8' : '#eef3fb', color: paused ? '#c0392b' : '#5b6b8c', fontSize: 12 }}>
      DEV {paused ? '⏸ 일시정지 · ←/→: 이전/다음 · Space: 재개' : 'Space: 일시정지 · ←/→: 단계 이동'}
    </small>
  ) : null
