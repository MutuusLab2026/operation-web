import { useId, useMemo, useState, type KeyboardEvent } from 'react'

type Props = {
  value: string
  options: string[]
  onChange: (team: string) => void
  placeholder?: string
}

const compact = (text: string) => text.replace(/\s+/g, '').toLowerCase()

/**
 * 이미 존재하는 팀명 중에서만 Owner를 고르는 검색형 선택 입력.
 * 입력한 글자로 후보를 좁히지만, 목록에서 고르지 않은 값은 Owner로 확정되지 않는다.
 */
export default function OwnerTeamSelect({ value, options, onChange, placeholder = '팀명을 검색해 선택하세요.' }: Props) {
  const listId = useId()
  const [open, setOpen] = useState(false)
  // null이면 검색어를 입력하지 않은 상태: 입력창에는 선택된 팀명을 보여주고 전체 후보를 나열한다.
  const [query, setQuery] = useState<string | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const candidates = useMemo(() => {
    const keyword = compact(query ?? '')
    return keyword ? options.filter((option) => compact(option).includes(keyword)) : options
  }, [options, query])

  const safeActiveIndex = Math.min(activeIndex, Math.max(0, candidates.length - 1))

  const close = () => {
    setOpen(false)
    setQuery(null)
  }

  const select = (team: string) => {
    onChange(team)
    close()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (!open) setOpen(true)
      else setActiveIndex(Math.min(safeActiveIndex + 1, candidates.length - 1))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex(Math.max(safeActiveIndex - 1, 0))
    } else if (event.key === 'Enter') {
      // 폼 제출이나 화면 전환으로 이어지지 않도록 항상 막고, 열린 목록에서만 선택한다.
      event.preventDefault()
      if (open && candidates[safeActiveIndex]) select(candidates[safeActiveIndex])
    } else if (event.key === 'Escape' && open) {
      event.preventDefault()
      close()
    }
  }

  return (
    <div
      className="team-select"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close()
      }}
    >
      <input
        role="combobox"
        aria-label="Owner 팀"
        aria-expanded={open}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={open && candidates.length ? `${listId}-${safeActiveIndex}` : undefined}
        autoComplete="off"
        value={query ?? value}
        placeholder={placeholder}
        onFocus={(event) => { setOpen(true); event.currentTarget.select() }}
        onClick={() => setOpen(true)}
        onChange={(event) => { setQuery(event.target.value); setActiveIndex(0); setOpen(true) }}
        onKeyDown={handleKeyDown}
      />
      {value && (
        <button className="team-select-clear" type="button" aria-label="Owner 선택 해제" onClick={() => onChange('')}>×</button>
      )}
      {open && (
        <ul className="team-select-list" id={listId} role="listbox" aria-label="팀 목록">
          {candidates.length ? candidates.map((team, index) => (
            <li
              key={team}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={team === value}
              className={`${index === safeActiveIndex ? 'active' : ''} ${team === value ? 'selected' : ''}`}
              ref={index === safeActiveIndex ? (element) => element?.scrollIntoView({ block: 'nearest' }) : undefined}
              onMouseDown={(event) => event.preventDefault()}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => select(team)}
            >
              {team}
            </li>
          )) : <li className="team-select-empty" role="option" aria-disabled="true" aria-selected="false">일치하는 팀이 없습니다. 목록에 있는 팀만 선택할 수 있습니다.</li>}
        </ul>
      )}
    </div>
  )
}
