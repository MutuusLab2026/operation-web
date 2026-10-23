// Source: Feature_Catalog_BOM_DATASET_v0.81.xlsx / Topology_Gate Record (scripts/generate_gate_records.py로 생성)
export type GateBasisItem = {
  criterion: string
  value?: string
  values?: string[]
  kind?: 'text' | 'chip' | 'requirement' | 'ref'
  pass?: string
  warning?: string
}

export type GateRecord = {
  id: string
  featureId: string
  version: string
  country: string
  gateId: string
  gateName: string
  inputResult: string
  result: string
  basis: string
  basisItems?: GateBasisItem[]
  evidenceRef: string
  judgeRole: string
  judgedAt: string
  gateLifecycle: string
  featureLifecycle: string
  transitionNote: string
}

export const gateRecordRows: GateRecord[] = [
  {
    "id": "SIM-G1-000001",
    "featureId": "FEAT-00001",
    "version": "2.1.0",
    "country": "KR",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00001 · 2.1.0 (중복 0건) / Owner 지정: Parking기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00001 · 2.1.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "Parking기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000001-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-03-02 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G2-000002",
    "featureId": "FEAT-00001",
    "version": "2.1.0",
    "country": "KR",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-PARK-0101 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-PARK-0101"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000002-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-03-07 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G3-000003",
    "featureId": "FEAT-00001",
    "version": "2.1.0",
    "country": "KR",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: KR · NX4 PE · Premium·UPG-VC F111A111001 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "KR · NX4 PE · Premium",
          "UPG-VC F111A111001"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000003-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-03-12 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G4-000004",
    "featureId": "FEAT-00001",
    "version": "2.1.0",
    "country": "KR",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Parameter·Signal (3종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Parameter",
          "Signal"
        ],
        "kind": "chip",
        "pass": "3종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000004-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-03-17 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G5-000005",
    "featureId": "FEAT-00001",
    "version": "2.1.0",
    "country": "KR",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000005-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000005-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000001·FUNC-000002·FUNC-000003·SW-RSPA-APP 2.1.4·SW-VEHCTRL 5.3.1·SW-RSPA-HMI 1.3.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000005-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000005-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000001",
          "FUNC-000002",
          "FUNC-000003",
          "SW-RSPA-APP 2.1.4",
          "SW-VEHCTRL 5.3.1",
          "SW-RSPA-HMI 1.3.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000005-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-03-22 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G6-000006",
    "featureId": "FEAT-00001",
    "version": "2.1.0",
    "country": "KR",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000006-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000001·FUNC-000002·FUNC-000003 (3/3건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000006-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000001",
          "FUNC-000002",
          "FUNC-000003"
        ],
        "kind": "chip",
        "pass": "3/3건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000006-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-03-27 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G7-000007",
    "featureId": "FEAT-00001",
    "version": "2.1.0",
    "country": "KR",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL B·SAMPLE-EV-000007-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000007-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL B",
          "SAMPLE-EV-000007-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000007-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000007-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-04-01 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G8-000008",
    "featureId": "FEAT-00001",
    "version": "2.1.0",
    "country": "KR",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "대상 적합: KR · NX4 PE · Premium (적합) / 무결성·복구 확인: OTA 패키지·서명·대상·Rollback 준비 증빙 (미충족: OTA 패키지·서명·대상·Rollback 준비 증빙)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "KR · NX4 PE · Premium",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "warning": "OTA 패키지·서명·대상·Rollback 준비 증빙"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000008-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-04-06 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G8 검토 중; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G9-000009",
    "featureId": "FEAT-00001",
    "version": "2.1.0",
    "country": "KR",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "감사 기록 완결성과 운영 대응 준비: 관측·Kill/Restore·운영 승인 증빙 (미충족: 관측·Kill/Restore·운영 승인 증빙)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "warning": "관측·Kill/Restore·운영 승인 증빙"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000009-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-04-11 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G9 검토 중; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G1-000010",
    "featureId": "FEAT-00001",
    "version": "2.2.0",
    "country": "KR",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00001 · 2.2.0 (중복 0건) / Owner 지정: Parking기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00001 · 2.2.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "Parking기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000010-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-03-03 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G2-000011",
    "featureId": "FEAT-00001",
    "version": "2.2.0",
    "country": "KR",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-PARK-0101 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-PARK-0101"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000011-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-03-08 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G3-000012",
    "featureId": "FEAT-00001",
    "version": "2.2.0",
    "country": "KR",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: KR · NX4 PE · Premium·UPG-VC F111A111001 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "KR · NX4 PE · Premium",
          "UPG-VC F111A111001"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000012-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-03-13 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G4-000013",
    "featureId": "FEAT-00001",
    "version": "2.2.0",
    "country": "KR",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Parameter·Signal (3종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Parameter",
          "Signal"
        ],
        "kind": "chip",
        "pass": "3종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000013-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-03-18 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G5-000014",
    "featureId": "FEAT-00001",
    "version": "2.2.0",
    "country": "KR",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000014-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000014-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000004·FUNC-000002·FUNC-000003·SW-RSPA-APP 2.2.0·SW-VEHCTRL 5.3.1·SW-RSPA-HMI 1.3.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000014-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000014-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000004",
          "FUNC-000002",
          "FUNC-000003",
          "SW-RSPA-APP 2.2.0",
          "SW-VEHCTRL 5.3.1",
          "SW-RSPA-HMI 1.3.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000014-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-03-23 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G6-000015",
    "featureId": "FEAT-00001",
    "version": "2.2.0",
    "country": "KR",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000015-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000004·FUNC-000002·FUNC-000003 (3/3건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000015-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000004",
          "FUNC-000002",
          "FUNC-000003"
        ],
        "kind": "chip",
        "pass": "3/3건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000015-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-03-28 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G7-000016",
    "featureId": "FEAT-00001",
    "version": "2.2.0",
    "country": "KR",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL B·SAMPLE-EV-000016-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000016-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL B",
          "SAMPLE-EV-000016-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000016-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000016-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-04-02 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G8-000017",
    "featureId": "FEAT-00001",
    "version": "2.2.0",
    "country": "KR",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "대상 적합: KR · NX4 PE · Premium (적합) / 무결성·복구 확인: OTA 패키지·서명·대상·Rollback 준비 증빙 (미충족: OTA 패키지·서명·대상·Rollback 준비 증빙)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "KR · NX4 PE · Premium",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "warning": "OTA 패키지·서명·대상·Rollback 준비 증빙"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000017-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-04-07 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G8 검토 중; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G9-000018",
    "featureId": "FEAT-00001",
    "version": "2.2.0",
    "country": "KR",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "감사 기록 완결성과 운영 대응 준비: 관측·Kill/Restore·운영 승인 증빙 (미충족: 관측·Kill/Restore·운영 승인 증빙)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "warning": "관측·Kill/Restore·운영 승인 증빙"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000018-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-04-12 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G9 검토 중; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G1-000019",
    "featureId": "FEAT-00002",
    "version": "1.5.0",
    "country": "KR",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00002 · 1.5.0 (중복 0건) / Owner 지정: ADAS기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00002 · 1.5.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "ADAS기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000019-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-03-04 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-000020",
    "featureId": "FEAT-00002",
    "version": "1.5.0",
    "country": "KR",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-SAFE-0204 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-SAFE-0204"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000020-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-03-09 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-000021",
    "featureId": "FEAT-00002",
    "version": "1.5.0",
    "country": "KR",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: KR · NX4 PE · Premium·UPG-VC F111A112001 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "KR · NX4 PE · Premium",
          "UPG-VC F111A112001"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000021-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-03-14 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-000022",
    "featureId": "FEAT-00002",
    "version": "1.5.0",
    "country": "KR",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Signal (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Signal"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000022-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-03-19 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-000023",
    "featureId": "FEAT-00002",
    "version": "1.5.0",
    "country": "KR",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000023-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000023-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000007·FUNC-000008·SW-PCA-APP 1.5.6·SW-USS-SVC 2.2.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000023-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000023-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000007",
          "FUNC-000008",
          "SW-PCA-APP 1.5.6",
          "SW-USS-SVC 2.2.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000023-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-03-24 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-000024",
    "featureId": "FEAT-00002",
    "version": "1.5.0",
    "country": "KR",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000024-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000007·FUNC-000008 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000024-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000007",
          "FUNC-000008"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000024-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-03-29 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-000025",
    "featureId": "FEAT-00002",
    "version": "1.5.0",
    "country": "KR",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL C·SAMPLE-EV-000025-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000025-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL C",
          "SAMPLE-EV-000025-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000025-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000025-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-04-03 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-000026",
    "featureId": "FEAT-00002",
    "version": "1.5.0",
    "country": "KR",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: KR · NX4 PE · Premium (적합) / 무결성·복구 확인: SAMPLE-EV-000026-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "KR · NX4 PE · Premium",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-000026-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000026-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-04-08 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-000027",
    "featureId": "FEAT-00002",
    "version": "1.5.0",
    "country": "KR",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-000027-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-000027-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000027-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-04-13 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-000028",
    "featureId": "FEAT-00002",
    "version": "1.6.0",
    "country": "KR",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00002 · 1.6.0 (중복 0건) / Owner 지정: ADAS기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00002 · 1.6.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "ADAS기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000028-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-03-05 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-000029",
    "featureId": "FEAT-00002",
    "version": "1.6.0",
    "country": "KR",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-SAFE-0204 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-SAFE-0204"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000029-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-03-10 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-000030",
    "featureId": "FEAT-00002",
    "version": "1.6.0",
    "country": "KR",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: KR · NX4 PE · Premium·UPG-VC F111A112001 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "KR · NX4 PE · Premium",
          "UPG-VC F111A112001"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000030-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-03-15 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-000031",
    "featureId": "FEAT-00002",
    "version": "1.6.0",
    "country": "KR",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Signal (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Signal"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000031-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-03-20 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-000032",
    "featureId": "FEAT-00002",
    "version": "1.6.0",
    "country": "KR",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000032-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000032-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000009·FUNC-000008·SW-PCA-APP 1.6.0·SW-USS-SVC 2.2.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000032-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000032-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000009",
          "FUNC-000008",
          "SW-PCA-APP 1.6.0",
          "SW-USS-SVC 2.2.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000032-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-03-25 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-000033",
    "featureId": "FEAT-00002",
    "version": "1.6.0",
    "country": "KR",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000033-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000009·FUNC-000008 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000033-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000009",
          "FUNC-000008"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000033-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-03-30 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-000034",
    "featureId": "FEAT-00002",
    "version": "1.6.0",
    "country": "KR",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL C·SAMPLE-EV-000034-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000034-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL C",
          "SAMPLE-EV-000034-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000034-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000034-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-04-04 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-000035",
    "featureId": "FEAT-00002",
    "version": "1.6.0",
    "country": "KR",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: KR · NX4 PE · Premium (적합) / 무결성·복구 확인: SAMPLE-EV-000035-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "KR · NX4 PE · Premium",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-000035-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000035-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-04-09 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-000036",
    "featureId": "FEAT-00002",
    "version": "1.6.0",
    "country": "KR",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-000036-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-000036-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000036-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-04-14 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-000037",
    "featureId": "FEAT-00003",
    "version": "3.2.0",
    "country": "KR",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00003 · 3.2.0 (중복 0건) / Owner 지정: UX기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00003 · 3.2.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "UX기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000037-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-03-06 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G2-000038",
    "featureId": "FEAT-00003",
    "version": "3.2.0",
    "country": "KR",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-VIS-0311 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-VIS-0311"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000038-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-03-11 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G3-000039",
    "featureId": "FEAT-00003",
    "version": "3.2.0",
    "country": "KR",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: KR · NX4 PE · Inspiration·UPG-VC F211A115001 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "KR · NX4 PE · Inspiration",
          "UPG-VC F211A115001"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000039-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-03-16 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G4-000040",
    "featureId": "FEAT-00003",
    "version": "3.2.0",
    "country": "KR",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Signal (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Signal"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000040-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-03-21 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G5-000041",
    "featureId": "FEAT-00003",
    "version": "3.2.0",
    "country": "KR",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000041-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000041-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000011·FUNC-000012·SW-SVM-APP 3.2.1·SW-CAMERA-FW 8.1.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000041-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000041-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000011",
          "FUNC-000012",
          "SW-SVM-APP 3.2.1",
          "SW-CAMERA-FW 8.1.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000041-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-03-26 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G6-000042",
    "featureId": "FEAT-00003",
    "version": "3.2.0",
    "country": "KR",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000042-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000011·FUNC-000012 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000042-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000011",
          "FUNC-000012"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000042-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-03-31 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G7-000043",
    "featureId": "FEAT-00003",
    "version": "3.2.0",
    "country": "KR",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL QM·SAMPLE-EV-000043-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000043-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL QM",
          "SAMPLE-EV-000043-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000043-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000043-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-04-05 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G1-000044",
    "featureId": "FEAT-00003",
    "version": "3.3.0",
    "country": "KR",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00003 · 3.3.0 (중복 0건) / Owner 지정: UX기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00003 · 3.3.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "UX기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000044-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-03-07 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G2-000045",
    "featureId": "FEAT-00003",
    "version": "3.3.0",
    "country": "KR",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-VIS-0311 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-VIS-0311"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000045-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-03-12 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G3-000046",
    "featureId": "FEAT-00003",
    "version": "3.3.0",
    "country": "KR",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: KR · NX4 PE · Inspiration·UPG-VC F211A115001 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "KR · NX4 PE · Inspiration",
          "UPG-VC F211A115001"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000046-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-03-17 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G4-000047",
    "featureId": "FEAT-00003",
    "version": "3.3.0",
    "country": "KR",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Signal (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Signal"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000047-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-03-22 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G5-000048",
    "featureId": "FEAT-00003",
    "version": "3.3.0",
    "country": "KR",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000048-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000048-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000013·FUNC-000012·SW-SVM-APP 3.3.0·SW-CAMERA-FW 8.1.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000048-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000048-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000013",
          "FUNC-000012",
          "SW-SVM-APP 3.3.0",
          "SW-CAMERA-FW 8.1.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000048-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-03-27 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G6-000049",
    "featureId": "FEAT-00003",
    "version": "3.3.0",
    "country": "KR",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000049-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000013·FUNC-000012 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000049-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000013",
          "FUNC-000012"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000049-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-04-01 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G7-000050",
    "featureId": "FEAT-00003",
    "version": "3.3.0",
    "country": "KR",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL QM·SAMPLE-EV-000050-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000050-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL QM",
          "SAMPLE-EV-000050-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000050-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000050-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-04-06 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G1-000051",
    "featureId": "FEAT-00004",
    "version": "4.0.1",
    "country": "KR",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00004 · 4.0.1 (중복 0건) / Owner 지정: ADAS기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00004 · 4.0.1",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "ADAS기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000051-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-03-08 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-000052",
    "featureId": "FEAT-00004",
    "version": "4.0.1",
    "country": "KR",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-ADAS-0402 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-ADAS-0402"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000052-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-03-13 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-000053",
    "featureId": "FEAT-00004",
    "version": "4.0.1",
    "country": "KR",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: KR · GN7 · Calligraphy·UPG-VC F111A212001 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "KR · GN7 · Calligraphy",
          "UPG-VC F111A212001"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000053-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-03-18 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-000054",
    "featureId": "FEAT-00004",
    "version": "4.0.1",
    "country": "KR",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Parameter (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Parameter"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000054-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-03-23 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-000055",
    "featureId": "FEAT-00004",
    "version": "4.0.1",
    "country": "KR",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000055-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000055-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000015·FUNC-000016·SW-HDA2-APP 4.0.5·SW-ADAS-FW 11.0.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000055-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000055-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000015",
          "FUNC-000016",
          "SW-HDA2-APP 4.0.5",
          "SW-ADAS-FW 11.0.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000055-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-03-28 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-000056",
    "featureId": "FEAT-00004",
    "version": "4.0.1",
    "country": "KR",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000056-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000015·FUNC-000016 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000056-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000015",
          "FUNC-000016"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000056-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-04-02 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-000057",
    "featureId": "FEAT-00004",
    "version": "4.0.1",
    "country": "KR",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL C·SAMPLE-EV-000057-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000057-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL C",
          "SAMPLE-EV-000057-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000057-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000057-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-04-07 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-000058",
    "featureId": "FEAT-00004",
    "version": "4.0.1",
    "country": "KR",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: KR · GN7 · Calligraphy (적합) / 무결성·복구 확인: SAMPLE-EV-000058-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "KR · GN7 · Calligraphy",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-000058-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000058-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-04-12 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-000059",
    "featureId": "FEAT-00004",
    "version": "4.0.1",
    "country": "KR",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-000059-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-000059-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000059-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-04-17 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-000060",
    "featureId": "FEAT-00004",
    "version": "4.1.0",
    "country": "KR",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00004 · 4.1.0 (중복 0건) / Owner 지정: ADAS기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00004 · 4.1.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "ADAS기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000060-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-03-09 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-000061",
    "featureId": "FEAT-00004",
    "version": "4.1.0",
    "country": "KR",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-ADAS-0402 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-ADAS-0402"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000061-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-03-14 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-000062",
    "featureId": "FEAT-00004",
    "version": "4.1.0",
    "country": "KR",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: KR · GN7 · Calligraphy·UPG-VC F111A212001 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "KR · GN7 · Calligraphy",
          "UPG-VC F111A212001"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000062-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-03-19 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-000063",
    "featureId": "FEAT-00004",
    "version": "4.1.0",
    "country": "KR",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Parameter (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Parameter"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000063-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-03-24 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-000064",
    "featureId": "FEAT-00004",
    "version": "4.1.0",
    "country": "KR",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000064-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000064-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000017·FUNC-000016·SW-HDA2-APP 4.1.0·SW-ADAS-FW 11.0.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000064-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000064-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000017",
          "FUNC-000016",
          "SW-HDA2-APP 4.1.0",
          "SW-ADAS-FW 11.0.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000064-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-03-29 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-000065",
    "featureId": "FEAT-00004",
    "version": "4.1.0",
    "country": "KR",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000065-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000017·FUNC-000016 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000065-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000017",
          "FUNC-000016"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000065-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-04-03 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-000066",
    "featureId": "FEAT-00004",
    "version": "4.1.0",
    "country": "KR",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL C·SAMPLE-EV-000066-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000066-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL C",
          "SAMPLE-EV-000066-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000066-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000066-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-04-08 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-000067",
    "featureId": "FEAT-00004",
    "version": "4.1.0",
    "country": "KR",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: KR · GN7 · Calligraphy (적합) / 무결성·복구 확인: SAMPLE-EV-000067-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "KR · GN7 · Calligraphy",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-000067-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000067-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-04-13 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-000068",
    "featureId": "FEAT-00004",
    "version": "4.1.0",
    "country": "KR",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-000068-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-000068-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000068-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-04-18 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-000069",
    "featureId": "FEAT-00005",
    "version": "5.4.2",
    "country": "KR",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00005 · 5.4.2 (중복 0건) / Owner 지정: ADAS기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00005 · 5.4.2",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "ADAS기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000069-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-03-10 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-000070",
    "featureId": "FEAT-00005",
    "version": "5.4.2",
    "country": "KR",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-ADAS-0501 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-ADAS-0501"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000070-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-03-15 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-000071",
    "featureId": "FEAT-00005",
    "version": "5.4.2",
    "country": "KR",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: KR · GN7 · Premium·UPG-VC F111A212002 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "KR · GN7 · Premium",
          "UPG-VC F111A212002"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000071-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-03-20 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-000072",
    "featureId": "FEAT-00005",
    "version": "5.4.2",
    "country": "KR",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Signal (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Signal"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000072-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-03-25 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-000073",
    "featureId": "FEAT-00005",
    "version": "5.4.2",
    "country": "KR",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000073-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000073-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000019·FUNC-000020·SW-SCC-APP 5.4.4·SW-RADAR-SVC 4.2.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000073-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000073-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000019",
          "FUNC-000020",
          "SW-SCC-APP 5.4.4",
          "SW-RADAR-SVC 4.2.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000073-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-03-30 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-000074",
    "featureId": "FEAT-00005",
    "version": "5.4.2",
    "country": "KR",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000074-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000019·FUNC-000020 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000074-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000019",
          "FUNC-000020"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000074-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-04-04 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-000075",
    "featureId": "FEAT-00005",
    "version": "5.4.2",
    "country": "KR",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL C·SAMPLE-EV-000075-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000075-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL C",
          "SAMPLE-EV-000075-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000075-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000075-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-04-09 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-000076",
    "featureId": "FEAT-00005",
    "version": "5.4.2",
    "country": "KR",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: KR · GN7 · Premium (적합) / 무결성·복구 확인: SAMPLE-EV-000076-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "KR · GN7 · Premium",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-000076-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000076-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-04-14 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-000077",
    "featureId": "FEAT-00005",
    "version": "5.4.2",
    "country": "KR",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-000077-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-000077-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000077-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-04-19 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-000078",
    "featureId": "FEAT-00005",
    "version": "5.5.0",
    "country": "KR",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00005 · 5.5.0 (중복 0건) / Owner 지정: ADAS기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00005 · 5.5.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "ADAS기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000078-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-03-11 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-000079",
    "featureId": "FEAT-00005",
    "version": "5.5.0",
    "country": "KR",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-ADAS-0501 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-ADAS-0501"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000079-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-03-16 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-000080",
    "featureId": "FEAT-00005",
    "version": "5.5.0",
    "country": "KR",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: KR · GN7 · Premium·UPG-VC F111A212002 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "KR · GN7 · Premium",
          "UPG-VC F111A212002"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000080-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-03-21 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-000081",
    "featureId": "FEAT-00005",
    "version": "5.5.0",
    "country": "KR",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Signal (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Signal"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000081-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-03-26 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-000082",
    "featureId": "FEAT-00005",
    "version": "5.5.0",
    "country": "KR",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000082-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000082-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000021·FUNC-000020·SW-SCC-APP 5.5.0·SW-RADAR-SVC 4.2.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000082-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000082-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000021",
          "FUNC-000020",
          "SW-SCC-APP 5.5.0",
          "SW-RADAR-SVC 4.2.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000082-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-03-31 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-000083",
    "featureId": "FEAT-00005",
    "version": "5.5.0",
    "country": "KR",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000083-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000021·FUNC-000020 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000083-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000021",
          "FUNC-000020"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000083-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-04-05 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-000084",
    "featureId": "FEAT-00005",
    "version": "5.5.0",
    "country": "KR",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL C·SAMPLE-EV-000084-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000084-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL C",
          "SAMPLE-EV-000084-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000084-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000084-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-04-10 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-000085",
    "featureId": "FEAT-00005",
    "version": "5.5.0",
    "country": "KR",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: KR · GN7 · Premium (적합) / 무결성·복구 확인: SAMPLE-EV-000085-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "KR · GN7 · Premium",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-000085-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000085-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-04-15 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-000086",
    "featureId": "FEAT-00005",
    "version": "5.5.0",
    "country": "KR",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-000086-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-000086-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000086-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-04-20 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-000112",
    "featureId": "FEAT-00008",
    "version": "3.0.0",
    "country": "KR",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00008 · 3.0.0 (중복 0건) / Owner 지정: EV기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00008 · 3.0.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "EV기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000112-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-03-15 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "APPROVED",
    "transitionNote": "현재 APPROVED. G1~G3 PASS 완료; 구현 진행과 G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G2-000113",
    "featureId": "FEAT-00008",
    "version": "3.0.0",
    "country": "KR",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-EV-1001 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-EV-1001"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000113-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-03-20 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "APPROVED",
    "transitionNote": "현재 APPROVED. G1~G3 PASS 완료; 구현 진행과 G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G3-000114",
    "featureId": "FEAT-00008",
    "version": "3.0.0",
    "country": "KR",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: KR · NE PE · Prestige·UPG-VC F511A118001 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "KR · NE PE · Prestige",
          "UPG-VC F511A118001"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000114-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-03-25 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "APPROVED",
    "transitionNote": "현재 APPROVED. G1~G3 PASS 완료; 구현 진행과 G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G1-000124",
    "featureId": "FEAT-00010",
    "version": "2.0.0",
    "country": "EU",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00010 · 2.0.0 (중복 0건) / Owner 지정: Cabin안전기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00010 · 2.0.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "Cabin안전기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000124-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-03-17 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G2-000125",
    "featureId": "FEAT-00010",
    "version": "2.0.0",
    "country": "EU",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-DMS-1201 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-DMS-1201"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000125-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-03-22 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G3-000126",
    "featureId": "FEAT-00010",
    "version": "2.0.0",
    "country": "EU",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: EU · MX5 · Premium·UPG-VC F331A125001 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "EU · MX5 · Premium",
          "UPG-VC F331A125001"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000126-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-03-27 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G4-000127",
    "featureId": "FEAT-00010",
    "version": "2.0.0",
    "country": "EU",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Parameter (미충족: Control Point 계약·구현 연결 승인)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Parameter"
        ],
        "kind": "chip",
        "warning": "Control Point 계약·구현 연결 승인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000127-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-04-01 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G4 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G5-000128",
    "featureId": "FEAT-00010",
    "version": "2.0.0",
    "country": "EU",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "시험 증거 최소 1건: 시험 계획·실행 결과·결함 종결 증빙 (미충족: 시험 계획·실행 결과·결함 종결 증빙) / 필수 Test Case 누락 없음: 시험 계획·실행 결과·결함 종결 증빙 (미충족: 시험 계획·실행 결과·결함 종결 증빙) / HW/SW 형상 일치: FUNC-000033·FUNC-000034·SW-DMS-APP 2.0.0·SW-DMS-SVC 2.1.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "warning": "시험 계획·실행 결과·결함 종결 증빙"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "warning": "시험 계획·실행 결과·결함 종결 증빙"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000033",
          "FUNC-000034",
          "SW-DMS-APP 2.0.0",
          "SW-DMS-SVC 2.1.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000128-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-04-06 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G5 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G6-000129",
    "featureId": "FEAT-00010",
    "version": "2.0.0",
    "country": "EU",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "SBOM 제출: 협력사 산출물·인터페이스 수용 증빙 또는 N/A 승인 (미충족: 협력사 산출물·인터페이스 수용 증빙 또는 N/A 승인) / Function ID 매핑 100%: FUNC-000033·FUNC-000034 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "warning": "협력사 산출물·인터페이스 수용 증빙 또는 N/A 승인"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000033",
          "FUNC-000034"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000129-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-04-11 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G6 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G7-000130",
    "featureId": "FEAT-00010",
    "version": "2.0.0",
    "country": "EU",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "등급별 필수 검증 완료: 기능안전·보안 분석 및 승인 근거 (미충족: 기능안전·보안 분석 및 승인 근거) / 안전·보안 검토 근거: 기능안전·보안 분석 및 승인 근거 (미충족: 기능안전·보안 분석 및 승인 근거)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "warning": "기능안전·보안 분석 및 승인 근거"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "warning": "기능안전·보안 분석 및 승인 근거"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000130-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-04-16 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G7 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G1-000131",
    "featureId": "FEAT-00011",
    "version": "1.3.0",
    "country": "US",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00011 · 1.3.0 (중복 0건) / Owner 지정: Digital Key기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00011 · 1.3.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "Digital Key기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000131-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-03-18 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G2-000132",
    "featureId": "FEAT-00011",
    "version": "1.3.0",
    "country": "US",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-KEY-1301 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-KEY-1301"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000132-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-03-23 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G3-000133",
    "featureId": "FEAT-00011",
    "version": "1.3.0",
    "country": "US",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: US · CT2 · Limited·UPG-VC F411A226001 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "US · CT2 · Limited",
          "UPG-VC F411A226001"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000133-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-03-28 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G1-000134",
    "featureId": "FEAT-00012",
    "version": "1.1.0",
    "country": "CA",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00012 · 1.1.0 (중복 0건) / Owner 지정: Driving성능팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00012 · 1.1.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "Driving성능팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000134-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-03-19 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "APPROVED",
    "transitionNote": "현재 APPROVED. G1~G3 PASS 완료; 구현 진행과 G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G2-000135",
    "featureId": "FEAT-00012",
    "version": "1.1.0",
    "country": "CA",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-CHS-1401 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-CHS-1401"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000135-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-03-24 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "APPROVED",
    "transitionNote": "현재 APPROVED. G1~G3 PASS 완료; 구현 진행과 G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G3-000136",
    "featureId": "FEAT-00012",
    "version": "1.1.0",
    "country": "CA",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: CA · EV5 · AWD GT·UPG-VC F511A221001 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "CA · EV5 · AWD GT",
          "UPG-VC F511A221001"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000136-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-03-29 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "APPROVED",
    "transitionNote": "현재 APPROVED. G1~G3 PASS 완료; 구현 진행과 G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G1-000137",
    "featureId": "FEAT-00014",
    "version": "1.0.0",
    "country": "JP",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00014 · 1.0.0 (중복 0건) / Owner 지정: UX기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00014 · 1.0.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "UX기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000137-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-03-20 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G2-000138",
    "featureId": "FEAT-00014",
    "version": "1.0.0",
    "country": "JP",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-HMI-1601 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-HMI-1601"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000138-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-03-25 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G3-000139",
    "featureId": "FEAT-00014",
    "version": "1.0.0",
    "country": "JP",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: JP · GN8 · Executive·UPG-VC F211A215001 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "JP · GN8 · Executive",
          "UPG-VC F211A215001"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000139-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-03-30 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G1-000140",
    "featureId": "FEAT-00015",
    "version": "1.2.0",
    "country": "EU",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00015 · 1.2.0 (중복 0건) / Owner 지정: Regulation기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00015 · 1.2.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "Regulation기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000140-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-03-21 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G2-000141",
    "featureId": "FEAT-00015",
    "version": "1.2.0",
    "country": "EU",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-ISA-1701 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-ISA-1701"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000141-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-03-26 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G3-000142",
    "featureId": "FEAT-00015",
    "version": "1.2.0",
    "country": "EU",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: EU · MX5 · Premium·UPG-VC F111A427001 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "EU · MX5 · Premium",
          "UPG-VC F111A427001"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000142-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-03-31 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G4-000143",
    "featureId": "FEAT-00015",
    "version": "1.2.0",
    "country": "EU",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Parameter (미충족: Control Point 계약·구현 연결 승인)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Parameter"
        ],
        "kind": "chip",
        "warning": "Control Point 계약·구현 연결 승인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000143-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-04-05 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G4 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G5-000144",
    "featureId": "FEAT-00015",
    "version": "1.2.0",
    "country": "EU",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "시험 증거 최소 1건: 시험 계획·실행 결과·결함 종결 증빙 (미충족: 시험 계획·실행 결과·결함 종결 증빙) / 필수 Test Case 누락 없음: 시험 계획·실행 결과·결함 종결 증빙 (미충족: 시험 계획·실행 결과·결함 종결 증빙) / HW/SW 형상 일치: FUNC-000043·FUNC-000044·SW-ISA-APP 1.2.0·SW-ISA-SVC 1.1.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "warning": "시험 계획·실행 결과·결함 종결 증빙"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "warning": "시험 계획·실행 결과·결함 종결 증빙"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000043",
          "FUNC-000044",
          "SW-ISA-APP 1.2.0",
          "SW-ISA-SVC 1.1.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000144-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-04-10 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G5 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G6-000145",
    "featureId": "FEAT-00015",
    "version": "1.2.0",
    "country": "EU",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "SBOM 제출: 협력사 산출물·인터페이스 수용 증빙 또는 N/A 승인 (미충족: 협력사 산출물·인터페이스 수용 증빙 또는 N/A 승인) / Function ID 매핑 100%: FUNC-000043·FUNC-000044 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "warning": "협력사 산출물·인터페이스 수용 증빙 또는 N/A 승인"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000043",
          "FUNC-000044"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000145-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-04-15 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G6 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G7-000146",
    "featureId": "FEAT-00015",
    "version": "1.2.0",
    "country": "EU",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "등급별 필수 검증 완료: 기능안전·보안 분석 및 승인 근거 (미충족: 기능안전·보안 분석 및 승인 근거) / 안전·보안 검토 근거: 기능안전·보안 분석 및 승인 근거 (미충족: 기능안전·보안 분석 및 승인 근거)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "warning": "기능안전·보안 분석 및 승인 근거"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "warning": "기능안전·보안 분석 및 승인 근거"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000146-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-04-20 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G7 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G1-000156",
    "featureId": "FEAT-00017",
    "version": "2.5.0",
    "country": "US",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00017 · 2.5.0 (중복 0건) / Owner 지정: Infotainment상품팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00017 · 2.5.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "Infotainment상품팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000156-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-03-23 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G2-000157",
    "featureId": "FEAT-00017",
    "version": "2.5.0",
    "country": "US",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-RSE-1901 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-RSE-1901"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000157-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-03-28 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G3-000158",
    "featureId": "FEAT-00017",
    "version": "2.5.0",
    "country": "US",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: US · LX2 · Limited·UPG-VC F211A217001 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "US · LX2 · Limited",
          "UPG-VC F211A217001"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000158-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-04-02 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G4-000159",
    "featureId": "FEAT-00017",
    "version": "2.5.0",
    "country": "US",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Flag (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Flag"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000159-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-04-07 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G5-000160",
    "featureId": "FEAT-00017",
    "version": "2.5.0",
    "country": "US",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000160-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000160-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000047·FUNC-000048·SW-RSE-APP 2.5.0·SW-RSE-SVC 2.1.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000160-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000160-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000047",
          "FUNC-000048",
          "SW-RSE-APP 2.5.0",
          "SW-RSE-SVC 2.1.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000160-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-04-12 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G6-000161",
    "featureId": "FEAT-00017",
    "version": "2.5.0",
    "country": "US",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000161-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000047·FUNC-000048 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000161-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000047",
          "FUNC-000048"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000161-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-04-17 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G7-000162",
    "featureId": "FEAT-00017",
    "version": "2.5.0",
    "country": "US",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL QM·SAMPLE-EV-000162-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000162-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL QM",
          "SAMPLE-EV-000162-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000162-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000162-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-04-22 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G8-000163",
    "featureId": "FEAT-00017",
    "version": "2.5.0",
    "country": "US",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: US · LX2 · Limited (적합) / 무결성·복구 확인: SAMPLE-EV-000163-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "US · LX2 · Limited",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-000163-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000163-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-04-27 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G9-000164",
    "featureId": "FEAT-00017",
    "version": "2.5.0",
    "country": "US",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-000164-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-000164-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000164-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-05-02 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G1-000165",
    "featureId": "FEAT-00018",
    "version": "1.8.4",
    "country": "US",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00018 · 1.8.4 (중복 0건) / Owner 지정: Legacy Service팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00018 · 1.8.4",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "Legacy Service팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000165-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-03-24 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RETIRED",
    "transitionNote": "현재 RETIRED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G2-000166",
    "featureId": "FEAT-00018",
    "version": "1.8.4",
    "country": "US",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-RST-2001 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-RST-2001"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000166-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-03-29 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RETIRED",
    "transitionNote": "현재 RETIRED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G3-000167",
    "featureId": "FEAT-00018",
    "version": "1.8.4",
    "country": "US",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: US · DM · Premium·UPG-VC F411A329001 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "US · DM · Premium",
          "UPG-VC F411A329001"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000167-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-04-03 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RETIRED",
    "transitionNote": "현재 RETIRED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G4-000168",
    "featureId": "FEAT-00018",
    "version": "1.8.4",
    "country": "US",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·DTC (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "DTC"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000168-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-04-08 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RETIRED",
    "transitionNote": "현재 RETIRED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G5-000169",
    "featureId": "FEAT-00018",
    "version": "1.8.4",
    "country": "US",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000169-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000169-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000049·FUNC-000050·SW-RSTART-APP 1.8.4·SW-RSTART-SVC 1.1.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000169-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000169-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000049",
          "FUNC-000050",
          "SW-RSTART-APP 1.8.4",
          "SW-RSTART-SVC 1.1.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000169-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-04-13 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RETIRED",
    "transitionNote": "현재 RETIRED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G6-000170",
    "featureId": "FEAT-00018",
    "version": "1.8.4",
    "country": "US",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000170-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000049·FUNC-000050 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000170-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000049",
          "FUNC-000050"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000170-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-04-18 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RETIRED",
    "transitionNote": "현재 RETIRED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G7-000171",
    "featureId": "FEAT-00018",
    "version": "1.8.4",
    "country": "US",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL QM·SAMPLE-EV-000171-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000171-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL QM",
          "SAMPLE-EV-000171-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000171-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000171-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-04-23 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RETIRED",
    "transitionNote": "현재 RETIRED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G8-000172",
    "featureId": "FEAT-00018",
    "version": "1.8.4",
    "country": "US",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: US · DM · Premium (적합) / 무결성·복구 확인: SAMPLE-EV-000172-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "US · DM · Premium",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-000172-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000172-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-04-28 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RETIRED",
    "transitionNote": "현재 RETIRED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G9-000173",
    "featureId": "FEAT-00018",
    "version": "1.8.4",
    "country": "US",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-000173-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-000173-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000173-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-05-03 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RETIRED",
    "transitionNote": "현재 RETIRED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G1-000186",
    "featureId": "FEAT-00022",
    "version": "1.0.0",
    "country": "KR",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00022 · 1.0.0 (중복 0건) / Owner 지정: ADAS상품기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00022 · 1.0.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "ADAS상품기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000186-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-03-27 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-000187",
    "featureId": "FEAT-00022",
    "version": "1.0.0",
    "country": "KR",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-CARE-2301 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-CARE-2301"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000187-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-04-01 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-000188",
    "featureId": "FEAT-00022",
    "version": "1.0.0",
    "country": "KR",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: KR · NX4 PE · Premium·UPG-VC F111A114001 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "KR · NX4 PE · Premium",
          "UPG-VC F111A114001"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000188-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-04-06 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-000189",
    "featureId": "FEAT-00022",
    "version": "1.0.0",
    "country": "KR",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Signal·Parameter (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Signal",
          "Parameter"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000189-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-04-11 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-000190",
    "featureId": "FEAT-00022",
    "version": "1.0.0",
    "country": "KR",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000190-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000190-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000056·FUNC-000057·SW-CARE-SDIST-APP 1.2.1·SW-CARE-SCC-ADP 2.3.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000190-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000190-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000056",
          "FUNC-000057",
          "SW-CARE-SDIST-APP 1.2.1",
          "SW-CARE-SCC-ADP 2.3.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000190-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-04-16 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-000191",
    "featureId": "FEAT-00022",
    "version": "1.0.0",
    "country": "KR",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000191-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000056·FUNC-000057 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000191-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000056",
          "FUNC-000057"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000191-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-04-21 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-000192",
    "featureId": "FEAT-00022",
    "version": "1.0.0",
    "country": "KR",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL B·SAMPLE-EV-000192-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000192-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL B",
          "SAMPLE-EV-000192-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000192-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000192-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-04-26 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-000193",
    "featureId": "FEAT-00022",
    "version": "1.0.0",
    "country": "KR",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: KR · NX4 PE · Premium (적합) / 무결성·복구 확인: SAMPLE-EV-000193-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "KR · NX4 PE · Premium",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-000193-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000193-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-05-01 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-000194",
    "featureId": "FEAT-00022",
    "version": "1.0.0",
    "country": "KR",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-000194-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-000194-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000194-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-05-06 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-000195",
    "featureId": "FEAT-00023",
    "version": "1.0.0",
    "country": "KR",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00023 · 1.0.0 (중복 0건) / Owner 지정: 차량제어상품기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00023 · 1.0.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "차량제어상품기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000195-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-03-28 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-000196",
    "featureId": "FEAT-00023",
    "version": "1.0.0",
    "country": "KR",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-CARE-2401 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-CARE-2401"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000196-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-04-02 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-000197",
    "featureId": "FEAT-00023",
    "version": "1.0.0",
    "country": "KR",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: KR · NX4 PE · Premium·UPG-VC F511A323001 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "KR · NX4 PE · Premium",
          "UPG-VC F511A323001"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000197-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-04-07 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-000198",
    "featureId": "FEAT-00023",
    "version": "1.0.0",
    "country": "KR",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Parameter (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Parameter"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000198-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-04-12 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-000199",
    "featureId": "FEAT-00023",
    "version": "1.0.0",
    "country": "KR",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000199-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000199-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000058·FUNC-000059·SW-CARE-AAS-APP 1.4.2·SW-CARE-TORQUE-SVC 2.1.3 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000199-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000199-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000058",
          "FUNC-000059",
          "SW-CARE-AAS-APP 1.4.2",
          "SW-CARE-TORQUE-SVC 2.1.3"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000199-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-04-17 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-000200",
    "featureId": "FEAT-00023",
    "version": "1.0.0",
    "country": "KR",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000200-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000058·FUNC-000059 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000200-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000058",
          "FUNC-000059"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000200-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-04-22 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-000201",
    "featureId": "FEAT-00023",
    "version": "1.0.0",
    "country": "KR",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL B·SAMPLE-EV-000201-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000201-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL B",
          "SAMPLE-EV-000201-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000201-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000201-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-04-27 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-000202",
    "featureId": "FEAT-00023",
    "version": "1.0.0",
    "country": "KR",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: KR · NX4 PE · Premium (적합) / 무결성·복구 확인: SAMPLE-EV-000202-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "KR · NX4 PE · Premium",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-000202-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000202-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-05-02 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-000203",
    "featureId": "FEAT-00023",
    "version": "1.0.0",
    "country": "KR",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-000203-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-000203-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000203-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-05-07 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-000204",
    "featureId": "FEAT-00024",
    "version": "1.0.0",
    "country": "KR",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00024 · 1.0.0 (중복 0건) / Owner 지정: IVI상품기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00024 · 1.0.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "IVI상품기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000204-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-03-29 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-000205",
    "featureId": "FEAT-00024",
    "version": "1.0.0",
    "country": "KR",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-CARE-2501 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-CARE-2501"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000205-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-04-03 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-000206",
    "featureId": "FEAT-00024",
    "version": "1.0.0",
    "country": "KR",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: KR · NX4 PE · Premium·UPG-VC F211A116001 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "KR · NX4 PE · Premium",
          "UPG-VC F211A116001"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000206-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-04-08 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-000207",
    "featureId": "FEAT-00024",
    "version": "1.0.0",
    "country": "KR",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Signal (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Signal"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000207-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-04-13 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-000208",
    "featureId": "FEAT-00024",
    "version": "1.0.0",
    "country": "KR",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000208-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000208-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000060·FUNC-000061·SW-CARE-HNAV-APP 3.2.0·SW-CARE-MAP-SVC 5.8.1 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000208-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000208-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000060",
          "FUNC-000061",
          "SW-CARE-HNAV-APP 3.2.0",
          "SW-CARE-MAP-SVC 5.8.1"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000208-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-04-18 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-000209",
    "featureId": "FEAT-00024",
    "version": "1.0.0",
    "country": "KR",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000209-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000060·FUNC-000061 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000209-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000060",
          "FUNC-000061"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000209-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-04-23 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-000210",
    "featureId": "FEAT-00024",
    "version": "1.0.0",
    "country": "KR",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL QM·SAMPLE-EV-000210-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000210-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL QM",
          "SAMPLE-EV-000210-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000210-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000210-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-04-28 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-000211",
    "featureId": "FEAT-00024",
    "version": "1.0.0",
    "country": "KR",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: KR · NX4 PE · Premium (적합) / 무결성·복구 확인: SAMPLE-EV-000211-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "KR · NX4 PE · Premium",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-000211-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000211-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-05-03 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-000212",
    "featureId": "FEAT-00024",
    "version": "1.0.0",
    "country": "KR",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-000212-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-000212-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000212-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-05-08 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-000213",
    "featureId": "FEAT-00025",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00025 · 1.0.0 (중복 0건) / Owner 지정: ADAS상품기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00025 · 1.0.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "ADAS상품기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000213-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-03-30 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-000214",
    "featureId": "FEAT-00025",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-CARE-2301 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-CARE-2301"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000214-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-04-04 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-000215",
    "featureId": "FEAT-00025",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: EU · NX4 PE · Ultimate·UPG-VC F111A114002 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "EU · NX4 PE · Ultimate",
          "UPG-VC F111A114002"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000215-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-04-09 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-000216",
    "featureId": "FEAT-00025",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Signal·Parameter (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Signal",
          "Parameter"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000216-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-04-14 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-000217",
    "featureId": "FEAT-00025",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000217-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000217-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000062·FUNC-000063·SW-CARE-SDIST-APP 1.2.1·SW-CARE-SCC-ADP 2.3.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000217-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000217-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000062",
          "FUNC-000063",
          "SW-CARE-SDIST-APP 1.2.1",
          "SW-CARE-SCC-ADP 2.3.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000217-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-04-19 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-000218",
    "featureId": "FEAT-00025",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000218-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000062·FUNC-000063 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000218-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000062",
          "FUNC-000063"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000218-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-04-24 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-000219",
    "featureId": "FEAT-00025",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL B·SAMPLE-EV-000219-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000219-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL B",
          "SAMPLE-EV-000219-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000219-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000219-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-04-29 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-000220",
    "featureId": "FEAT-00025",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: EU · NX4 PE · Ultimate (적합) / 무결성·복구 확인: SAMPLE-EV-000220-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "EU · NX4 PE · Ultimate",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-000220-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000220-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-05-04 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-000221",
    "featureId": "FEAT-00025",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-000221-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-000221-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000221-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-05-09 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-000222",
    "featureId": "FEAT-00026",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00026 · 1.0.0 (중복 0건) / Owner 지정: 차량제어상품기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00026 · 1.0.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "차량제어상품기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000222-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-03-31 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-000223",
    "featureId": "FEAT-00026",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-CARE-2401 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-CARE-2401"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000223-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-04-05 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-000224",
    "featureId": "FEAT-00026",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: EU · NX4 PE · Ultimate·UPG-VC F511A323002 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "EU · NX4 PE · Ultimate",
          "UPG-VC F511A323002"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000224-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-04-10 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-000225",
    "featureId": "FEAT-00026",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Parameter (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Parameter"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000225-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-04-15 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-000226",
    "featureId": "FEAT-00026",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000226-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000226-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000064·FUNC-000065·SW-CARE-AAS-APP 1.4.2·SW-CARE-TORQUE-SVC 2.1.3 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000226-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000226-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000064",
          "FUNC-000065",
          "SW-CARE-AAS-APP 1.4.2",
          "SW-CARE-TORQUE-SVC 2.1.3"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000226-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-04-20 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-000227",
    "featureId": "FEAT-00026",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000227-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000064·FUNC-000065 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000227-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000064",
          "FUNC-000065"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000227-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-04-25 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-000228",
    "featureId": "FEAT-00026",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL B·SAMPLE-EV-000228-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000228-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL B",
          "SAMPLE-EV-000228-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000228-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000228-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-04-30 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-000229",
    "featureId": "FEAT-00026",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: EU · NX4 PE · Ultimate (적합) / 무결성·복구 확인: SAMPLE-EV-000229-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "EU · NX4 PE · Ultimate",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-000229-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000229-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-05-05 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-000230",
    "featureId": "FEAT-00026",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-000230-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-000230-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000230-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-05-10 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-000231",
    "featureId": "FEAT-00027",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00027 · 1.0.0 (중복 0건) / Owner 지정: IVI상품기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00027 · 1.0.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "IVI상품기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000231-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-04-01 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-000232",
    "featureId": "FEAT-00027",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-CARE-2501 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-CARE-2501"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000232-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-04-06 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-000233",
    "featureId": "FEAT-00027",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: EU · NX4 PE · Ultimate·UPG-VC F211A116002 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "EU · NX4 PE · Ultimate",
          "UPG-VC F211A116002"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000233-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-04-11 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-000234",
    "featureId": "FEAT-00027",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Signal (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Signal"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000234-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-04-16 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-000235",
    "featureId": "FEAT-00027",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000235-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000235-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000066·FUNC-000067·SW-CARE-HNAV-APP 3.2.0·SW-CARE-MAP-SVC 5.8.1 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000235-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000235-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000066",
          "FUNC-000067",
          "SW-CARE-HNAV-APP 3.2.0",
          "SW-CARE-MAP-SVC 5.8.1"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000235-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-04-21 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-000236",
    "featureId": "FEAT-00027",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000236-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000066·FUNC-000067 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000236-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000066",
          "FUNC-000067"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000236-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-04-26 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-000237",
    "featureId": "FEAT-00027",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL QM·SAMPLE-EV-000237-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000237-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL QM",
          "SAMPLE-EV-000237-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000237-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000237-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-05-01 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-000238",
    "featureId": "FEAT-00027",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: EU · NX4 PE · Ultimate (적합) / 무결성·복구 확인: SAMPLE-EV-000238-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "EU · NX4 PE · Ultimate",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-000238-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000238-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-05-06 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-000239",
    "featureId": "FEAT-00027",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-000239-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-000239-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000239-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-05-11 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-000240",
    "featureId": "FEAT-00028",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00028 · 1.0.0 (중복 0건) / Owner 지정: ADAS상품기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00028 · 1.0.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "ADAS상품기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000240-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-04-02 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-000241",
    "featureId": "FEAT-00028",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-CARE-2301 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-CARE-2301"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000241-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-04-07 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-000242",
    "featureId": "FEAT-00028",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: US · NX4 PE · Limited·UPG-VC F111A114003 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "US · NX4 PE · Limited",
          "UPG-VC F111A114003"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000242-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-04-12 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-000243",
    "featureId": "FEAT-00028",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Signal·Parameter (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Signal",
          "Parameter"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000243-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-04-17 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-000244",
    "featureId": "FEAT-00028",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000244-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000244-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000068·FUNC-000069·SW-CARE-SDIST-APP 1.2.1·SW-CARE-SCC-ADP 2.3.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000244-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000244-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000068",
          "FUNC-000069",
          "SW-CARE-SDIST-APP 1.2.1",
          "SW-CARE-SCC-ADP 2.3.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000244-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-04-22 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-000245",
    "featureId": "FEAT-00028",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000245-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000068·FUNC-000069 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000245-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000068",
          "FUNC-000069"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000245-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-04-27 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-000246",
    "featureId": "FEAT-00028",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL B·SAMPLE-EV-000246-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000246-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL B",
          "SAMPLE-EV-000246-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000246-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000246-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-05-02 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-000247",
    "featureId": "FEAT-00028",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: US · NX4 PE · Limited (적합) / 무결성·복구 확인: SAMPLE-EV-000247-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "US · NX4 PE · Limited",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-000247-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000247-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-05-07 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-000248",
    "featureId": "FEAT-00028",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-000248-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-000248-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000248-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-05-12 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-000249",
    "featureId": "FEAT-00029",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00029 · 1.0.0 (중복 0건) / Owner 지정: 차량제어상품기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00029 · 1.0.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "차량제어상품기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000249-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-04-03 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-000250",
    "featureId": "FEAT-00029",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-CARE-2401 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-CARE-2401"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000250-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-04-08 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-000251",
    "featureId": "FEAT-00029",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: US · NX4 PE · Limited·UPG-VC F511A323003 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "US · NX4 PE · Limited",
          "UPG-VC F511A323003"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000251-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-04-13 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-000252",
    "featureId": "FEAT-00029",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Parameter (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Parameter"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000252-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-04-18 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-000253",
    "featureId": "FEAT-00029",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000253-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000253-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000070·FUNC-000071·SW-CARE-AAS-APP 1.4.2·SW-CARE-TORQUE-SVC 2.1.3 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000253-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000253-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000070",
          "FUNC-000071",
          "SW-CARE-AAS-APP 1.4.2",
          "SW-CARE-TORQUE-SVC 2.1.3"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000253-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-04-23 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-000254",
    "featureId": "FEAT-00029",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000254-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000070·FUNC-000071 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000254-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000070",
          "FUNC-000071"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000254-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-04-28 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-000255",
    "featureId": "FEAT-00029",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL B·SAMPLE-EV-000255-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000255-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL B",
          "SAMPLE-EV-000255-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000255-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000255-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-05-03 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-000256",
    "featureId": "FEAT-00029",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: US · NX4 PE · Limited (적합) / 무결성·복구 확인: SAMPLE-EV-000256-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "US · NX4 PE · Limited",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-000256-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000256-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-05-08 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-000257",
    "featureId": "FEAT-00029",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-000257-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-000257-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000257-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-05-13 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-000258",
    "featureId": "FEAT-00030",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00030 · 1.0.0 (중복 0건) / Owner 지정: IVI상품기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00030 · 1.0.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "IVI상품기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000258-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-04-04 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-000259",
    "featureId": "FEAT-00030",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-CARE-2501 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-CARE-2501"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000259-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-04-09 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-000260",
    "featureId": "FEAT-00030",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: US · NX4 PE · Limited·UPG-VC F211A116003 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "US · NX4 PE · Limited",
          "UPG-VC F211A116003"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000260-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-04-14 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-000261",
    "featureId": "FEAT-00030",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Signal (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Signal"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000261-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-04-19 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-000262",
    "featureId": "FEAT-00030",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000262-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000262-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000072·FUNC-000073·SW-CARE-HNAV-APP 3.2.0·SW-CARE-MAP-SVC 5.8.1 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000262-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000262-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000072",
          "FUNC-000073",
          "SW-CARE-HNAV-APP 3.2.0",
          "SW-CARE-MAP-SVC 5.8.1"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000262-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-04-24 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-000263",
    "featureId": "FEAT-00030",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000263-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000072·FUNC-000073 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000263-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000072",
          "FUNC-000073"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000263-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-04-29 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-000264",
    "featureId": "FEAT-00030",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL QM·SAMPLE-EV-000264-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000264-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL QM",
          "SAMPLE-EV-000264-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000264-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000264-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-05-04 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-000265",
    "featureId": "FEAT-00030",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: US · NX4 PE · Limited (적합) / 무결성·복구 확인: SAMPLE-EV-000265-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "US · NX4 PE · Limited",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-000265-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000265-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-05-09 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-000266",
    "featureId": "FEAT-00030",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-000266-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-000266-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000266-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-05-14 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-000267",
    "featureId": "FEAT-00031",
    "version": "1.0.0",
    "country": "AU",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00031 · 1.0.0 (중복 0건) / Owner 지정: ADAS상품기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00031 · 1.0.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "ADAS상품기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000267-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-04-05 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-000268",
    "featureId": "FEAT-00031",
    "version": "1.0.0",
    "country": "AU",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-CARE-2301 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-CARE-2301"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000268-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-04-10 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-000269",
    "featureId": "FEAT-00031",
    "version": "1.0.0",
    "country": "AU",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: AU · NX4 PE · Highlander·UPG-VC F111A114004 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "AU · NX4 PE · Highlander",
          "UPG-VC F111A114004"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000269-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-04-15 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-000270",
    "featureId": "FEAT-00031",
    "version": "1.0.0",
    "country": "AU",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Signal·Parameter (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Signal",
          "Parameter"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000270-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-04-20 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-000271",
    "featureId": "FEAT-00031",
    "version": "1.0.0",
    "country": "AU",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000271-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000271-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000074·FUNC-000075·SW-CARE-SDIST-APP 1.2.1·SW-CARE-SCC-ADP 2.3.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000271-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000271-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000074",
          "FUNC-000075",
          "SW-CARE-SDIST-APP 1.2.1",
          "SW-CARE-SCC-ADP 2.3.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000271-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-04-25 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-000272",
    "featureId": "FEAT-00031",
    "version": "1.0.0",
    "country": "AU",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000272-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000074·FUNC-000075 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000272-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000074",
          "FUNC-000075"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000272-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-04-30 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-000273",
    "featureId": "FEAT-00031",
    "version": "1.0.0",
    "country": "AU",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL B·SAMPLE-EV-000273-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000273-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL B",
          "SAMPLE-EV-000273-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000273-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000273-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-05-05 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-000274",
    "featureId": "FEAT-00031",
    "version": "1.0.0",
    "country": "AU",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: AU · NX4 PE · Highlander (적합) / 무결성·복구 확인: SAMPLE-EV-000274-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "AU · NX4 PE · Highlander",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-000274-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000274-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-05-10 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-000275",
    "featureId": "FEAT-00031",
    "version": "1.0.0",
    "country": "AU",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-000275-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-000275-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000275-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-05-15 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-000276",
    "featureId": "FEAT-00032",
    "version": "1.0.0",
    "country": "AU",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00032 · 1.0.0 (중복 0건) / Owner 지정: 차량제어상품기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00032 · 1.0.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "차량제어상품기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000276-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-04-06 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-000277",
    "featureId": "FEAT-00032",
    "version": "1.0.0",
    "country": "AU",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-CARE-2401 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-CARE-2401"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000277-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-04-11 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-000278",
    "featureId": "FEAT-00032",
    "version": "1.0.0",
    "country": "AU",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: AU · NX4 PE · Highlander·UPG-VC F511A323004 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "AU · NX4 PE · Highlander",
          "UPG-VC F511A323004"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000278-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-04-16 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-000279",
    "featureId": "FEAT-00032",
    "version": "1.0.0",
    "country": "AU",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Parameter (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Parameter"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000279-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-04-21 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-000280",
    "featureId": "FEAT-00032",
    "version": "1.0.0",
    "country": "AU",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000280-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000280-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000076·FUNC-000077·SW-CARE-AAS-APP 1.4.2·SW-CARE-TORQUE-SVC 2.1.3 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000280-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000280-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000076",
          "FUNC-000077",
          "SW-CARE-AAS-APP 1.4.2",
          "SW-CARE-TORQUE-SVC 2.1.3"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000280-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-04-26 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-000281",
    "featureId": "FEAT-00032",
    "version": "1.0.0",
    "country": "AU",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000281-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000076·FUNC-000077 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000281-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000076",
          "FUNC-000077"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000281-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-05-01 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-000282",
    "featureId": "FEAT-00032",
    "version": "1.0.0",
    "country": "AU",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL B·SAMPLE-EV-000282-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000282-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL B",
          "SAMPLE-EV-000282-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000282-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000282-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-05-06 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-000283",
    "featureId": "FEAT-00032",
    "version": "1.0.0",
    "country": "AU",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: AU · NX4 PE · Highlander (적합) / 무결성·복구 확인: SAMPLE-EV-000283-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "AU · NX4 PE · Highlander",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-000283-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000283-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-05-11 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-000284",
    "featureId": "FEAT-00032",
    "version": "1.0.0",
    "country": "AU",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-000284-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-000284-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000284-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-05-16 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-000285",
    "featureId": "FEAT-00033",
    "version": "1.0.0",
    "country": "AU",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00033 · 1.0.0 (중복 0건) / Owner 지정: IVI상품기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00033 · 1.0.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "IVI상품기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000285-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-04-07 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-000286",
    "featureId": "FEAT-00033",
    "version": "1.0.0",
    "country": "AU",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-CARE-2501 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-CARE-2501"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000286-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-04-12 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-000287",
    "featureId": "FEAT-00033",
    "version": "1.0.0",
    "country": "AU",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: AU · NX4 PE · Highlander·UPG-VC F211A116004 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "AU · NX4 PE · Highlander",
          "UPG-VC F211A116004"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000287-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-04-17 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-000288",
    "featureId": "FEAT-00033",
    "version": "1.0.0",
    "country": "AU",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Signal (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Signal"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000288-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-04-22 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-000289",
    "featureId": "FEAT-00033",
    "version": "1.0.0",
    "country": "AU",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000289-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000289-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000078·FUNC-000079·SW-CARE-HNAV-APP 3.2.0·SW-CARE-MAP-SVC 5.8.1 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000289-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000289-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000078",
          "FUNC-000079",
          "SW-CARE-HNAV-APP 3.2.0",
          "SW-CARE-MAP-SVC 5.8.1"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000289-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-04-27 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-000290",
    "featureId": "FEAT-00033",
    "version": "1.0.0",
    "country": "AU",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000290-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000078·FUNC-000079 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000290-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000078",
          "FUNC-000079"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000290-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-05-02 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-000291",
    "featureId": "FEAT-00033",
    "version": "1.0.0",
    "country": "AU",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL QM·SAMPLE-EV-000291-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000291-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL QM",
          "SAMPLE-EV-000291-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000291-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000291-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-05-07 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-000292",
    "featureId": "FEAT-00033",
    "version": "1.0.0",
    "country": "AU",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: AU · NX4 PE · Highlander (적합) / 무결성·복구 확인: SAMPLE-EV-000292-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "AU · NX4 PE · Highlander",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-000292-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000292-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-05-12 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-000293",
    "featureId": "FEAT-00033",
    "version": "1.0.0",
    "country": "AU",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-000293-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-000293-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000293-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-05-17 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-000610",
    "featureId": "FEAT-00060",
    "version": "2.0.0",
    "country": "EU",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00060 · 2.0.0 (중복 0건) / Owner 지정: Cabin안전기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00060 · 2.0.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "Cabin안전기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000610-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-05-14 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G2-000611",
    "featureId": "FEAT-00060",
    "version": "2.0.0",
    "country": "EU",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-DMS-1201 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-DMS-1201"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000611-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-05-19 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G3-000612",
    "featureId": "FEAT-00060",
    "version": "2.0.0",
    "country": "EU",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: EU · MX5 · Prestige·UPG-VC F331A125002 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "EU · MX5 · Prestige",
          "UPG-VC F331A125002"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000612-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-05-24 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G4-000613",
    "featureId": "FEAT-00060",
    "version": "2.0.0",
    "country": "EU",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Parameter (미충족: Control Point 계약·구현 연결 승인)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Parameter"
        ],
        "kind": "chip",
        "warning": "Control Point 계약·구현 연결 승인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000613-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-05-29 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G4 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G5-000614",
    "featureId": "FEAT-00060",
    "version": "2.0.0",
    "country": "EU",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "시험 증거 최소 1건: 시험 계획·실행 결과·결함 종결 증빙 (미충족: 시험 계획·실행 결과·결함 종결 증빙) / 필수 Test Case 누락 없음: 시험 계획·실행 결과·결함 종결 증빙 (미충족: 시험 계획·실행 결과·결함 종결 증빙) / HW/SW 형상 일치: FUNC-000164·FUNC-000165·SW-DMS-APP 2.0.0·SW-DMS-SVC 2.1.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "warning": "시험 계획·실행 결과·결함 종결 증빙"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "warning": "시험 계획·실행 결과·결함 종결 증빙"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000164",
          "FUNC-000165",
          "SW-DMS-APP 2.0.0",
          "SW-DMS-SVC 2.1.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000614-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-06-03 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G5 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G6-000615",
    "featureId": "FEAT-00060",
    "version": "2.0.0",
    "country": "EU",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "SBOM 제출: 협력사 산출물·인터페이스 수용 증빙 또는 N/A 승인 (미충족: 협력사 산출물·인터페이스 수용 증빙 또는 N/A 승인) / Function ID 매핑 100%: FUNC-000164·FUNC-000165 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "warning": "협력사 산출물·인터페이스 수용 증빙 또는 N/A 승인"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000164",
          "FUNC-000165"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000615-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-06-08 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G6 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G7-000616",
    "featureId": "FEAT-00060",
    "version": "2.0.0",
    "country": "EU",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "등급별 필수 검증 완료: 기능안전·보안 분석 및 승인 근거 (미충족: 기능안전·보안 분석 및 승인 근거) / 안전·보안 검토 근거: 기능안전·보안 분석 및 승인 근거 (미충족: 기능안전·보안 분석 및 승인 근거)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "warning": "기능안전·보안 분석 및 승인 근거"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "warning": "기능안전·보안 분석 및 승인 근거"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000616-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-06-13 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G7 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G1-000617",
    "featureId": "FEAT-00061",
    "version": "2.0.0",
    "country": "EU",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00061 · 2.0.0 (중복 0건) / Owner 지정: Cabin안전기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00061 · 2.0.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "Cabin안전기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000617-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-05-15 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G2-000618",
    "featureId": "FEAT-00061",
    "version": "2.0.0",
    "country": "EU",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-DMS-1201 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-DMS-1201"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000618-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-05-20 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G3-000619",
    "featureId": "FEAT-00061",
    "version": "2.0.0",
    "country": "EU",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: EU · MX5 · Exclusive·UPG-VC F331A125003 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "EU · MX5 · Exclusive",
          "UPG-VC F331A125003"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000619-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-05-25 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G4-000620",
    "featureId": "FEAT-00061",
    "version": "2.0.0",
    "country": "EU",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Parameter (미충족: Control Point 계약·구현 연결 승인)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Parameter"
        ],
        "kind": "chip",
        "warning": "Control Point 계약·구현 연결 승인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000620-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-05-30 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G4 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G5-000621",
    "featureId": "FEAT-00061",
    "version": "2.0.0",
    "country": "EU",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "시험 증거 최소 1건: 시험 계획·실행 결과·결함 종결 증빙 (미충족: 시험 계획·실행 결과·결함 종결 증빙) / 필수 Test Case 누락 없음: 시험 계획·실행 결과·결함 종결 증빙 (미충족: 시험 계획·실행 결과·결함 종결 증빙) / HW/SW 형상 일치: FUNC-000166·FUNC-000167·SW-DMS-APP 2.0.0·SW-DMS-SVC 2.1.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "warning": "시험 계획·실행 결과·결함 종결 증빙"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "warning": "시험 계획·실행 결과·결함 종결 증빙"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000166",
          "FUNC-000167",
          "SW-DMS-APP 2.0.0",
          "SW-DMS-SVC 2.1.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000621-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-06-04 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G5 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G6-000622",
    "featureId": "FEAT-00061",
    "version": "2.0.0",
    "country": "EU",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "SBOM 제출: 협력사 산출물·인터페이스 수용 증빙 또는 N/A 승인 (미충족: 협력사 산출물·인터페이스 수용 증빙 또는 N/A 승인) / Function ID 매핑 100%: FUNC-000166·FUNC-000167 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "warning": "협력사 산출물·인터페이스 수용 증빙 또는 N/A 승인"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000166",
          "FUNC-000167"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000622-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-06-09 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G6 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G7-000623",
    "featureId": "FEAT-00061",
    "version": "2.0.0",
    "country": "EU",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "등급별 필수 검증 완료: 기능안전·보안 분석 및 승인 근거 (미충족: 기능안전·보안 분석 및 승인 근거) / 안전·보안 검토 근거: 기능안전·보안 분석 및 승인 근거 (미충족: 기능안전·보안 분석 및 승인 근거)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "warning": "기능안전·보안 분석 및 승인 근거"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "warning": "기능안전·보안 분석 및 승인 근거"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000623-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-06-14 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G7 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G1-000624",
    "featureId": "FEAT-00062",
    "version": "2.0.0",
    "country": "EU",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00062 · 2.0.0 (중복 0건) / Owner 지정: Cabin안전기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00062 · 2.0.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "Cabin안전기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000624-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-05-16 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G2-000625",
    "featureId": "FEAT-00062",
    "version": "2.0.0",
    "country": "EU",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-DMS-1201 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-DMS-1201"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000625-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-05-21 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G3-000626",
    "featureId": "FEAT-00062",
    "version": "2.0.0",
    "country": "EU",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: EU · MX5 · Signature·UPG-VC F331A125004 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "EU · MX5 · Signature",
          "UPG-VC F331A125004"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000626-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-05-26 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G4-000627",
    "featureId": "FEAT-00062",
    "version": "2.0.0",
    "country": "EU",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Parameter (미충족: Control Point 계약·구현 연결 승인)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Parameter"
        ],
        "kind": "chip",
        "warning": "Control Point 계약·구현 연결 승인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000627-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-05-31 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G4 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G5-000628",
    "featureId": "FEAT-00062",
    "version": "2.0.0",
    "country": "EU",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "시험 증거 최소 1건: 시험 계획·실행 결과·결함 종결 증빙 (미충족: 시험 계획·실행 결과·결함 종결 증빙) / 필수 Test Case 누락 없음: 시험 계획·실행 결과·결함 종결 증빙 (미충족: 시험 계획·실행 결과·결함 종결 증빙) / HW/SW 형상 일치: FUNC-000168·FUNC-000169·SW-DMS-APP 2.0.0·SW-DMS-SVC 2.1.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "warning": "시험 계획·실행 결과·결함 종결 증빙"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "warning": "시험 계획·실행 결과·결함 종결 증빙"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000168",
          "FUNC-000169",
          "SW-DMS-APP 2.0.0",
          "SW-DMS-SVC 2.1.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000628-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-06-05 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G5 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G6-000629",
    "featureId": "FEAT-00062",
    "version": "2.0.0",
    "country": "EU",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "SBOM 제출: 협력사 산출물·인터페이스 수용 증빙 또는 N/A 승인 (미충족: 협력사 산출물·인터페이스 수용 증빙 또는 N/A 승인) / Function ID 매핑 100%: FUNC-000168·FUNC-000169 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "warning": "협력사 산출물·인터페이스 수용 증빙 또는 N/A 승인"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000168",
          "FUNC-000169"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000629-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-06-10 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G6 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G7-000630",
    "featureId": "FEAT-00062",
    "version": "2.0.0",
    "country": "EU",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "등급별 필수 검증 완료: 기능안전·보안 분석 및 승인 근거 (미충족: 기능안전·보안 분석 및 승인 근거) / 안전·보안 검토 근거: 기능안전·보안 분석 및 승인 근거 (미충족: 기능안전·보안 분석 및 승인 근거)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "warning": "기능안전·보안 분석 및 승인 근거"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "warning": "기능안전·보안 분석 및 승인 근거"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000630-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-06-15 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G7 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G1-000638",
    "featureId": "FEAT-00064",
    "version": "1.3.0",
    "country": "CA",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00064 · 1.3.0 (중복 0건) / Owner 지정: Digital Key기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00064 · 1.3.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "Digital Key기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000638-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-05-18 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G2-000639",
    "featureId": "FEAT-00064",
    "version": "1.3.0",
    "country": "CA",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-KEY-1301 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-KEY-1301"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000639-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-05-23 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G3-000640",
    "featureId": "FEAT-00064",
    "version": "1.3.0",
    "country": "CA",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: CA · CT2 · Limited·UPG-VC F411A226002 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "CA · CT2 · Limited",
          "UPG-VC F411A226002"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000640-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-05-28 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G1-000641",
    "featureId": "FEAT-00065",
    "version": "1.2.0",
    "country": "EU",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00065 · 1.2.0 (중복 0건) / Owner 지정: Regulation기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00065 · 1.2.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "Regulation기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000641-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-05-19 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G2-000642",
    "featureId": "FEAT-00065",
    "version": "1.2.0",
    "country": "EU",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-ISA-1701 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-ISA-1701"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000642-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-05-24 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G3-000643",
    "featureId": "FEAT-00065",
    "version": "1.2.0",
    "country": "EU",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: EU · MX5 · Prestige·UPG-VC F111A427002 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "EU · MX5 · Prestige",
          "UPG-VC F111A427002"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000643-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-05-29 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G4-000644",
    "featureId": "FEAT-00065",
    "version": "1.2.0",
    "country": "EU",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Parameter (미충족: Control Point 계약·구현 연결 승인)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Parameter"
        ],
        "kind": "chip",
        "warning": "Control Point 계약·구현 연결 승인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000644-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-06-03 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G4 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G5-000645",
    "featureId": "FEAT-00065",
    "version": "1.2.0",
    "country": "EU",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "시험 증거 최소 1건: 시험 계획·실행 결과·결함 종결 증빙 (미충족: 시험 계획·실행 결과·결함 종결 증빙) / 필수 Test Case 누락 없음: 시험 계획·실행 결과·결함 종결 증빙 (미충족: 시험 계획·실행 결과·결함 종결 증빙) / HW/SW 형상 일치: FUNC-000174·FUNC-000175·SW-ISA-APP 1.2.0·SW-ISA-SVC 1.1.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "warning": "시험 계획·실행 결과·결함 종결 증빙"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "warning": "시험 계획·실행 결과·결함 종결 증빙"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000174",
          "FUNC-000175",
          "SW-ISA-APP 1.2.0",
          "SW-ISA-SVC 1.1.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000645-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-06-08 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G5 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G6-000646",
    "featureId": "FEAT-00065",
    "version": "1.2.0",
    "country": "EU",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "SBOM 제출: 협력사 산출물·인터페이스 수용 증빙 또는 N/A 승인 (미충족: 협력사 산출물·인터페이스 수용 증빙 또는 N/A 승인) / Function ID 매핑 100%: FUNC-000174·FUNC-000175 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "warning": "협력사 산출물·인터페이스 수용 증빙 또는 N/A 승인"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000174",
          "FUNC-000175"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000646-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-06-13 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G6 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G7-000647",
    "featureId": "FEAT-00065",
    "version": "1.2.0",
    "country": "EU",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "등급별 필수 검증 완료: 기능안전·보안 분석 및 승인 근거 (미충족: 기능안전·보안 분석 및 승인 근거) / 안전·보안 검토 근거: 기능안전·보안 분석 및 승인 근거 (미충족: 기능안전·보안 분석 및 승인 근거)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "warning": "기능안전·보안 분석 및 승인 근거"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "warning": "기능안전·보안 분석 및 승인 근거"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000647-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-06-18 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G7 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G1-000648",
    "featureId": "FEAT-00066",
    "version": "1.2.0",
    "country": "EU",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00066 · 1.2.0 (중복 0건) / Owner 지정: Regulation기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00066 · 1.2.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "Regulation기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000648-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-05-20 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G2-000649",
    "featureId": "FEAT-00066",
    "version": "1.2.0",
    "country": "EU",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-ISA-1701 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-ISA-1701"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000649-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-05-25 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G3-000650",
    "featureId": "FEAT-00066",
    "version": "1.2.0",
    "country": "EU",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: EU · MX5 · Exclusive·UPG-VC F111A427003 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "EU · MX5 · Exclusive",
          "UPG-VC F111A427003"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000650-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-05-30 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G4-000651",
    "featureId": "FEAT-00066",
    "version": "1.2.0",
    "country": "EU",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Parameter (미충족: Control Point 계약·구현 연결 승인)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Parameter"
        ],
        "kind": "chip",
        "warning": "Control Point 계약·구현 연결 승인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000651-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-06-04 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G4 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G5-000652",
    "featureId": "FEAT-00066",
    "version": "1.2.0",
    "country": "EU",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "시험 증거 최소 1건: 시험 계획·실행 결과·결함 종결 증빙 (미충족: 시험 계획·실행 결과·결함 종결 증빙) / 필수 Test Case 누락 없음: 시험 계획·실행 결과·결함 종결 증빙 (미충족: 시험 계획·실행 결과·결함 종결 증빙) / HW/SW 형상 일치: FUNC-000176·FUNC-000177·SW-ISA-APP 1.2.0·SW-ISA-SVC 1.1.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "warning": "시험 계획·실행 결과·결함 종결 증빙"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "warning": "시험 계획·실행 결과·결함 종결 증빙"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000176",
          "FUNC-000177",
          "SW-ISA-APP 1.2.0",
          "SW-ISA-SVC 1.1.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000652-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-06-09 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G5 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G6-000653",
    "featureId": "FEAT-00066",
    "version": "1.2.0",
    "country": "EU",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "SBOM 제출: 협력사 산출물·인터페이스 수용 증빙 또는 N/A 승인 (미충족: 협력사 산출물·인터페이스 수용 증빙 또는 N/A 승인) / Function ID 매핑 100%: FUNC-000176·FUNC-000177 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "warning": "협력사 산출물·인터페이스 수용 증빙 또는 N/A 승인"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000176",
          "FUNC-000177"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000653-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-06-14 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G6 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G7-000654",
    "featureId": "FEAT-00066",
    "version": "1.2.0",
    "country": "EU",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "등급별 필수 검증 완료: 기능안전·보안 분석 및 승인 근거 (미충족: 기능안전·보안 분석 및 승인 근거) / 안전·보안 검토 근거: 기능안전·보안 분석 및 승인 근거 (미충족: 기능안전·보안 분석 및 승인 근거)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "warning": "기능안전·보안 분석 및 승인 근거"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "warning": "기능안전·보안 분석 및 승인 근거"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000654-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-06-19 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G7 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G1-000655",
    "featureId": "FEAT-00067",
    "version": "1.2.0",
    "country": "EU",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00067 · 1.2.0 (중복 0건) / Owner 지정: Regulation기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00067 · 1.2.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "Regulation기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000655-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-05-21 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G2-000656",
    "featureId": "FEAT-00067",
    "version": "1.2.0",
    "country": "EU",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-ISA-1701 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-ISA-1701"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000656-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-05-26 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G3-000657",
    "featureId": "FEAT-00067",
    "version": "1.2.0",
    "country": "EU",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: EU · MX5 · Signature·UPG-VC F111A427004 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "EU · MX5 · Signature",
          "UPG-VC F111A427004"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000657-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-05-31 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G4-000658",
    "featureId": "FEAT-00067",
    "version": "1.2.0",
    "country": "EU",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Parameter (미충족: Control Point 계약·구현 연결 승인)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Parameter"
        ],
        "kind": "chip",
        "warning": "Control Point 계약·구현 연결 승인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000658-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-06-05 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G4 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G5-000659",
    "featureId": "FEAT-00067",
    "version": "1.2.0",
    "country": "EU",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "시험 증거 최소 1건: 시험 계획·실행 결과·결함 종결 증빙 (미충족: 시험 계획·실행 결과·결함 종결 증빙) / 필수 Test Case 누락 없음: 시험 계획·실행 결과·결함 종결 증빙 (미충족: 시험 계획·실행 결과·결함 종결 증빙) / HW/SW 형상 일치: FUNC-000178·FUNC-000179·SW-ISA-APP 1.2.0·SW-ISA-SVC 1.1.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "warning": "시험 계획·실행 결과·결함 종결 증빙"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "warning": "시험 계획·실행 결과·결함 종결 증빙"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000178",
          "FUNC-000179",
          "SW-ISA-APP 1.2.0",
          "SW-ISA-SVC 1.1.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000659-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-06-10 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G5 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G6-000660",
    "featureId": "FEAT-00067",
    "version": "1.2.0",
    "country": "EU",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "SBOM 제출: 협력사 산출물·인터페이스 수용 증빙 또는 N/A 승인 (미충족: 협력사 산출물·인터페이스 수용 증빙 또는 N/A 승인) / Function ID 매핑 100%: FUNC-000178·FUNC-000179 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "warning": "협력사 산출물·인터페이스 수용 증빙 또는 N/A 승인"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000178",
          "FUNC-000179"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000660-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-06-15 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G6 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G7-000661",
    "featureId": "FEAT-00067",
    "version": "1.2.0",
    "country": "EU",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "CONDITIONAL",
    "result": "검토 중",
    "basis": "등급별 필수 검증 완료: 기능안전·보안 분석 및 승인 근거 (미충족: 기능안전·보안 분석 및 승인 근거) / 안전·보안 검토 근거: 기능안전·보안 분석 및 승인 근거 (미충족: 기능안전·보안 분석 및 승인 근거)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "warning": "기능안전·보안 분석 및 승인 근거"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "warning": "기능안전·보안 분석 및 승인 근거"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000661-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-06-20 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G7 검토 중; G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G1-000777",
    "featureId": "FEAT-00081",
    "version": "2.5.0",
    "country": "CA",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00081 · 2.5.0 (중복 0건) / Owner 지정: Infotainment상품팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00081 · 2.5.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "Infotainment상품팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000777-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-06-04 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G2-000778",
    "featureId": "FEAT-00081",
    "version": "2.5.0",
    "country": "CA",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-RSE-1901 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-RSE-1901"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000778-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-06-09 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G3-000779",
    "featureId": "FEAT-00081",
    "version": "2.5.0",
    "country": "CA",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: CA · LX2 · Limited·UPG-VC F211A217002 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "CA · LX2 · Limited",
          "UPG-VC F211A217002"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000779-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-06-14 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G4-000780",
    "featureId": "FEAT-00081",
    "version": "2.5.0",
    "country": "CA",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Flag (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Flag"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000780-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-06-19 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G5-000781",
    "featureId": "FEAT-00081",
    "version": "2.5.0",
    "country": "CA",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000781-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000781-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000206·FUNC-000207·SW-RSE-APP 2.5.0·SW-RSE-SVC 2.1.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000781-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000781-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000206",
          "FUNC-000207",
          "SW-RSE-APP 2.5.0",
          "SW-RSE-SVC 2.1.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000781-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-06-24 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G6-000782",
    "featureId": "FEAT-00081",
    "version": "2.5.0",
    "country": "CA",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000782-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000206·FUNC-000207 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000782-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000206",
          "FUNC-000207"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000782-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-06-29 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G7-000783",
    "featureId": "FEAT-00081",
    "version": "2.5.0",
    "country": "CA",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL QM·SAMPLE-EV-000783-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000783-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL QM",
          "SAMPLE-EV-000783-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000783-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000783-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-07-04 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G8-000784",
    "featureId": "FEAT-00081",
    "version": "2.5.0",
    "country": "CA",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: CA · LX2 · Limited (적합) / 무결성·복구 확인: SAMPLE-EV-000784-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "CA · LX2 · Limited",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-000784-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000784-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-07-09 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G9-000785",
    "featureId": "FEAT-00081",
    "version": "2.5.0",
    "country": "CA",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-000785-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-000785-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000785-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-07-14 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G1-000786",
    "featureId": "FEAT-00082",
    "version": "1.8.4",
    "country": "CA",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00082 · 1.8.4 (중복 0건) / Owner 지정: Legacy Service팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00082 · 1.8.4",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "Legacy Service팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000786-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-06-05 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RETIRED",
    "transitionNote": "현재 RETIRED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G2-000787",
    "featureId": "FEAT-00082",
    "version": "1.8.4",
    "country": "CA",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-RST-2001 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-RST-2001"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000787-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-06-10 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RETIRED",
    "transitionNote": "현재 RETIRED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G3-000788",
    "featureId": "FEAT-00082",
    "version": "1.8.4",
    "country": "CA",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: CA · DM · Premium·UPG-VC F411A329002 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "CA · DM · Premium",
          "UPG-VC F411A329002"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000788-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-06-15 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RETIRED",
    "transitionNote": "현재 RETIRED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G4-000789",
    "featureId": "FEAT-00082",
    "version": "1.8.4",
    "country": "CA",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·DTC (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "DTC"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000789-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-06-20 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RETIRED",
    "transitionNote": "현재 RETIRED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G5-000790",
    "featureId": "FEAT-00082",
    "version": "1.8.4",
    "country": "CA",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000790-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000790-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000208·FUNC-000209·SW-RSTART-APP 1.8.4·SW-RSTART-SVC 1.1.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000790-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000790-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000208",
          "FUNC-000209",
          "SW-RSTART-APP 1.8.4",
          "SW-RSTART-SVC 1.1.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000790-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-06-25 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RETIRED",
    "transitionNote": "현재 RETIRED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G6-000791",
    "featureId": "FEAT-00082",
    "version": "1.8.4",
    "country": "CA",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000791-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000208·FUNC-000209 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000791-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000208",
          "FUNC-000209"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000791-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-06-30 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RETIRED",
    "transitionNote": "현재 RETIRED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G7-000792",
    "featureId": "FEAT-00082",
    "version": "1.8.4",
    "country": "CA",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL QM·SAMPLE-EV-000792-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000792-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL QM",
          "SAMPLE-EV-000792-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000792-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000792-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-07-05 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RETIRED",
    "transitionNote": "현재 RETIRED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G8-000793",
    "featureId": "FEAT-00082",
    "version": "1.8.4",
    "country": "CA",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: CA · DM · Premium (적합) / 무결성·복구 확인: SAMPLE-EV-000793-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "CA · DM · Premium",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-000793-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000793-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-07-10 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RETIRED",
    "transitionNote": "현재 RETIRED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G9-000794",
    "featureId": "FEAT-00082",
    "version": "1.8.4",
    "country": "CA",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-000794-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-000794-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000794-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-07-15 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RETIRED",
    "transitionNote": "현재 RETIRED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G1-000795",
    "featureId": "FEAT-00084",
    "version": "5.4.2",
    "country": "KR",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00084 · 5.4.2 (중복 0건) / Owner 지정: ADAS기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00084 · 5.4.2",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "ADAS기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000795-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-06-06 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-000796",
    "featureId": "FEAT-00084",
    "version": "5.4.2",
    "country": "KR",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-ADAS-0501 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-ADAS-0501"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000796-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-06-11 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-000797",
    "featureId": "FEAT-00084",
    "version": "5.4.2",
    "country": "KR",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: KR · GN7 · Calligraphy·UPG-VC F111A212003 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "KR · GN7 · Calligraphy",
          "UPG-VC F111A212003"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000797-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-06-16 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-000798",
    "featureId": "FEAT-00084",
    "version": "5.4.2",
    "country": "KR",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Signal (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Signal"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000798-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-06-21 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-000799",
    "featureId": "FEAT-00084",
    "version": "5.4.2",
    "country": "KR",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000799-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000799-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000212·FUNC-000213·SW-SCC-APP 5.4.4·SW-RADAR-SVC 4.2.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000799-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000799-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000212",
          "FUNC-000213",
          "SW-SCC-APP 5.4.4",
          "SW-RADAR-SVC 4.2.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000799-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-06-26 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-000800",
    "featureId": "FEAT-00084",
    "version": "5.4.2",
    "country": "KR",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000800-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000212·FUNC-000213 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000800-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000212",
          "FUNC-000213"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000800-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-07-01 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-000801",
    "featureId": "FEAT-00084",
    "version": "5.4.2",
    "country": "KR",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL C·SAMPLE-EV-000801-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000801-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL C",
          "SAMPLE-EV-000801-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000801-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000801-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-07-06 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-000802",
    "featureId": "FEAT-00084",
    "version": "5.4.2",
    "country": "KR",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: KR · GN7 · Calligraphy (적합) / 무결성·복구 확인: SAMPLE-EV-000802-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "KR · GN7 · Calligraphy",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-000802-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000802-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-07-11 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-000803",
    "featureId": "FEAT-00084",
    "version": "5.4.2",
    "country": "KR",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-000803-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-000803-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000803-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-07-16 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-000804",
    "featureId": "FEAT-00084",
    "version": "5.5.0",
    "country": "KR",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00084 · 5.5.0 (중복 0건) / Owner 지정: ADAS기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00084 · 5.5.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "ADAS기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000804-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-06-07 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-000805",
    "featureId": "FEAT-00084",
    "version": "5.5.0",
    "country": "KR",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-ADAS-0501 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-ADAS-0501"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000805-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-06-12 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-000806",
    "featureId": "FEAT-00084",
    "version": "5.5.0",
    "country": "KR",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: KR · GN7 · Calligraphy·UPG-VC F111A212003 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "KR · GN7 · Calligraphy",
          "UPG-VC F111A212003"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000806-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-06-17 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-000807",
    "featureId": "FEAT-00084",
    "version": "5.5.0",
    "country": "KR",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Signal (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Signal"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000807-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-06-22 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-000808",
    "featureId": "FEAT-00084",
    "version": "5.5.0",
    "country": "KR",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000808-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000808-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000214·FUNC-000213·SW-SCC-APP 5.5.0·SW-RADAR-SVC 4.2.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000808-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000808-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000214",
          "FUNC-000213",
          "SW-SCC-APP 5.5.0",
          "SW-RADAR-SVC 4.2.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000808-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-06-27 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-000809",
    "featureId": "FEAT-00084",
    "version": "5.5.0",
    "country": "KR",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000809-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000214·FUNC-000213 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000809-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000214",
          "FUNC-000213"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000809-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-07-02 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-000810",
    "featureId": "FEAT-00084",
    "version": "5.5.0",
    "country": "KR",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL C·SAMPLE-EV-000810-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000810-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL C",
          "SAMPLE-EV-000810-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000810-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000810-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-07-07 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-000811",
    "featureId": "FEAT-00084",
    "version": "5.5.0",
    "country": "KR",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: KR · GN7 · Calligraphy (적합) / 무결성·복구 확인: SAMPLE-EV-000811-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "KR · GN7 · Calligraphy",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-000811-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000811-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-07-12 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-000812",
    "featureId": "FEAT-00084",
    "version": "5.5.0",
    "country": "KR",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-000812-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-000812-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000812-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-07-17 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-000813",
    "featureId": "FEAT-00097",
    "version": "1.1.0",
    "country": "CA",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00097 · 1.1.0 (중복 0건) / Owner 지정: Driving성능팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00097 · 1.1.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "Driving성능팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000813-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-06-08 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "APPROVED",
    "transitionNote": "현재 APPROVED. G1~G3 PASS 완료; 구현 진행과 G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G2-000814",
    "featureId": "FEAT-00097",
    "version": "1.1.0",
    "country": "CA",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-CHS-1401 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-CHS-1401"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000814-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-06-13 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "APPROVED",
    "transitionNote": "현재 APPROVED. G1~G3 PASS 완료; 구현 진행과 G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G3-000815",
    "featureId": "FEAT-00097",
    "version": "1.1.0",
    "country": "CA",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: CA · EV5 · AWD·UPG-VC F511A221002 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "CA · EV5 · AWD",
          "UPG-VC F511A221002"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000815-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-06-18 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "APPROVED",
    "transitionNote": "현재 APPROVED. G1~G3 PASS 완료; 구현 진행과 G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G1-000816",
    "featureId": "FEAT-00098",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00098 · 1.0.0 (중복 0건) / Owner 지정: UX기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00098 · 1.0.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "UX기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000816-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-06-09 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G2-000817",
    "featureId": "FEAT-00098",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-HMI-1601 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-HMI-1601"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000817-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-06-14 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G3-000818",
    "featureId": "FEAT-00098",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: US · CT2 · Limited·UPG-VC F211A215002 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "US · CT2 · Limited",
          "UPG-VC F211A215002"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000818-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-06-19 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G1-000819",
    "featureId": "FEAT-00099",
    "version": "1.3.0",
    "country": "US",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00099 · 1.3.0 (중복 0건) / Owner 지정: Digital Key기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00099 · 1.3.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "Digital Key기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000819-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-06-10 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G2-000820",
    "featureId": "FEAT-00099",
    "version": "1.3.0",
    "country": "US",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-KEY-1301 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-KEY-1301"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000820-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-06-15 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G3-000821",
    "featureId": "FEAT-00099",
    "version": "1.3.0",
    "country": "US",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: US · CT2 · Executive·UPG-VC F411A226003 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "US · CT2 · Executive",
          "UPG-VC F411A226003"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000821-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-06-20 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G1-000822",
    "featureId": "FEAT-00100",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00100 · 1.0.0 (중복 0건) / Owner 지정: UX기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00100 · 1.0.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "UX기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000822-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-06-11 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G2-000823",
    "featureId": "FEAT-00100",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-HMI-1601 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-HMI-1601"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000823-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-06-16 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G3-000824",
    "featureId": "FEAT-00100",
    "version": "1.0.0",
    "country": "US",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: US · CT2 · Executive·UPG-VC F211A215003 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "US · CT2 · Executive",
          "UPG-VC F211A215003"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000824-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-06-21 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G1-000894",
    "featureId": "FEAT-00136",
    "version": "2.5.0",
    "country": "KR",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00136 · 2.5.0 (중복 0건) / Owner 지정: Infotainment상품팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00136 · 2.5.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "Infotainment상품팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000894-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-07-05 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G2-000895",
    "featureId": "FEAT-00136",
    "version": "2.5.0",
    "country": "KR",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-RSE-1901 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-RSE-1901"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000895-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-07-10 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G3-000896",
    "featureId": "FEAT-00136",
    "version": "2.5.0",
    "country": "KR",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: KR · CE1 · Premium·UPG-VC F211A217003 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "KR · CE1 · Premium",
          "UPG-VC F211A217003"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000896-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-07-15 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G4-000897",
    "featureId": "FEAT-00136",
    "version": "2.5.0",
    "country": "KR",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Flag (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Flag"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000897-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-07-20 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G5-000898",
    "featureId": "FEAT-00136",
    "version": "2.5.0",
    "country": "KR",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000898-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000898-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000318·FUNC-000319·SW-RSE-APP 2.5.0·SW-RSE-SVC 2.1.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000898-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000898-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000318",
          "FUNC-000319",
          "SW-RSE-APP 2.5.0",
          "SW-RSE-SVC 2.1.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000898-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-07-25 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G6-000899",
    "featureId": "FEAT-00136",
    "version": "2.5.0",
    "country": "KR",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000899-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000318·FUNC-000319 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000899-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000318",
          "FUNC-000319"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000899-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-07-30 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G7-000900",
    "featureId": "FEAT-00136",
    "version": "2.5.0",
    "country": "KR",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL QM·SAMPLE-EV-000900-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000900-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL QM",
          "SAMPLE-EV-000900-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000900-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000900-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-08-04 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G8-000901",
    "featureId": "FEAT-00136",
    "version": "2.5.0",
    "country": "KR",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: KR · CE1 · Premium (적합) / 무결성·복구 확인: SAMPLE-EV-000901-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "KR · CE1 · Premium",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-000901-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000901-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-08-09 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G9-000902",
    "featureId": "FEAT-00136",
    "version": "2.5.0",
    "country": "KR",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-000902-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-000902-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000902-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-08-14 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G1-000903",
    "featureId": "FEAT-00137",
    "version": "2.5.0",
    "country": "US",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00137 · 2.5.0 (중복 0건) / Owner 지정: Infotainment상품팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00137 · 2.5.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "Infotainment상품팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000903-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-07-06 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G2-000904",
    "featureId": "FEAT-00137",
    "version": "2.5.0",
    "country": "US",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-RSE-1901 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-RSE-1901"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000904-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-07-11 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G3-000905",
    "featureId": "FEAT-00137",
    "version": "2.5.0",
    "country": "US",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: US · CE1 · Premium·UPG-VC F211A217004 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "US · CE1 · Premium",
          "UPG-VC F211A217004"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000905-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-07-16 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G4-000906",
    "featureId": "FEAT-00137",
    "version": "2.5.0",
    "country": "US",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Flag (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Flag"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000906-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-07-21 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G5-000907",
    "featureId": "FEAT-00137",
    "version": "2.5.0",
    "country": "US",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000907-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000907-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000320·FUNC-000321·SW-RSE-APP 2.5.0·SW-RSE-SVC 2.1.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000907-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000907-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000320",
          "FUNC-000321",
          "SW-RSE-APP 2.5.0",
          "SW-RSE-SVC 2.1.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000907-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-07-26 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G6-000908",
    "featureId": "FEAT-00137",
    "version": "2.5.0",
    "country": "US",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000908-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000320·FUNC-000321 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000908-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000320",
          "FUNC-000321"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000908-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-07-31 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G7-000909",
    "featureId": "FEAT-00137",
    "version": "2.5.0",
    "country": "US",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL QM·SAMPLE-EV-000909-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000909-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL QM",
          "SAMPLE-EV-000909-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000909-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000909-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-08-05 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G8-000910",
    "featureId": "FEAT-00137",
    "version": "2.5.0",
    "country": "US",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: US · CE1 · Premium (적합) / 무결성·복구 확인: SAMPLE-EV-000910-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "US · CE1 · Premium",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-000910-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000910-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-08-10 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G9-000911",
    "featureId": "FEAT-00137",
    "version": "2.5.0",
    "country": "US",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-000911-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-000911-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000911-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-08-15 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "DEPRECATED",
    "transitionNote": "현재 DEPRECATED. 출시 당시 G1~G9 PASS 이력을 유지하며 운영 종료 상태를 별도 관리."
  },
  {
    "id": "SIM-G1-000958",
    "featureId": "FEAT-00144",
    "version": "3.2.0",
    "country": "KR",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00144 · 3.2.0 (중복 0건) / Owner 지정: UX기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00144 · 3.2.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "UX기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000958-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-07-13 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G2-000959",
    "featureId": "FEAT-00144",
    "version": "3.2.0",
    "country": "KR",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-VIS-0311 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-VIS-0311"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000959-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-07-18 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G3-000960",
    "featureId": "FEAT-00144",
    "version": "3.2.0",
    "country": "KR",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: KR · NX4 PE · Premium·UPG-VC F211A115002 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "KR · NX4 PE · Premium",
          "UPG-VC F211A115002"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000960-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-07-23 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G4-000961",
    "featureId": "FEAT-00144",
    "version": "3.2.0",
    "country": "KR",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Signal (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Signal"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000961-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-07-28 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G5-000962",
    "featureId": "FEAT-00144",
    "version": "3.2.0",
    "country": "KR",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000962-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000962-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000334·FUNC-000335·SW-SVM-APP 3.2.1·SW-CAMERA-FW 8.1.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000962-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000962-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000334",
          "FUNC-000335",
          "SW-SVM-APP 3.2.1",
          "SW-CAMERA-FW 8.1.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000962-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-08-02 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G6-000963",
    "featureId": "FEAT-00144",
    "version": "3.2.0",
    "country": "KR",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000963-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000334·FUNC-000335 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000963-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000334",
          "FUNC-000335"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000963-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-08-07 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G7-000964",
    "featureId": "FEAT-00144",
    "version": "3.2.0",
    "country": "KR",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL QM·SAMPLE-EV-000964-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000964-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL QM",
          "SAMPLE-EV-000964-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000964-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000964-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-08-12 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G1-000965",
    "featureId": "FEAT-00144",
    "version": "3.3.0",
    "country": "KR",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00144 · 3.3.0 (중복 0건) / Owner 지정: UX기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00144 · 3.3.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "UX기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000965-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-07-14 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G2-000966",
    "featureId": "FEAT-00144",
    "version": "3.3.0",
    "country": "KR",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-VIS-0311 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-VIS-0311"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000966-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-07-19 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G3-000967",
    "featureId": "FEAT-00144",
    "version": "3.3.0",
    "country": "KR",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: KR · NX4 PE · Premium·UPG-VC F211A115002 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "KR · NX4 PE · Premium",
          "UPG-VC F211A115002"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000967-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-07-24 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G4-000968",
    "featureId": "FEAT-00144",
    "version": "3.3.0",
    "country": "KR",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Signal (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Signal"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000968-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-07-29 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G5-000969",
    "featureId": "FEAT-00144",
    "version": "3.3.0",
    "country": "KR",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000969-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000969-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000336·FUNC-000335·SW-SVM-APP 3.3.0·SW-CAMERA-FW 8.1.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000969-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000969-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000336",
          "FUNC-000335",
          "SW-SVM-APP 3.3.0",
          "SW-CAMERA-FW 8.1.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000969-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-08-03 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G6-000970",
    "featureId": "FEAT-00144",
    "version": "3.3.0",
    "country": "KR",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000970-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000336·FUNC-000335 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000970-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000336",
          "FUNC-000335"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000970-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-08-08 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G7-000971",
    "featureId": "FEAT-00144",
    "version": "3.3.0",
    "country": "KR",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL QM·SAMPLE-EV-000971-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000971-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL QM",
          "SAMPLE-EV-000971-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000971-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000971-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-08-13 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "VERIFIED",
    "transitionNote": "현재 VERIFIED. G1~G7 PASS 완료; G8·G9 완료 후 RELEASED 전이 가능."
  },
  {
    "id": "SIM-G1-000972",
    "featureId": "FEAT-00145",
    "version": "5.4.2",
    "country": "KR",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00145 · 5.4.2 (중복 0건) / Owner 지정: ADAS기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00145 · 5.4.2",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "ADAS기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000972-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-07-15 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-000973",
    "featureId": "FEAT-00145",
    "version": "5.4.2",
    "country": "KR",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-ADAS-0501 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-ADAS-0501"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000973-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-07-20 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-000974",
    "featureId": "FEAT-00145",
    "version": "5.4.2",
    "country": "KR",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: KR · NX4 PE · Premium·UPG-VC F111A212004 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "KR · NX4 PE · Premium",
          "UPG-VC F111A212004"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000974-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-07-25 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-000975",
    "featureId": "FEAT-00145",
    "version": "5.4.2",
    "country": "KR",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Signal (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Signal"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000975-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-07-30 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-000976",
    "featureId": "FEAT-00145",
    "version": "5.4.2",
    "country": "KR",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000976-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000976-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000338·FUNC-000339·SW-SCC-APP 5.4.4·SW-RADAR-SVC 4.2.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000976-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000976-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000338",
          "FUNC-000339",
          "SW-SCC-APP 5.4.4",
          "SW-RADAR-SVC 4.2.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000976-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-08-04 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-000977",
    "featureId": "FEAT-00145",
    "version": "5.4.2",
    "country": "KR",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000977-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000338·FUNC-000339 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000977-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000338",
          "FUNC-000339"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000977-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-08-09 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-000978",
    "featureId": "FEAT-00145",
    "version": "5.4.2",
    "country": "KR",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL C·SAMPLE-EV-000978-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000978-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL C",
          "SAMPLE-EV-000978-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000978-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000978-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-08-14 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-000979",
    "featureId": "FEAT-00145",
    "version": "5.4.2",
    "country": "KR",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: KR · NX4 PE · Premium (적합) / 무결성·복구 확인: SAMPLE-EV-000979-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "KR · NX4 PE · Premium",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-000979-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000979-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-08-19 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-000980",
    "featureId": "FEAT-00145",
    "version": "5.4.2",
    "country": "KR",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-000980-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-000980-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000980-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-08-24 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-000981",
    "featureId": "FEAT-00145",
    "version": "5.5.0",
    "country": "KR",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00145 · 5.5.0 (중복 0건) / Owner 지정: ADAS기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00145 · 5.5.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "ADAS기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000981-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-07-16 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-000982",
    "featureId": "FEAT-00145",
    "version": "5.5.0",
    "country": "KR",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-ADAS-0501 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-ADAS-0501"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000982-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-07-21 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-000983",
    "featureId": "FEAT-00145",
    "version": "5.5.0",
    "country": "KR",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: KR · NX4 PE · Premium·UPG-VC F111A212004 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "KR · NX4 PE · Premium",
          "UPG-VC F111A212004"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000983-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-07-26 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-000984",
    "featureId": "FEAT-00145",
    "version": "5.5.0",
    "country": "KR",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Signal (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Signal"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000984-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-07-31 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-000985",
    "featureId": "FEAT-00145",
    "version": "5.5.0",
    "country": "KR",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-000985-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-000985-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000340·FUNC-000339·SW-SCC-APP 5.5.0·SW-RADAR-SVC 4.2.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-000985-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-000985-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000340",
          "FUNC-000339",
          "SW-SCC-APP 5.5.0",
          "SW-RADAR-SVC 4.2.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000985-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-08-05 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-000986",
    "featureId": "FEAT-00145",
    "version": "5.5.0",
    "country": "KR",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-000986-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000340·FUNC-000339 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-000986-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000340",
          "FUNC-000339"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000986-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-08-10 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-000987",
    "featureId": "FEAT-00145",
    "version": "5.5.0",
    "country": "KR",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL C·SAMPLE-EV-000987-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-000987-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL C",
          "SAMPLE-EV-000987-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-000987-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000987-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-08-15 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-000988",
    "featureId": "FEAT-00145",
    "version": "5.5.0",
    "country": "KR",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: KR · NX4 PE · Premium (적합) / 무결성·복구 확인: SAMPLE-EV-000988-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "KR · NX4 PE · Premium",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-000988-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000988-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-08-20 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-000989",
    "featureId": "FEAT-00145",
    "version": "5.5.0",
    "country": "KR",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-000989-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-000989-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-000989-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-08-25 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-001058",
    "featureId": "FEAT-00150",
    "version": "5.4.2",
    "country": "EU",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00150 · 5.4.2 (중복 0건) / Owner 지정: ADAS기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00150 · 5.4.2",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "ADAS기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001058-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-07-25 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-001059",
    "featureId": "FEAT-00150",
    "version": "5.4.2",
    "country": "EU",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-ADAS-0501 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-ADAS-0501"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001059-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-07-30 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-001060",
    "featureId": "FEAT-00150",
    "version": "5.4.2",
    "country": "EU",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: EU · NX4 PE · Ultimate·UPG-VC F111A212006 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "EU · NX4 PE · Ultimate",
          "UPG-VC F111A212006"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001060-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-08-04 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-001061",
    "featureId": "FEAT-00150",
    "version": "5.4.2",
    "country": "EU",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Signal (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Signal"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001061-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-08-09 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-001062",
    "featureId": "FEAT-00150",
    "version": "5.4.2",
    "country": "EU",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-001062-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-001062-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000358·FUNC-000359·SW-SCC-APP 5.4.4·SW-RADAR-SVC 4.2.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-001062-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-001062-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000358",
          "FUNC-000359",
          "SW-SCC-APP 5.4.4",
          "SW-RADAR-SVC 4.2.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001062-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-08-14 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-001063",
    "featureId": "FEAT-00150",
    "version": "5.4.2",
    "country": "EU",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-001063-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000358·FUNC-000359 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-001063-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000358",
          "FUNC-000359"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001063-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-08-19 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-001064",
    "featureId": "FEAT-00150",
    "version": "5.4.2",
    "country": "EU",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL C·SAMPLE-EV-001064-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-001064-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL C",
          "SAMPLE-EV-001064-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-001064-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001064-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-08-24 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-001065",
    "featureId": "FEAT-00150",
    "version": "5.4.2",
    "country": "EU",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: EU · NX4 PE · Ultimate (적합) / 무결성·복구 확인: SAMPLE-EV-001065-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "EU · NX4 PE · Ultimate",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-001065-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001065-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-08-29 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-001066",
    "featureId": "FEAT-00150",
    "version": "5.4.2",
    "country": "EU",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-001066-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-001066-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001066-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-09-03 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-001067",
    "featureId": "FEAT-00150",
    "version": "5.5.0",
    "country": "EU",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00150 · 5.5.0 (중복 0건) / Owner 지정: ADAS기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00150 · 5.5.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "ADAS기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001067-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-07-26 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-001068",
    "featureId": "FEAT-00150",
    "version": "5.5.0",
    "country": "EU",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-ADAS-0501 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-ADAS-0501"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001068-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-07-31 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-001069",
    "featureId": "FEAT-00150",
    "version": "5.5.0",
    "country": "EU",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: EU · NX4 PE · Ultimate·UPG-VC F111A212006 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "EU · NX4 PE · Ultimate",
          "UPG-VC F111A212006"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001069-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-08-05 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-001070",
    "featureId": "FEAT-00150",
    "version": "5.5.0",
    "country": "EU",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Signal (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Signal"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001070-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-08-10 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-001071",
    "featureId": "FEAT-00150",
    "version": "5.5.0",
    "country": "EU",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-001071-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-001071-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000360·FUNC-000359·SW-SCC-APP 5.5.0·SW-RADAR-SVC 4.2.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-001071-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-001071-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000360",
          "FUNC-000359",
          "SW-SCC-APP 5.5.0",
          "SW-RADAR-SVC 4.2.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001071-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-08-15 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-001072",
    "featureId": "FEAT-00150",
    "version": "5.5.0",
    "country": "EU",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-001072-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000360·FUNC-000359 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-001072-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000360",
          "FUNC-000359"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001072-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-08-20 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-001073",
    "featureId": "FEAT-00150",
    "version": "5.5.0",
    "country": "EU",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL C·SAMPLE-EV-001073-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-001073-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL C",
          "SAMPLE-EV-001073-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-001073-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001073-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-08-25 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-001074",
    "featureId": "FEAT-00150",
    "version": "5.5.0",
    "country": "EU",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: EU · NX4 PE · Ultimate (적합) / 무결성·복구 확인: SAMPLE-EV-001074-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "EU · NX4 PE · Ultimate",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-001074-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001074-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-08-30 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-001075",
    "featureId": "FEAT-00150",
    "version": "5.5.0",
    "country": "EU",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-001075-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-001075-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001075-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-09-04 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-001276",
    "featureId": "FEAT-00163",
    "version": "3.7.0",
    "country": "KR",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00163 · 3.7.0 (중복 0건) / Owner 지정: ADAS기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00163 · 3.7.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "ADAS기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001276-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-03-23 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-001277",
    "featureId": "FEAT-00163",
    "version": "3.7.0",
    "country": "KR",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-ADAS-0603 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-ADAS-0603"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001277-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-03-28 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-001278",
    "featureId": "FEAT-00163",
    "version": "3.7.0",
    "country": "KR",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: KR · GN7 · Calligraphy·UPG-VC F111A312011 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "KR · GN7 · Calligraphy",
          "UPG-VC F111A312011"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001278-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-04-02 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-001279",
    "featureId": "FEAT-00163",
    "version": "3.7.0",
    "country": "KR",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Signal (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Signal"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001279-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-04-07 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-001280",
    "featureId": "FEAT-00163",
    "version": "3.7.0",
    "country": "KR",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-001280-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-001280-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000410·FUNC-000411·SW-LKA-APP 3.7.2·SW-ADAS-FW 11.0.1 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-001280-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-001280-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000410",
          "FUNC-000411",
          "SW-LKA-APP 3.7.2",
          "SW-ADAS-FW 11.0.1"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001280-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-04-12 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-001281",
    "featureId": "FEAT-00163",
    "version": "3.7.0",
    "country": "KR",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-001281-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000410·FUNC-000411 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-001281-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000410",
          "FUNC-000411"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001281-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-04-17 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-001282",
    "featureId": "FEAT-00163",
    "version": "3.7.0",
    "country": "KR",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL C·SAMPLE-EV-001282-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-001282-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL C",
          "SAMPLE-EV-001282-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-001282-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001282-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-04-22 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-001283",
    "featureId": "FEAT-00163",
    "version": "3.7.0",
    "country": "KR",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: KR · GN7 · Calligraphy (적합) / 무결성·복구 확인: SAMPLE-EV-001283-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "KR · GN7 · Calligraphy",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-001283-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001283-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-04-27 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-001284",
    "featureId": "FEAT-00163",
    "version": "3.7.0",
    "country": "KR",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-001284-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-001284-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001284-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-05-02 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-001285",
    "featureId": "FEAT-00163",
    "version": "3.8.0",
    "country": "KR",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00163 · 3.8.0 (중복 0건) / Owner 지정: ADAS기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00163 · 3.8.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "ADAS기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001285-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-03-24 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-001286",
    "featureId": "FEAT-00163",
    "version": "3.8.0",
    "country": "KR",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-ADAS-0603 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-ADAS-0603"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001286-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-03-29 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-001287",
    "featureId": "FEAT-00163",
    "version": "3.8.0",
    "country": "KR",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: KR · GN7 · Calligraphy·UPG-VC F111A312011 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "KR · GN7 · Calligraphy",
          "UPG-VC F111A312011"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001287-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-04-03 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-001288",
    "featureId": "FEAT-00163",
    "version": "3.8.0",
    "country": "KR",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Signal (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Signal"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001288-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-04-08 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-001289",
    "featureId": "FEAT-00163",
    "version": "3.8.0",
    "country": "KR",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-001289-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-001289-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000412·FUNC-000411·SW-LKA-APP 3.8.0·SW-ADAS-FW 11.0.1 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-001289-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-001289-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000412",
          "FUNC-000411",
          "SW-LKA-APP 3.8.0",
          "SW-ADAS-FW 11.0.1"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001289-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-04-13 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-001290",
    "featureId": "FEAT-00163",
    "version": "3.8.0",
    "country": "KR",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-001290-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000412·FUNC-000411 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-001290-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000412",
          "FUNC-000411"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001290-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-04-18 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-001291",
    "featureId": "FEAT-00163",
    "version": "3.8.0",
    "country": "KR",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL C·SAMPLE-EV-001291-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-001291-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL C",
          "SAMPLE-EV-001291-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-001291-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001291-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-04-23 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-001292",
    "featureId": "FEAT-00163",
    "version": "3.8.0",
    "country": "KR",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: KR · GN7 · Calligraphy (적합) / 무결성·복구 확인: SAMPLE-EV-001292-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "KR · GN7 · Calligraphy",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-001292-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001292-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-04-28 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-001293",
    "featureId": "FEAT-00163",
    "version": "3.8.0",
    "country": "KR",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-001293-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-001293-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001293-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-05-03 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-001386",
    "featureId": "FEAT-00175",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00175 · 1.0.0 (중복 0건) / Owner 지정: UX기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00175 · 1.0.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "UX기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001386-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-04-06 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G2-001387",
    "featureId": "FEAT-00175",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-HMI-1601 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-HMI-1601"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001387-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-04-11 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G3-001388",
    "featureId": "FEAT-00175",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: EU · MX5 · Premium·UPG-VC F211A215015 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "EU · MX5 · Premium",
          "UPG-VC F211A215015"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001388-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-04-16 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G1-001389",
    "featureId": "FEAT-00176",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00176 · 1.0.0 (중복 0건) / Owner 지정: UX기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00176 · 1.0.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "UX기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001389-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-04-07 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G2-001390",
    "featureId": "FEAT-00176",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-HMI-1601 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-HMI-1601"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001390-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-04-12 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G3-001391",
    "featureId": "FEAT-00176",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: EU · MX5 · Prestige·UPG-VC F211A215016 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "EU · MX5 · Prestige",
          "UPG-VC F211A215016"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001391-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-04-17 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G1-001392",
    "featureId": "FEAT-00177",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00177 · 1.0.0 (중복 0건) / Owner 지정: UX기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00177 · 1.0.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "UX기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001392-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-04-08 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G2-001393",
    "featureId": "FEAT-00177",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-HMI-1601 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-HMI-1601"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001393-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-04-13 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G3-001394",
    "featureId": "FEAT-00177",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: EU · MX5 · Exclusive·UPG-VC F211A215017 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "EU · MX5 · Exclusive",
          "UPG-VC F211A215017"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001394-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-04-18 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G1-001395",
    "featureId": "FEAT-00178",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00178 · 1.0.0 (중복 0건) / Owner 지정: UX기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00178 · 1.0.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "UX기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001395-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-04-09 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G2-001396",
    "featureId": "FEAT-00178",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-HMI-1601 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-HMI-1601"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001396-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-04-14 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G3-001397",
    "featureId": "FEAT-00178",
    "version": "1.0.0",
    "country": "EU",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: EU · MX5 · Signature·UPG-VC F211A215018 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "EU · MX5 · Signature",
          "UPG-VC F211A215018"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001397-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-04-19 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "DEVELOPING",
    "transitionNote": "현재 DEVELOPING. G1~G3 PASS 완료; G4~G7 검증 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G1-001401",
    "featureId": "FEAT-00181",
    "version": "1.1.0",
    "country": "KR",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00181 · 1.1.0 (중복 0건) / Owner 지정: Driving성능팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00181 · 1.1.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "Driving성능팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001401-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-04-11 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "APPROVED",
    "transitionNote": "현재 APPROVED. G1~G3 PASS 완료; 구현 진행과 G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G2-001402",
    "featureId": "FEAT-00181",
    "version": "1.1.0",
    "country": "KR",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-CHS-1401 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-CHS-1401"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001402-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-04-16 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "APPROVED",
    "transitionNote": "현재 APPROVED. G1~G3 PASS 완료; 구현 진행과 G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G3-001403",
    "featureId": "FEAT-00181",
    "version": "1.1.0",
    "country": "KR",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: KR · NX4 PE · Premium·UPG-VC F511A221003 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "KR · NX4 PE · Premium",
          "UPG-VC F511A221003"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001403-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-04-21 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "APPROVED",
    "transitionNote": "현재 APPROVED. G1~G3 PASS 완료; 구현 진행과 G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G1-001404",
    "featureId": "FEAT-00182",
    "version": "1.1.0",
    "country": "EU",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00182 · 1.1.0 (중복 0건) / Owner 지정: Driving성능팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00182 · 1.1.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "Driving성능팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001404-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-04-12 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "APPROVED",
    "transitionNote": "현재 APPROVED. G1~G3 PASS 완료; 구현 진행과 G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G2-001405",
    "featureId": "FEAT-00182",
    "version": "1.1.0",
    "country": "EU",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-CHS-1401 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-CHS-1401"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001405-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-04-17 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "APPROVED",
    "transitionNote": "현재 APPROVED. G1~G3 PASS 완료; 구현 진행과 G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G3-001406",
    "featureId": "FEAT-00182",
    "version": "1.1.0",
    "country": "EU",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: EU · NX4 PE · Ultimate·UPG-VC F511A221004 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "EU · NX4 PE · Ultimate",
          "UPG-VC F511A221004"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001406-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-04-22 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "APPROVED",
    "transitionNote": "현재 APPROVED. G1~G3 PASS 완료; 구현 진행과 G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G1-001407",
    "featureId": "FEAT-00183",
    "version": "5.4.2",
    "country": "US",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00183 · 5.4.2 (중복 0건) / Owner 지정: ADAS기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00183 · 5.4.2",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "ADAS기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001407-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-04-13 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-001408",
    "featureId": "FEAT-00183",
    "version": "5.4.2",
    "country": "US",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-ADAS-0501 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-ADAS-0501"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001408-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-04-18 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-001409",
    "featureId": "FEAT-00183",
    "version": "5.4.2",
    "country": "US",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: US · NX4 PE · Limited·UPG-VC F111A212013 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "US · NX4 PE · Limited",
          "UPG-VC F111A212013"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001409-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-04-23 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-001410",
    "featureId": "FEAT-00183",
    "version": "5.4.2",
    "country": "US",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Signal (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Signal"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001410-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-04-28 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-001411",
    "featureId": "FEAT-00183",
    "version": "5.4.2",
    "country": "US",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-001411-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-001411-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000456·FUNC-000457·SW-SCC-APP 5.4.4·SW-RADAR-SVC 4.2.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-001411-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-001411-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000456",
          "FUNC-000457",
          "SW-SCC-APP 5.4.4",
          "SW-RADAR-SVC 4.2.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001411-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-05-03 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-001412",
    "featureId": "FEAT-00183",
    "version": "5.4.2",
    "country": "US",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-001412-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000456·FUNC-000457 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-001412-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000456",
          "FUNC-000457"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001412-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-05-08 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-001413",
    "featureId": "FEAT-00183",
    "version": "5.4.2",
    "country": "US",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL C·SAMPLE-EV-001413-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-001413-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL C",
          "SAMPLE-EV-001413-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-001413-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001413-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-05-13 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-001414",
    "featureId": "FEAT-00183",
    "version": "5.4.2",
    "country": "US",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: US · NX4 PE · Limited (적합) / 무결성·복구 확인: SAMPLE-EV-001414-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "US · NX4 PE · Limited",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-001414-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001414-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-05-18 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-001415",
    "featureId": "FEAT-00183",
    "version": "5.4.2",
    "country": "US",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-001415-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-001415-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001415-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-05-23 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-001416",
    "featureId": "FEAT-00183",
    "version": "5.5.0",
    "country": "US",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00183 · 5.5.0 (중복 0건) / Owner 지정: ADAS기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00183 · 5.5.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "ADAS기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001416-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-04-14 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-001417",
    "featureId": "FEAT-00183",
    "version": "5.5.0",
    "country": "US",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-ADAS-0501 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-ADAS-0501"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001417-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-04-19 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-001418",
    "featureId": "FEAT-00183",
    "version": "5.5.0",
    "country": "US",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: US · NX4 PE · Limited·UPG-VC F111A212013 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "US · NX4 PE · Limited",
          "UPG-VC F111A212013"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001418-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-04-24 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-001419",
    "featureId": "FEAT-00183",
    "version": "5.5.0",
    "country": "US",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Signal (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Signal"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001419-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-04-29 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-001420",
    "featureId": "FEAT-00183",
    "version": "5.5.0",
    "country": "US",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-001420-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-001420-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000458·FUNC-000457·SW-SCC-APP 5.5.0·SW-RADAR-SVC 4.2.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-001420-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-001420-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000458",
          "FUNC-000457",
          "SW-SCC-APP 5.5.0",
          "SW-RADAR-SVC 4.2.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001420-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-05-04 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-001421",
    "featureId": "FEAT-00183",
    "version": "5.5.0",
    "country": "US",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-001421-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000458·FUNC-000457 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-001421-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000458",
          "FUNC-000457"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001421-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-05-09 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-001422",
    "featureId": "FEAT-00183",
    "version": "5.5.0",
    "country": "US",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL C·SAMPLE-EV-001422-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-001422-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL C",
          "SAMPLE-EV-001422-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-001422-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001422-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-05-14 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-001423",
    "featureId": "FEAT-00183",
    "version": "5.5.0",
    "country": "US",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: US · NX4 PE · Limited (적합) / 무결성·복구 확인: SAMPLE-EV-001423-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "US · NX4 PE · Limited",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-001423-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001423-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-05-19 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-001424",
    "featureId": "FEAT-00183",
    "version": "5.5.0",
    "country": "US",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-001424-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-001424-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001424-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-05-24 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-001425",
    "featureId": "FEAT-00184",
    "version": "1.1.0",
    "country": "US",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00184 · 1.1.0 (중복 0건) / Owner 지정: Driving성능팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00184 · 1.1.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "Driving성능팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001425-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-04-15 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "APPROVED",
    "transitionNote": "현재 APPROVED. G1~G3 PASS 완료; 구현 진행과 G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G2-001426",
    "featureId": "FEAT-00184",
    "version": "1.1.0",
    "country": "US",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-CHS-1401 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-CHS-1401"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001426-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-04-20 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "APPROVED",
    "transitionNote": "현재 APPROVED. G1~G3 PASS 완료; 구현 진행과 G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G3-001427",
    "featureId": "FEAT-00184",
    "version": "1.1.0",
    "country": "US",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: US · NX4 PE · Limited·UPG-VC F511A221005 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "US · NX4 PE · Limited",
          "UPG-VC F511A221005"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001427-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-04-25 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "APPROVED",
    "transitionNote": "현재 APPROVED. G1~G3 PASS 완료; 구현 진행과 G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G1-001428",
    "featureId": "FEAT-00185",
    "version": "5.4.2",
    "country": "AU",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00185 · 5.4.2 (중복 0건) / Owner 지정: ADAS기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00185 · 5.4.2",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "ADAS기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001428-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-04-16 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-001429",
    "featureId": "FEAT-00185",
    "version": "5.4.2",
    "country": "AU",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-ADAS-0501 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-ADAS-0501"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001429-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-04-21 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-001430",
    "featureId": "FEAT-00185",
    "version": "5.4.2",
    "country": "AU",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: AU · NX4 PE · Highlander·UPG-VC F111A212014 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "AU · NX4 PE · Highlander",
          "UPG-VC F111A212014"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001430-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-04-26 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-001431",
    "featureId": "FEAT-00185",
    "version": "5.4.2",
    "country": "AU",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Signal (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Signal"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001431-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-05-01 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-001432",
    "featureId": "FEAT-00185",
    "version": "5.4.2",
    "country": "AU",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-001432-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-001432-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000462·FUNC-000463·SW-SCC-APP 5.4.4·SW-RADAR-SVC 4.2.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-001432-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-001432-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000462",
          "FUNC-000463",
          "SW-SCC-APP 5.4.4",
          "SW-RADAR-SVC 4.2.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001432-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-05-06 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-001433",
    "featureId": "FEAT-00185",
    "version": "5.4.2",
    "country": "AU",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-001433-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000462·FUNC-000463 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-001433-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000462",
          "FUNC-000463"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001433-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-05-11 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-001434",
    "featureId": "FEAT-00185",
    "version": "5.4.2",
    "country": "AU",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL C·SAMPLE-EV-001434-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-001434-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL C",
          "SAMPLE-EV-001434-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-001434-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001434-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-05-16 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-001435",
    "featureId": "FEAT-00185",
    "version": "5.4.2",
    "country": "AU",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: AU · NX4 PE · Highlander (적합) / 무결성·복구 확인: SAMPLE-EV-001435-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "AU · NX4 PE · Highlander",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-001435-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001435-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-05-21 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-001436",
    "featureId": "FEAT-00185",
    "version": "5.4.2",
    "country": "AU",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-001436-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-001436-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001436-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-05-26 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-001437",
    "featureId": "FEAT-00185",
    "version": "5.5.0",
    "country": "AU",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00185 · 5.5.0 (중복 0건) / Owner 지정: ADAS기획팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00185 · 5.5.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "ADAS기획팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001437-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-04-17 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G2-001438",
    "featureId": "FEAT-00185",
    "version": "5.5.0",
    "country": "AU",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-ADAS-0501 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-ADAS-0501"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001438-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-04-22 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G3-001439",
    "featureId": "FEAT-00185",
    "version": "5.5.0",
    "country": "AU",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: AU · NX4 PE · Highlander·UPG-VC F111A212014 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "AU · NX4 PE · Highlander",
          "UPG-VC F111A212014"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001439-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-04-27 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G4-001440",
    "featureId": "FEAT-00185",
    "version": "5.5.0",
    "country": "AU",
    "gateId": "G4",
    "gateName": "Control Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비: Flag·Signal (2종 설정 완료)",
    "basisItems": [
      {
        "criterion": "모든 Control Point에 안전 기본값과 차단·복구 수단 준비",
        "values": [
          "Flag",
          "Signal"
        ],
        "kind": "chip",
        "pass": "2종 설정 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001440-CONTROL-MAP",
    "judgeRole": "제어 통합 책임자",
    "judgedAt": "2026-05-02 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G5-001441",
    "featureId": "FEAT-00185",
    "version": "5.5.0",
    "country": "AU",
    "gateId": "G5",
    "gateName": "Verification Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "시험 증거 최소 1건: SAMPLE-EV-001441-TEST-RESULT (확인) / 필수 Test Case 누락 없음: SAMPLE-EV-001441-TEST-RESULT (확인) / HW/SW 형상 일치: FUNC-000464·FUNC-000463·SW-SCC-APP 5.5.0·SW-RADAR-SVC 4.2.0 (일치)",
    "basisItems": [
      {
        "criterion": "시험 증거 최소 1건",
        "values": [
          "SAMPLE-EV-001441-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "필수 Test Case 누락 없음",
        "values": [
          "SAMPLE-EV-001441-TEST-RESULT"
        ],
        "kind": "ref",
        "pass": "확인"
      },
      {
        "criterion": "HW/SW 형상 일치",
        "values": [
          "FUNC-000464",
          "FUNC-000463",
          "SW-SCC-APP 5.5.0",
          "SW-RADAR-SVC 4.2.0"
        ],
        "kind": "chip",
        "pass": "일치"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001441-TEST-RESULT",
    "judgeRole": "검증시험 책임자",
    "judgedAt": "2026-05-07 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G6-001442",
    "featureId": "FEAT-00185",
    "version": "5.5.0",
    "country": "AU",
    "gateId": "G6",
    "gateName": "Supplier Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "SBOM 제출: SAMPLE-EV-001442-SUPPLIER-ACCEPT (제출) / Function ID 매핑 100%: FUNC-000464·FUNC-000463 (2/2건)",
    "basisItems": [
      {
        "criterion": "SBOM 제출",
        "values": [
          "SAMPLE-EV-001442-SUPPLIER-ACCEPT"
        ],
        "kind": "ref",
        "pass": "제출"
      },
      {
        "criterion": "Function ID 매핑 100%",
        "values": [
          "FUNC-000464",
          "FUNC-000463"
        ],
        "kind": "chip",
        "pass": "2/2건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001442-SUPPLIER-ACCEPT",
    "judgeRole": "협력사 품질 승인자",
    "judgedAt": "2026-05-12 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G7-001443",
    "featureId": "FEAT-00185",
    "version": "5.5.0",
    "country": "AU",
    "gateId": "G7",
    "gateName": "Safety/Security Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "등급별 필수 검증 완료: ASIL C·SAMPLE-EV-001443-SAFETY-SECURITY (완료) / 안전·보안 검토 근거: SAMPLE-EV-001443-SAFETY-SECURITY (확인)",
    "basisItems": [
      {
        "criterion": "등급별 필수 검증 완료",
        "values": [
          "ASIL C",
          "SAMPLE-EV-001443-SAFETY-SECURITY"
        ],
        "kind": "chip",
        "pass": "완료"
      },
      {
        "criterion": "안전·보안 검토 근거",
        "values": [
          "SAMPLE-EV-001443-SAFETY-SECURITY"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001443-SAFETY-SECURITY",
    "judgeRole": "기능안전·보안 승인자",
    "judgedAt": "2026-05-17 09:00 KST",
    "gateLifecycle": "DEVELOPING",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G8-001444",
    "featureId": "FEAT-00185",
    "version": "5.5.0",
    "country": "AU",
    "gateId": "G8",
    "gateName": "OTA Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 적합: AU · NX4 PE · Highlander (적합) / 무결성·복구 확인: SAMPLE-EV-001444-OTA-READINESS (확인)",
    "basisItems": [
      {
        "criterion": "대상 적합",
        "value": "AU · NX4 PE · Highlander",
        "pass": "적합"
      },
      {
        "criterion": "무결성·복구 확인",
        "values": [
          "SAMPLE-EV-001444-OTA-READINESS"
        ],
        "kind": "ref",
        "pass": "확인"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001444-OTA-READINESS",
    "judgeRole": "OTA 릴리스 승인자",
    "judgedAt": "2026-05-22 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G9-001445",
    "featureId": "FEAT-00185",
    "version": "5.5.0",
    "country": "AU",
    "gateId": "G9",
    "gateName": "Operations Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "감사 기록 완결성과 운영 대응 준비: SAMPLE-EV-001445-OPS-READINESS (준비 완료)",
    "basisItems": [
      {
        "criterion": "감사 기록 완결성과 운영 대응 준비",
        "values": [
          "SAMPLE-EV-001445-OPS-READINESS"
        ],
        "kind": "ref",
        "pass": "준비 완료"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001445-OPS-READINESS",
    "judgeRole": "운영 출시 승인자",
    "judgedAt": "2026-05-27 09:00 KST",
    "gateLifecycle": "VERIFIED",
    "featureLifecycle": "RELEASED",
    "transitionNote": "현재 RELEASED. G1~G9 PASS에 따른 출시 전이 완료."
  },
  {
    "id": "SIM-G1-001446",
    "featureId": "FEAT-00186",
    "version": "1.1.0",
    "country": "AU",
    "gateId": "G1",
    "gateName": "Feature Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "Feature ID + Version 유일: FEAT-00186 · 1.1.0 (중복 0건) / Owner 지정: Driving성능팀 (지정 완료) / 필수 속성 입력 완료: 명칭·설명·Requirement·국가·차종·트림·Owner·ASIL (8/8건)",
    "basisItems": [
      {
        "criterion": "Feature ID + Version 유일",
        "value": "FEAT-00186 · 1.1.0",
        "pass": "중복 0건"
      },
      {
        "criterion": "Owner 지정",
        "value": "Driving성능팀",
        "pass": "지정 완료"
      },
      {
        "criterion": "필수 속성 입력 완료",
        "value": "명칭·설명·Requirement·국가·차종·트림·Owner·ASIL",
        "pass": "8/8건"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001446-FEATURE-DEFINE",
    "judgeRole": "Feature 정의 승인자",
    "judgedAt": "2026-04-18 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "APPROVED",
    "transitionNote": "현재 APPROVED. G1~G3 PASS 완료; 구현 진행과 G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G2-001447",
    "featureId": "FEAT-00186",
    "version": "1.1.0",
    "country": "AU",
    "gateId": "G2",
    "gateName": "Requirement Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "유효한 상위 요구사항 최소 1건 연결: REQ-CHS-1401 (1건 연결)",
    "basisItems": [
      {
        "criterion": "유효한 상위 요구사항 최소 1건 연결",
        "values": [
          "REQ-CHS-1401"
        ],
        "kind": "requirement",
        "pass": "1건 연결"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001447-REQ-TRACE",
    "judgeRole": "요구사항 검토 책임자",
    "judgedAt": "2026-04-23 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "APPROVED",
    "transitionNote": "현재 APPROVED. G1~G3 PASS 완료; 구현 진행과 G4~G7 완료 후 VERIFIED 전이 가능."
  },
  {
    "id": "SIM-G3-001448",
    "featureId": "FEAT-00186",
    "version": "1.1.0",
    "country": "AU",
    "gateId": "G3",
    "gateName": "Variant Gate",
    "inputResult": "PASS",
    "result": "PASS",
    "basis": "대상 차량 사양이 적용 가능한 사양 범위에 포함: AU · NX4 PE · Highlander·UPG-VC F511A221006 (범위 포함)",
    "basisItems": [
      {
        "criterion": "대상 차량 사양이 적용 가능한 사양 범위에 포함",
        "values": [
          "AU · NX4 PE · Highlander",
          "UPG-VC F511A221006"
        ],
        "kind": "chip",
        "pass": "범위 포함"
      }
    ],
    "evidenceRef": "SAMPLE-EV-001448-VARIANT-CHECK",
    "judgeRole": "차량 사양 승인자",
    "judgedAt": "2026-04-28 09:00 KST",
    "gateLifecycle": "PROPOSED",
    "featureLifecycle": "APPROVED",
    "transitionNote": "현재 APPROVED. G1~G3 PASS 완료; 구현 진행과 G4~G7 완료 후 VERIFIED 전이 가능."
  }
]
