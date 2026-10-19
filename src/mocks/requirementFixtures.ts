import type { Requirement } from '../domain/requirement'

// Mock ALM의 요구사항. ID는 데이터셋 v0.81 Feature Registry의 Requirement ID 20건이다(모두 APPROVED).
// 데이터셋에는 요구사항 제목·상태가 없어, 제목은 그 ID를 쓰는 Feature의 설명을 바탕으로 붙인 시연용 값이고, 담당자·수정일도 시연용 값이다.
// 마지막 2건(REQ-CARE-2300, REQ-CARE-2302)은 데이터셋에 없는 시연용 요구로, 승인되지 않은 요구는 연결할 수 없다는 것을 보여 준다.
export const almRequirements: Requirement[] = [
  { id: 'REQ-PARK-0101', title: '차량 외부에서 원격으로 전·후진 주차 제어', status: 'APPROVED', assignee: '이수진', updated: '2026-08-12' },
  { id: 'REQ-SAFE-0204', title: '저속 주차 중 장애물 충돌 위험 경고 및 제동 보조', status: 'APPROVED', assignee: '이수진', updated: '2026-08-19' },
  { id: 'REQ-VIS-0311', title: '차량 주변 360도 영상 제공', status: 'APPROVED', assignee: '이수진', updated: '2026-08-26' },
  { id: 'REQ-ADAS-0402', title: '고속도로 차로·차간 거리 유지 주행 보조', status: 'APPROVED', assignee: '최민호', updated: '2026-09-02' },
  { id: 'REQ-ADAS-0501', title: '선행 차량과 설정 거리 및 속도 유지', status: 'APPROVED', assignee: '최민호', updated: '2026-09-09' },
  { id: 'REQ-ADAS-0603', title: '주행 차로 이탈 방지 조향 보조', status: 'APPROVED', assignee: '최민호', updated: '2026-09-16' },
  { id: 'REQ-EV-1001', title: '차량 배터리 전원을 외부 기기에 공급', status: 'APPROVED', assignee: '정하늘', updated: '2026-09-23' },
  { id: 'REQ-DMS-1201', title: '운전자 졸음·부주의 상태 감지 및 경고', status: 'APPROVED', assignee: '최민호', updated: '2026-09-30' },
  { id: 'REQ-KEY-1301', title: '스마트폰으로 차량 출입 및 시동', status: 'APPROVED', assignee: '정하늘', updated: '2026-08-12' },
  { id: 'REQ-CHS-1401', title: '구동륜 좌우 토크 배분으로 접지력 확보', status: 'APPROVED', assignee: '한지훈', updated: '2026-08-19' },
  { id: 'REQ-HVAC-1501', title: '탑승 예측 기반 실내 온도 사전 조절', status: 'APPROVED', assignee: '정하늘', updated: '2026-08-26' },
  { id: 'REQ-HMI-1601', title: '전방 도로 위에 증강현실 경로 안내 표시', status: 'APPROVED', assignee: '오세영', updated: '2026-09-02' },
  { id: 'REQ-ISA-1701', title: '도로 제한 속도 인식 및 속도 제한 보조', status: 'APPROVED', assignee: '최민호', updated: '2026-09-09' },
  { id: 'REQ-RSE-1901', title: '후석 디스플레이 미디어 재생', status: 'APPROVED', assignee: '오세영', updated: '2026-09-16' },
  { id: 'REQ-RST-2001', title: '원격으로 차량 시동 및 공조 작동', status: 'APPROVED', assignee: '정하늘', updated: '2026-09-23' },
  { id: 'REQ-SNOW-2101', title: '눈길 주행 시 구동력·변속 특성 조정', status: 'APPROVED', assignee: '한지훈', updated: '2026-09-30' },
  { id: 'REQ-BAT-2201', title: '급속충전 전 배터리 온도 사전 조절', status: 'APPROVED', assignee: '정하늘', updated: '2026-08-12' },
  { id: 'REQ-CARE-2301', title: '전방 차량과의 안전거리 단계별 판정 및 안내', status: 'APPROVED', assignee: '김도윤', updated: '2026-08-19' },
  { id: 'REQ-CARE-2401', title: '급격한 가속 페달 조작 시 가속 완화', status: 'APPROVED', assignee: '김도윤', updated: '2026-08-26' },
  { id: 'REQ-CARE-2501', title: '고속도로 IC·JC 진입·진출 경로와 차선 사전 안내', status: 'APPROVED', assignee: '김도윤', updated: '2026-09-02' },
  { id: 'REQ-CARE-2300', title: '전방 차량 근접 경고(이전 요구)', status: 'OBSOLETE', assignee: '김도윤', updated: '2026-07-21' },
  { id: 'REQ-CARE-2302', title: '전방 안전거리 위험 단계 자동 감속', status: 'IN REVIEW', assignee: '김도윤', updated: '2026-10-17' },
]
