import type { BomItem } from '../domain/bom'

type Props = {
  item: BomItem
  allItems: BomItem[]
  onBack: () => void
}

const relationText = (type: string) => type === 'REQUIRES' ? 'REQUIRES' : 'EXCLUDES'

export default function BomDetailPage({ item, allItems, onBack }: Props) {
  const featureNameById = new Map(allItems.map((entry) => [entry.featureId, entry.featureName]))
  return (
    <main className="bom-detail-wrap">
      <div className="bom-breadcrumb"><button type="button" onClick={onBack}>‹</button><span>BOM</span><i>/</i><span>Feature 목록</span><i>/</i><b>Feature 상세</b></div>

      <section className="bom-detail-hero">
        <div>
          <div className="bom-detail-title-line"><h1>{item.featureId} {item.featureName}</h1><span className="bom-detail-lifecycle">{item.lifecycle || '-'}</span></div>
          <p>{item.featureDescription || '-'}</p>
          <div className="bom-detail-tags">{item.tags.map((tag) => <i key={tag}>{tag}</i>)}</div>
        </div>
      </section>

      <div className="bom-detail-two-col">
        <section className="bom-detail-card">
          <h2>기본 정보</h2>
          <dl>
            <dt>Baseline ID</dt><dd>{item.baselineId || '-'}</dd>
            <dt>버전</dt><dd>{item.version || '-'}</dd>
            <dt>등록 날짜</dt><dd>-</dd>
            <dt>owner</dt><dd>{item.owner || '-'}</dd>
          </dl>
        </section>
        <section className="bom-detail-card">
          <h2>적용 정보</h2>
          <dl>
            <dt>국가</dt><dd>{item.country || '-'}</dd>
            <dt>차종</dt><dd>{item.vehicleModel || '-'}</dd>
            <dt>트림</dt><dd>{item.trim || '-'}</dd>
            <dt>ASIL</dt><dd>{item.asil || '-'}</dd>
          </dl>
        </section>
      </div>

      <section className="bom-detail-card bom-sw-card">
        <h2>SW 정보</h2>
        <div className="bom-sw-table">
          <div className="bom-sw-head bom-sw-grid"><span>No.</span><span>Function</span><span>SW ID</span><span>버전</span><span>제어기 P/NO</span></div>
          {item.functions.length ? item.functions.map((fn, index) => (
            <div className="bom-sw-row bom-sw-grid" key={`${fn.functionId}-${index}`}>
              <span>{index + 1}</span>
              <span>{fn.functionId}{fn.functionName ? ` | ${fn.functionName}` : ''}</span>
              <span>{fn.swId || '-'}</span>
              <span>{fn.swVersion || '-'}</span>
              <span>{fn.controllerPartNo || '-'}</span>
            </div>
          )) : <div className="bom-empty small">연결된 SW 정보가 없습니다.</div>}
        </div>
      </section>

      <div className="bom-detail-two-col lower">
        <section className="bom-detail-card">
          <h2>HW</h2>
          <dl>
            <dt>UPG No</dt><dd>{item.upgNo || '-'}</dd>
            <dt>UPG VC</dt><dd>{item.upgVc || '-'}</dd>
          </dl>
        </section>
        <section className="bom-detail-card">
          <h2>Control Point</h2>
          {item.controlPoints.length ? (
            <ol className="bom-number-list">{item.controlPoints.map((point) => <li key={point}>{point}</li>)}</ol>
          ) : <div className="bom-muted">-</div>}
        </section>
      </div>

      <section className="bom-detail-card bom-relation-card">
        <h2>의존 관계</h2>
        {item.relations.length ? (
          <div className="bom-relation-list">
            {item.relations.map((relation, index) => (
              <div key={`${relation.type}-${relation.targetFeatureId}`}><span>No.{index + 1}</span><b>{relationText(relation.type)}</b><i>→</i><strong>{relation.targetFeatureId}</strong><em>{featureNameById.get(relation.targetFeatureId) || ''}</em></div>
            ))}
          </div>
        ) : <div className="bom-muted">의존관계 없음</div>}
      </section>
    </main>
  )
}
