import { useEffect, useMemo, useState } from 'react'
import { getFeatureRelationIssues, type Feature } from '../domain/catalog'

type MappingMode = 'tag' | 'name'

type FeatureMappingModalProps = {
  availableFeatures: Feature[]
  initialFeatures: Feature[]
  catalogScope: {
    country: string
    vehicleModel: string
    trim: string
  }
  onCancel: () => void
  onConfirm: (features: Feature[]) => void
}

const normalizeQuery = (value: string) => value.trim().replace(/^#/, '').trim()

function FeatureMappingModal({ availableFeatures, initialFeatures, catalogScope, onCancel, onConfirm }: FeatureMappingModalProps) {
  const [mappingQuery, setMappingQuery] = useState('')
  const [mappingMode, setMappingMode] = useState<MappingMode>('tag')
  const [activeSearch, setActiveSearch] = useState('')
  const [selectedFeatureIds, setSelectedFeatureIds] = useState<string[]>([])
  const [draftFeatures, setDraftFeatures] = useState<Feature[]>(initialFeatures)

  const normalizedQuery = normalizeQuery(mappingQuery)
  const canSearch = Boolean(normalizedQuery)
  const featureById = useMemo(() => new Map(availableFeatures.map((feature) => [feature.id, feature])), [availableFeatures])

  const scopedFeatures = useMemo(
    () => availableFeatures.filter((feature) => (
      feature.country === catalogScope.country
      && feature.vehicleModel === catalogScope.vehicleModel
      && feature.trim === catalogScope.trim
    )),
    [availableFeatures, catalogScope.country, catalogScope.trim, catalogScope.vehicleModel],
  )

  const searchResults = useMemo(() => {
    if (!activeSearch) return []
    const query = activeSearch.toLowerCase()

    return scopedFeatures.filter((feature) => {
      if (mappingMode === 'name') {
        return feature.name.toLowerCase().includes(query) || feature.id.toLowerCase().includes(query)
      }
      return feature.tags.some((tag) => tag.toLowerCase().includes(query))
    })
  }, [activeSearch, mappingMode, scopedFeatures])

  const relationIssues = useMemo(() => getFeatureRelationIssues(draftFeatures), [draftFeatures])
  const blockingIssues = relationIssues.filter((issue) => issue.severity === 'error')
  const warningIssues = relationIssues.filter((issue) => issue.severity === 'warning')

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCancel()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onCancel])

  const runFeatureSearch = () => {
    if (!canSearch) return
    setActiveSearch(normalizedQuery)
    setSelectedFeatureIds([])
  }

  const toggleFeatureSelection = (id: string) => {
    setSelectedFeatureIds((current) => (
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id]
    ))
  }

  const applySelectedFeatures = () => {
    const additions = searchResults.filter((feature) => selectedFeatureIds.includes(feature.id))
    setDraftFeatures((current) => {
      const existingIds = new Set(current.map((feature) => feature.id))
      return [...current, ...additions.filter((feature) => !existingIds.has(feature.id))]
    })
    setSelectedFeatureIds([])
  }

  const clearActiveSearch = () => {
    setActiveSearch('')
    setMappingQuery('')
    setSelectedFeatureIds([])
  }

  const changeMode = (mode: MappingMode) => {
    setMappingMode(mode)
    clearActiveSearch()
  }

  const issueForFeature = (featureId: string) => {
    const error = relationIssues.find((issue) => issue.severity === 'error' && (issue.sourceFeatureId === featureId || issue.targetFeatureId === featureId))
    if (error) return { label: '충돌', className: 'error' }
    const warning = relationIssues.find((issue) => issue.severity === 'warning' && issue.sourceFeatureId === featureId)
    if (warning) return { label: '확인', className: 'warning' }
    return null
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.currentTarget === event.target) onCancel() }}>
      <section className="mapping-modal" role="dialog" aria-modal="true" aria-label="Feature 연결">
        <header className="modal-header">
          <div><h2>Feature 연결</h2><p>{catalogScope.country} / {catalogScope.vehicleModel} / {catalogScope.trim} 적용 범위의 Feature를 조회합니다.</p></div>
          <button className="icon-button" type="button" aria-label="닫기" onClick={onCancel}>×</button>
        </header>

        <div className="mapping-body">
          <section className="mapping-pane">
            <div className="mapping-section-title">Feature 조회</div>
            <div className="mapping-search">
              <select value={mappingMode} onChange={(event) => changeMode(event.target.value as MappingMode)}>
                <option value="tag">Feature Tag</option>
                <option value="name">Feature 명칭 / ID</option>
              </select>
              <input
                value={mappingQuery}
                onChange={(event) => setMappingQuery(event.target.value)}
                onKeyDown={(event) => { if (event.key === 'Enter') runFeatureSearch() }}
                placeholder={mappingMode === 'tag' ? 'Feature Tag를 입력하세요. 예: adas' : 'Feature 명칭 또는 ID를 입력하세요.'}
              />
              <button className="primary-btn search-btn" type="button" disabled={!canSearch} onClick={runFeatureSearch}>조회</button>
            </div>

            {activeSearch && (
              <div className="active-filter">
                <span>{mappingMode === 'tag' ? 'Feature Tag' : '검색어'}</span>
                <b>{activeSearch}</b>
                <button type="button" aria-label="검색 조건 지우기" onClick={clearActiveSearch}>×</button>
              </div>
            )}

            <div className="mapping-table">
              <div className="mapping-head"><span>선택</span><span>Feature ID</span><span>Feature 명칭</span><span>Control Point</span></div>
              {searchResults.length ? searchResults.map((feature) => {
                const alreadyApplied = draftFeatures.some((item) => item.id === feature.id)
                return (
                  <label className={`mapping-row ${alreadyApplied ? 'already' : ''}`} key={feature.id}>
                    <span><input type="checkbox" disabled={alreadyApplied} checked={selectedFeatureIds.includes(feature.id)} onChange={() => toggleFeatureSelection(feature.id)} /></span>
                    <span>{feature.id}</span>
                    <span>{feature.name}{alreadyApplied && <small>연결됨</small>}</span>
                    <span>{feature.controlPoints.join(' / ') || '-'}</span>
                  </label>
                )
              }) : <div className="empty-state compact">{activeSearch ? '검색 결과가 없습니다.' : '검색 조건을 입력한 뒤 조회하세요.'}</div>}
            </div>

            <div className="mapping-apply-row">
              <span>{selectedFeatureIds.length}건 선택</span>
              <button className="secondary-btn" type="button" disabled={!selectedFeatureIds.length} onClick={applySelectedFeatures}>선택 적용</button>
            </div>
          </section>

          <section className="mapping-pane result-pane">
            <div className="mapping-section-title">적용 결과 <span>총 {draftFeatures.length}건</span></div>
            <div className="mapping-result-table">
              <div className="result-head"><span></span><span>Feature ID</span><span>Feature 명칭</span><span>관계 검증</span></div>
              {draftFeatures.length ? draftFeatures.map((feature) => {
                const issue = issueForFeature(feature.id)
                return (
                  <div className="result-row" key={feature.id}>
                    <button type="button" aria-label={`${feature.name} 제거`} onClick={() => setDraftFeatures((current) => current.filter((item) => item.id !== feature.id))}>×</button>
                    <span>{feature.id}</span><span>{feature.name}</span><span>{issue ? <i className={`relation-badge ${issue.className}`}>{issue.label}</i> : '-'}</span>
                  </div>
                )
              }) : <div className="empty-state compact">적용된 Feature가 없습니다.</div>}
            </div>

            {(warningIssues.length > 0 || blockingIssues.length > 0) && (
              <div className="conflict-reason relation-check-result">
                <h4>Feature 관계 검증</h4>
                <ol>
                  {warningIssues.map((issue) => (
                    <li className="warning-text" key={issue.key}>
                      {issue.sourceFeatureId} → REQUIRES {issue.targetFeatureId}
                      {featureById.get(issue.targetFeatureId) ? ` (${featureById.get(issue.targetFeatureId)?.name})` : ''}
                      <small>Catalog 구성 외 기준 Feature 충족 여부 확인 필요</small>
                    </li>
                  ))}
                  {blockingIssues.map((issue) => (
                    <li className="error-text" key={issue.key}>
                      {issue.sourceFeatureId} ↔ {issue.targetFeatureId}
                      {featureById.get(issue.targetFeatureId) ? ` (${featureById.get(issue.targetFeatureId)?.name})` : ''}
                      <small>EXCLUDES 관계로 동시 구성 불가</small>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {draftFeatures.length > 0 && relationIssues.length === 0 && (
              <div className="relation-ok">✓ 선택한 Feature 간 직접적인 REQUIRES/EXCLUDES 이슈가 없습니다.</div>
            )}
          </section>
        </div>

        <footer className="modal-actions">
          <button className="secondary-btn wide-btn" type="button" onClick={onCancel}>취소</button>
          <button className="primary-btn wide-btn" type="button" disabled={!draftFeatures.length || blockingIssues.length > 0} onClick={() => onConfirm(draftFeatures)}>연결 완료</button>
        </footer>
      </section>
    </div>
  )
}

export default FeatureMappingModal
