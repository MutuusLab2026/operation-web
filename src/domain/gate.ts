// G3 기준 문장은 데이터셋 원문이 길어 좁은 열에서 두 줄로 깨진다. 화면에는 같은 의미의 짧은 문구를 쓴다.
export const criterionLabel = (gateId: string, criterion: string) =>
  gateId === 'G3' && criterion.startsWith('대상 차량 사양이 적용 가능한 사양 범위에 포함')
    ? '차량 사양이 UPG-VC 적용 범위에 포함'
    : criterion
