import { bomItems } from './bomFixtures'
import { registryDatasetRows } from './registryDataset'
import { DEMO_UPG_VC } from './registryFixtures'
import type { RegistrySw, RegistryVc } from '../domain/registry'

// Figma 화면에 표시되지만 데이터셋(v0.81)에 없는 값. 확정되면 이 파일만 교체한다.
export const DEFAULT_APPROVER = '김지민 책임매니저'

const uniqueBy = <T,>(rows: T[], keyOf: (row: T) => string) => {
  const seen = new Set<string>()
  return rows.filter((row) => {
    const key = keyOf(row)
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

// UPG VC의 부품 명칭. 데이터셋에 부품 명칭이 없어 VC 앞 8자리(같은 UPG 묶음)별로 시연용 이름을 붙인다(2026-10-16 전달 이미지:
// F211A115 SURROUND VIEW CAMERA, F211A215 HEAD UP DISPLAY, F211A116 AVN HEAD UNIT). 나머지는 연결된 Feature에 맞춰 정했다.
const UPG_PART_NAMES: Record<string, string> = {
  F111A111: 'REMOTE PARKING CONTROL UNIT',
  F111A112: 'ULTRASONIC PARKING SENSOR',
  F111A114: 'FRONT RADAR',
  F111A212: 'ADAS DRIVING CONTROLLER',
  F111A312: 'FRONT VIEW CAMERA',
  F111A427: 'MULTI FUNCTION CAMERA',
  F211A115: 'SURROUND VIEW CAMERA',
  F211A116: 'AVN HEAD UNIT',
  F211A215: 'HEAD UP DISPLAY',
  F211A217: 'REAR SEAT DISPLAY',
  F331A125: 'DRIVER MONITORING CAMERA',
  F411A226: 'DIGITAL KEY UNIT',
  F411A329: 'TELEMATICS UNIT',
  F511A118: 'ON BOARD CHARGER',
  F511A221: 'E-LSD ACTUATOR',
  F511A222: 'DRIVE MODE CONTROL UNIT',
  F511A323: 'VEHICLE CONTROL UNIT',
  F631A124: 'FULL AUTO AIRCON CONTROLLER',
  F711A119: 'BATTERY MANAGEMENT SYSTEM',
}
export const upgPartName = (upgVc: string) => UPG_PART_NAMES[upgVc.slice(0, 8)] ?? '-'

// Registry 등록의 `VC 불러오기` 후보: 데이터셋의 UPG-VC (BOM_Item과 Feature Registry, 예시에서 뺀 시연 Feature의 UPG-VC 포함)
export const vcCandidates: RegistryVc[] = uniqueBy(
  [...bomItems.map((item) => item.upgVc), ...registryDatasetRows.map((row) => row.upgVc), DEMO_UPG_VC]
    .filter(Boolean)
    .sort()
    .map((upgVc) => ({ upgVc })),
  (row) => row.upgVc,
)

// Registry 등록의 `SW 불러오기` 후보: 데이터셋 BOM_Item의 Function·SW 값. `목적`은 SW_Master 값이다.
export const swCandidates: RegistrySw[] = uniqueBy(
  bomItems.flatMap((item) => item.functions.map((fn) => ({
    functionId: fn.functionId,
    functionName: fn.functionName,
    swId: fn.swId,
    swVersion: fn.swVersion,
    purpose: fn.purpose ?? '',
    controllerPartNo: fn.controllerPartNo,
  }))),
  (row) => row.functionId,
)
