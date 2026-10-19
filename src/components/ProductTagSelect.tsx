import { useId, useMemo, useState, type KeyboardEvent } from 'react'
import { normalizeTag } from '../domain/catalog'

type Props = {
  value: string[]
  options: string[]
  onChange: (tags: string[]) => void
  placeholder?: string
}

type Row = { kind: 'existing' | 'create'; tag: string }

/**
 * 상품 Tag 여러 개를 고르는 입력. 이미 등록된 Tag를 검색해 선택하거나,
 * 목록에 없는 Tag는 입력한 값 그대로 직접 추가할 수 있다. (Enter 또는 쉼표로 확정)
 */
export default function ProductTagSelect({ value, options, onChange, placeholder = 'Tag를 검색하거나 직접 입력하세요.' }: Props) {
  const listId = useId()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)

  const normalizedQuery = normalizeTag(query)
  const alreadySelected = Boolean(normalizedQuery) && value.includes(normalizedQuery)

  const rows = useMemo<Row[]>(() => {
    const existing = options
      .filter((tag) => !value.includes(tag) && (!normalizedQuery || tag.includes(normalizedQuery)))
      .map((tag): Row => ({ kind: 'existing', tag }))
    const exactExists = options.includes(normalizedQuery)
    const canCreate = Boolean(normalizedQuery) && !exactExists && !alreadySelected
    return canCreate ? [...existing, { kind: 'create', tag: normalizedQuery }] : existing
  }, [options, value, normalizedQuery, alreadySelected])

  const safeActiveIndex = Math.min(activeIndex, Math.max(0, rows.length - 1))

  const addTag = (tag: string) => {
    const normalized = normalizeTag(tag)
    if (normalized && !value.includes(normalized)) onChange([...value, normalized])
    setQuery('')
    setActiveIndex(0)
  }

  const removeTag = (tag: string) => onChange(value.filter((item) => item !== tag))

  // Enter·쉼표: 강조된 후보가 있으면 그것을, 없으면 입력한 값을 Tag로 확정한다.
  const commit = () => {
    const row = rows[safeActiveIndex]
    if (row) addTag(row.tag)
    else if (normalizedQuery) addTag(normalizedQuery)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (!open) setOpen(true)
      else setActiveIndex(Math.min(safeActiveIndex + 1, rows.length - 1))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex(Math.max(safeActiveIndex - 1, 0))
    } else if (event.key === 'Enter' || event.key === ',') {
      // 폼 제출·쉼표 문자 입력을 막고 Tag로 확정한다.
      event.preventDefault()
      if (normalizedQuery) commit()
      else if (event.key === 'Enter' && open && rows[safeActiveIndex]) addTag(rows[safeActiveIndex].tag)
    } else if (event.key === 'Backspace' && !query && value.length) {
      removeTag(value[value.length - 1])
    } else if (event.key === 'Escape' && open) {
      event.preventDefault()
      setOpen(false)
    }
  }

  return (
    <div
      className="tag-select"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) { setOpen(false); setQuery('') }
      }}
    >
      <div className="tag-select-box">
        {value.map((tag) => (
          <span className="tag-chip" key={tag}>
            {tag}
            <button type="button" aria-label={`${tag} 삭제`} onClick={() => removeTag(tag)}>×</button>
          </span>
        ))}
        <input
          role="combobox"
          aria-label="상품 Tag"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={open && rows.length ? `${listId}-${safeActiveIndex}` : undefined}
          autoComplete="off"
          value={query}
          placeholder={value.length ? '' : placeholder}
          onFocus={() => setOpen(true)}
          onClick={() => setOpen(true)}
          onChange={(event) => { setQuery(event.target.value.replace(/,/g, '')); setActiveIndex(0); setOpen(true) }}
          onKeyDown={handleKeyDown}
        />
      </div>
      {open && (
        <ul className="tag-select-list" id={listId} role="listbox" aria-label="상품 Tag 목록">
          {rows.length ? rows.map((row, index) => (
            <li
              key={`${row.kind}-${row.tag}`}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={false}
              className={`${index === safeActiveIndex ? 'active' : ''} ${row.kind === 'create' ? 'create' : ''}`}
              ref={index === safeActiveIndex ? (element) => element?.scrollIntoView({ block: 'nearest' }) : undefined}
              onMouseDown={(event) => event.preventDefault()}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => addTag(row.tag)}
            >
              {row.kind === 'create' ? <>＋ “{row.tag}” 직접 추가</> : row.tag}
            </li>
          )) : (
            <li className="tag-select-empty" role="option" aria-disabled="true" aria-selected="false">
              {alreadySelected ? '이미 추가된 Tag입니다.' : '선택할 수 있는 Tag가 없습니다. 입력해서 직접 추가하세요.'}
            </li>
          )}
        </ul>
      )}
    </div>
  )
}
