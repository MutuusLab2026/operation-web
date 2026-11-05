import { useEffect, type RefObject } from 'react'

// 열려 있는 동안 상자(ref) 밖을 누르면 onClose를 부른다.
export const useClickOutside = (ref: RefObject<HTMLElement | null>, open: boolean, onClose: () => void) => {
  useEffect(() => {
    if (!open) return undefined
    const onDown = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) onClose()
    }
    window.addEventListener('mousedown', onDown)
    return () => window.removeEventListener('mousedown', onDown)
  }, [open, ref, onClose])
}
