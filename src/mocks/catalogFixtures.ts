import { NEW_CATALOG_LIFECYCLE, NEW_CATALOG_VERSION, type Catalog, type Feature } from '../domain/catalog'
import { withSalesFixture } from './catalogSalesFixtures'

// Source: Feature_Catalog_BOM_DATASET_v0.81.xlsx / Feature_Catalog, BOM_Item (scripts/generate_mock_fixtures.py로 생성)
// 구성 Feature는 구성 Baseline ID로 BOM_Item에서 조회했다.
// Demo에서 직접 등록하는 상품(Beginner Care Pass [1일 체험])과 Feature(전방 안전거리 3단계)는 예시에서 제외했다.
// 시나리오 v0.81 Scene 1B Step 2의 대상 ID. 시연 중 처음 등록하는 상품(Beginner Care Pass [1일 체험])이 받는다.
export const DEMO_CATALOG_ID = 'CAT-00064'

export const availableFeatures: Feature[] = [
  {
    "id": "FEAT-00001",
    "name": "원격 스마트 주차 보조",
    "description": "차량 외부에서 전·후진 주차를 제어하고, 원격 조작 입력 해제 시 차량 정지 조건을 명시",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "2.2.0",
    "lifecycle": "VERIFIED",
    "owner": "Parking기획팀",
    "tags": [
      "parking",
      "remote-control",
      "input-release-stop"
    ],
    "controlPoints": [
      "Flag",
      "Parameter",
      "Signal"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00002"
      },
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00144"
      }
    ]
  },
  {
    "id": "FEAT-00002",
    "name": "주차 충돌방지 보조",
    "description": "주차 중 장애물 충돌 위험 시 제동을 지원하며, 장애물 감지 신뢰도 저하 시 경고·제동 제한 조건을 명시",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "1.6.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "parking",
      "safety",
      "sensor-confidence"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00003",
    "name": "서라운드 뷰 모니터",
    "description": "차량 주변 360도 영상을 운전자에게 제공하고, 저속 주차 중 화면 전환 조건을 명시",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Inspiration",
    "version": "3.3.0",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision",
      "low-speed-view"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00004",
    "name": "고속도로 주행 보조 2",
    "description": "고속도로에서 차간거리·차로·차선변경을 보조하며, 차로변경 실행 전 운전자 확인 조건을 명시",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Calligraphy",
    "version": "4.1.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "highway",
      "driver-confirmation"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00084"
      },
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00163"
      }
    ]
  },
  {
    "id": "FEAT-00005",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도를 유지하며, 정지 후 재출발 시 운전자 확인 조건을 명시",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Premium",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control",
      "restart-confirmation"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00008",
    "name": "실외 V2L 전원 공급",
    "description": "구동 배터리 전력을 외부 기기에 공급",
    "country": "KR",
    "vehicleModel": "NE PE",
    "trim": "Prestige",
    "version": "3.0.0",
    "lifecycle": "APPROVED",
    "owner": "EV기획팀",
    "tags": [
      "energy",
      "v2l"
    ],
    "controlPoints": [],
    "relations": []
  },
  {
    "id": "FEAT-00010",
    "name": "운전자 모니터링 시스템",
    "description": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "2.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "Cabin안전기획팀",
    "tags": [
      "safety",
      "driver-monitoring"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00015"
      }
    ]
  },
  {
    "id": "FEAT-00011",
    "name": "스마트폰 디지털 키",
    "description": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "country": "US",
    "vehicleModel": "CT2",
    "trim": "Limited",
    "version": "1.3.0",
    "lifecycle": "DEVELOPING",
    "owner": "Digital Key기획팀",
    "tags": [
      "body",
      "digital-key"
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00012",
    "name": "전자식 차동 제한 제어",
    "description": "노면과 주행 모드에 따라 좌우 구동 토크를 배분",
    "country": "CA",
    "vehicleModel": "EV5",
    "trim": "AWD GT",
    "version": "1.1.0",
    "lifecycle": "APPROVED",
    "owner": "Driving성능팀",
    "tags": [
      "chassis",
      "handling"
    ],
    "controlPoints": [],
    "relations": []
  },
  {
    "id": "FEAT-00014",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "country": "JP",
    "vehicleModel": "GN8",
    "trim": "Executive",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00015",
    "name": "지능형 속도 제한 보조",
    "description": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "1.2.0",
    "lifecycle": "DEVELOPING",
    "owner": "Regulation기획팀",
    "tags": [
      "adas",
      "speed-assist"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00175"
      }
    ]
  },
  {
    "id": "FEAT-00017",
    "name": "후석 엔터테인먼트 Gen1",
    "description": "구형 후석 디스플레이에 로컬 미디어와 미러링 제공",
    "country": "US",
    "vehicleModel": "LX2",
    "trim": "Limited",
    "version": "2.5.0",
    "lifecycle": "DEPRECATED",
    "owner": "Infotainment상품팀",
    "tags": [
      "ivi",
      "rear-seat",
      "entertainment"
    ],
    "controlPoints": [
      "Flag"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00018",
    "name": "레거시 원격 시동 Gen1",
    "description": "3G 기반 구형 원격 시동 서비스로 통신망 종료에 따라 폐기",
    "country": "US",
    "vehicleModel": "DM",
    "trim": "Premium",
    "version": "1.8.4",
    "lifecycle": "RETIRED",
    "owner": "Legacy Service팀",
    "tags": [
      "body",
      "remote-start"
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00187",
    "name": "급가속 억제",
    "description": "가속페달을 급격하게 밟아도 구동 토크와 가속도 상승을 완만하게 조절",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "차량제어상품기획팀",
    "tags": [
      "adas",
      "acceleration-control"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": [
      {
        "type": "EXCLUDES",
        "targetFeatureId": "FEAT-00181"
      }
    ]
  },
  {
    "id": "FEAT-00188",
    "name": "IC·JC 경로 사전안내",
    "description": "고속도로 주행 중 전방 IC·JC 진입·진출 방향, 남은 거리와 필요한 차선을 실제 차선 형태로 IVI에 사전 안내",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "IVI상품기획팀",
    "tags": [
      "navigation",
      "lane-guidance"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00025",
    "name": "전방 안전거리 확대",
    "description": "전방 차량과의 목표 차간거리를 기존보다 크게 설정하고 주행 중 해당 거리를 유지하도록 속도를 조절",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS상품기획팀",
    "tags": [
      "adas",
      "distance-control"
    ],
    "controlPoints": [
      "Signal",
      "Parameter"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00150"
      }
    ]
  },
  {
    "id": "FEAT-00026",
    "name": "급가속 억제",
    "description": "가속페달을 급격하게 밟아도 구동 토크와 가속도 상승을 완만하게 조절",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "차량제어상품기획팀",
    "tags": [
      "adas",
      "acceleration-control"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": [
      {
        "type": "EXCLUDES",
        "targetFeatureId": "FEAT-00182"
      }
    ]
  },
  {
    "id": "FEAT-00027",
    "name": "고속도로 IC·JC 상세 안내",
    "description": "고속도로 주행 중 전방 IC·JC 정보, 진행 방향, 확대 지도 및 권장 차로를 IVI에 상세 표시",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "IVI상품기획팀",
    "tags": [
      "navigation",
      "lane-guidance"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00028",
    "name": "전방 안전거리 확대",
    "description": "전방 차량과의 목표 차간거리를 기존보다 크게 설정하고 주행 중 해당 거리를 유지하도록 속도를 조절",
    "country": "US",
    "vehicleModel": "NX4 PE",
    "trim": "Limited",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS상품기획팀",
    "tags": [
      "adas",
      "distance-control"
    ],
    "controlPoints": [
      "Signal",
      "Parameter"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00183"
      }
    ]
  },
  {
    "id": "FEAT-00029",
    "name": "급가속 억제",
    "description": "가속페달을 급격하게 밟아도 구동 토크와 가속도 상승을 완만하게 조절",
    "country": "US",
    "vehicleModel": "NX4 PE",
    "trim": "Limited",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "차량제어상품기획팀",
    "tags": [
      "adas",
      "acceleration-control"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": [
      {
        "type": "EXCLUDES",
        "targetFeatureId": "FEAT-00184"
      }
    ]
  },
  {
    "id": "FEAT-00030",
    "name": "고속도로 IC·JC 상세 안내",
    "description": "고속도로 주행 중 전방 IC·JC 정보, 진행 방향, 확대 지도 및 권장 차로를 IVI에 상세 표시",
    "country": "US",
    "vehicleModel": "NX4 PE",
    "trim": "Limited",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "IVI상품기획팀",
    "tags": [
      "navigation",
      "lane-guidance"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00031",
    "name": "전방 안전거리 확대",
    "description": "전방 차량과의 목표 차간거리를 기존보다 크게 설정하고 주행 중 해당 거리를 유지하도록 속도를 조절",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Highlander",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS상품기획팀",
    "tags": [
      "adas",
      "distance-control"
    ],
    "controlPoints": [
      "Signal",
      "Parameter"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00185"
      }
    ]
  },
  {
    "id": "FEAT-00032",
    "name": "급가속 억제",
    "description": "가속페달을 급격하게 밟아도 구동 토크와 가속도 상승을 완만하게 조절",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Highlander",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "차량제어상품기획팀",
    "tags": [
      "adas",
      "acceleration-control"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": [
      {
        "type": "EXCLUDES",
        "targetFeatureId": "FEAT-00186"
      }
    ]
  },
  {
    "id": "FEAT-00033",
    "name": "고속도로 IC·JC 상세 안내",
    "description": "고속도로 주행 중 전방 IC·JC 정보, 진행 방향, 확대 지도 및 권장 차로를 IVI에 상세 표시",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Highlander",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "IVI상품기획팀",
    "tags": [
      "navigation",
      "lane-guidance"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00060",
    "name": "운전자 모니터링 시스템",
    "description": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Prestige",
    "version": "2.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "Cabin안전기획팀",
    "tags": [
      "safety",
      "driver-monitoring"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00065"
      }
    ]
  },
  {
    "id": "FEAT-00061",
    "name": "운전자 모니터링 시스템",
    "description": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Exclusive",
    "version": "2.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "Cabin안전기획팀",
    "tags": [
      "safety",
      "driver-monitoring"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00066"
      }
    ]
  },
  {
    "id": "FEAT-00062",
    "name": "운전자 모니터링 시스템",
    "description": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Signature",
    "version": "2.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "Cabin안전기획팀",
    "tags": [
      "safety",
      "driver-monitoring"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00067"
      }
    ]
  },
  {
    "id": "FEAT-00064",
    "name": "스마트폰 디지털 키",
    "description": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "country": "CA",
    "vehicleModel": "CT2",
    "trim": "Limited",
    "version": "1.3.0",
    "lifecycle": "DEVELOPING",
    "owner": "Digital Key기획팀",
    "tags": [
      "body",
      "digital-key"
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00065",
    "name": "지능형 속도 제한 보조",
    "description": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Prestige",
    "version": "1.2.0",
    "lifecycle": "DEVELOPING",
    "owner": "Regulation기획팀",
    "tags": [
      "adas",
      "speed-assist"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00176"
      }
    ]
  },
  {
    "id": "FEAT-00066",
    "name": "지능형 속도 제한 보조",
    "description": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Exclusive",
    "version": "1.2.0",
    "lifecycle": "DEVELOPING",
    "owner": "Regulation기획팀",
    "tags": [
      "adas",
      "speed-assist"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00177"
      }
    ]
  },
  {
    "id": "FEAT-00067",
    "name": "지능형 속도 제한 보조",
    "description": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Signature",
    "version": "1.2.0",
    "lifecycle": "DEVELOPING",
    "owner": "Regulation기획팀",
    "tags": [
      "adas",
      "speed-assist"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00178"
      }
    ]
  },
  {
    "id": "FEAT-00081",
    "name": "후석 엔터테인먼트 Gen1",
    "description": "구형 후석 디스플레이에 로컬 미디어와 미러링 제공",
    "country": "CA",
    "vehicleModel": "LX2",
    "trim": "Limited",
    "version": "2.5.0",
    "lifecycle": "DEPRECATED",
    "owner": "Infotainment상품팀",
    "tags": [
      "ivi",
      "rear-seat",
      "entertainment"
    ],
    "controlPoints": [
      "Flag"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00082",
    "name": "레거시 원격 시동 Gen1",
    "description": "3G 기반 구형 원격 시동 서비스로 통신망 종료에 따라 폐기",
    "country": "CA",
    "vehicleModel": "DM",
    "trim": "Premium",
    "version": "1.8.4",
    "lifecycle": "RETIRED",
    "owner": "Legacy Service팀",
    "tags": [
      "body",
      "remote-start"
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00084",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도를 유지하며, 정지 후 재출발 시 운전자 확인 조건을 명시",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Calligraphy",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control",
      "restart-confirmation"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00097",
    "name": "전자식 차동 제한 제어",
    "description": "노면과 주행 모드에 따라 좌우 구동 토크를 배분",
    "country": "CA",
    "vehicleModel": "EV5",
    "trim": "AWD",
    "version": "1.1.0",
    "lifecycle": "APPROVED",
    "owner": "Driving성능팀",
    "tags": [
      "chassis",
      "handling"
    ],
    "controlPoints": [],
    "relations": []
  },
  {
    "id": "FEAT-00098",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "country": "US",
    "vehicleModel": "CT2",
    "trim": "Limited",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00099",
    "name": "스마트폰 디지털 키",
    "description": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "country": "US",
    "vehicleModel": "CT2",
    "trim": "Executive",
    "version": "1.3.0",
    "lifecycle": "DEVELOPING",
    "owner": "Digital Key기획팀",
    "tags": [
      "body",
      "digital-key"
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00100",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "country": "US",
    "vehicleModel": "CT2",
    "trim": "Executive",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00136",
    "name": "후석 엔터테인먼트 Gen1",
    "description": "구형 후석 디스플레이에 로컬 미디어와 미러링 제공",
    "country": "KR",
    "vehicleModel": "CE1",
    "trim": "Premium",
    "version": "2.5.0",
    "lifecycle": "DEPRECATED",
    "owner": "Infotainment상품팀",
    "tags": [
      "ivi",
      "rear-seat",
      "entertainment"
    ],
    "controlPoints": [
      "Flag"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00137",
    "name": "후석 엔터테인먼트 Gen1",
    "description": "구형 후석 디스플레이에 로컬 미디어와 미러링 제공",
    "country": "US",
    "vehicleModel": "CE1",
    "trim": "Premium",
    "version": "2.5.0",
    "lifecycle": "DEPRECATED",
    "owner": "Infotainment상품팀",
    "tags": [
      "ivi",
      "rear-seat",
      "entertainment"
    ],
    "controlPoints": [
      "Flag"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00144",
    "name": "서라운드 뷰 모니터",
    "description": "차량 주변 360도 영상을 운전자에게 제공하고, 저속 주차 중 화면 전환 조건을 명시",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "3.3.0",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision",
      "low-speed-view"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00145",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도를 유지하며, 정지 후 재출발 시 운전자 확인 조건을 명시",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control",
      "restart-confirmation"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00150",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도를 유지하며, 정지 후 재출발 시 운전자 확인 조건을 명시",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control",
      "restart-confirmation"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00163",
    "name": "차로 유지 보조",
    "description": "차선 이탈을 감지해 조향을 보조하며, 차선 인식 신뢰도 저하 시 보조 해제 조건을 명시",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Calligraphy",
    "version": "3.8.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "lane-assist",
      "confidence-release"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00175",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00176",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Prestige",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00177",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Exclusive",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00178",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Signature",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00181",
    "name": "전자식 차동 제한 제어",
    "description": "노면과 주행 모드에 따라 좌우 구동 토크를 배분",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "1.1.0",
    "lifecycle": "APPROVED",
    "owner": "Driving성능팀",
    "tags": [
      "chassis",
      "handling"
    ],
    "controlPoints": [],
    "relations": []
  },
  {
    "id": "FEAT-00182",
    "name": "전자식 차동 제한 제어",
    "description": "노면과 주행 모드에 따라 좌우 구동 토크를 배분",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "1.1.0",
    "lifecycle": "APPROVED",
    "owner": "Driving성능팀",
    "tags": [
      "chassis",
      "handling"
    ],
    "controlPoints": [],
    "relations": []
  },
  {
    "id": "FEAT-00183",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도를 유지하며, 정지 후 재출발 시 운전자 확인 조건을 명시",
    "country": "US",
    "vehicleModel": "NX4 PE",
    "trim": "Limited",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control",
      "restart-confirmation"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00184",
    "name": "전자식 차동 제한 제어",
    "description": "노면과 주행 모드에 따라 좌우 구동 토크를 배분",
    "country": "US",
    "vehicleModel": "NX4 PE",
    "trim": "Limited",
    "version": "1.1.0",
    "lifecycle": "APPROVED",
    "owner": "Driving성능팀",
    "tags": [
      "chassis",
      "handling"
    ],
    "controlPoints": [],
    "relations": []
  },
  {
    "id": "FEAT-00185",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도를 유지하며, 정지 후 재출발 시 운전자 확인 조건을 명시",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Highlander",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control",
      "restart-confirmation"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00186",
    "name": "전자식 차동 제한 제어",
    "description": "노면과 주행 모드에 따라 좌우 구동 토크를 배분",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Highlander",
    "version": "1.1.0",
    "lifecycle": "APPROVED",
    "owner": "Driving성능팀",
    "tags": [
      "chassis",
      "handling"
    ],
    "controlPoints": [],
    "relations": []
  }
]

const datasetCatalogs: Catalog[] = [
  {
    "id": "CAT-00001",
    "name": "Parking Assist Package",
    "description": "주차 및 저속 충돌방지 기능 패키지",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "3.0.0",
    "tags": [
      "parking",
      "safety"
    ],
    "salesType": "구매",
    "owner": "주차상품기획팀",
    "lifecycle": "DEVELOPING",
    "catalogType": "PACKAGE",
    "validFrom": "2027-01-15",
    "validTo": "2027-12-31",
    "features": [
      {
        "id": "FEAT-00001",
        "name": "원격 스마트 주차 보조",
        "description": "차량 외부에서 전·후진 주차를 제어하고, 원격 조작 입력 해제 시 차량 정지 조건을 명시",
        "country": "KR",
        "vehicleModel": "NX4 PE",
        "trim": "Premium",
        "version": "2.2.0",
        "lifecycle": "VERIFIED",
        "owner": "Parking기획팀",
        "tags": [
          "parking",
          "remote-control",
          "input-release-stop"
        ],
        "controlPoints": [
          "Flag",
          "Parameter",
          "Signal"
        ],
        "relations": [
          {
            "type": "REQUIRES",
            "targetFeatureId": "FEAT-00002"
          },
          {
            "type": "REQUIRES",
            "targetFeatureId": "FEAT-00144"
          }
        ]
      },
      {
        "id": "FEAT-00002",
        "name": "주차 충돌방지 보조",
        "description": "주차 중 장애물 충돌 위험 시 제동을 지원하며, 장애물 감지 신뢰도 저하 시 경고·제동 제한 조건을 명시",
        "country": "KR",
        "vehicleModel": "NX4 PE",
        "trim": "Premium",
        "version": "1.6.0",
        "lifecycle": "RELEASED",
        "owner": "ADAS기획팀",
        "tags": [
          "parking",
          "safety",
          "sensor-confidence"
        ],
        "controlPoints": [
          "Flag",
          "Signal"
        ],
        "relations": []
      },
      {
        "id": "FEAT-00144",
        "name": "서라운드 뷰 모니터",
        "description": "차량 주변 360도 영상을 운전자에게 제공하고, 저속 주차 중 화면 전환 조건을 명시",
        "country": "KR",
        "vehicleModel": "NX4 PE",
        "trim": "Premium",
        "version": "3.3.0",
        "lifecycle": "VERIFIED",
        "owner": "UX기획팀",
        "tags": [
          "parking",
          "vision",
          "low-speed-view"
        ],
        "controlPoints": [
          "Flag",
          "Signal"
        ],
        "relations": []
      }
    ]
  },
  {
    "id": "CAT-00002",
    "name": "Highway Driving Package",
    "description": "고속도로 주행 보조 기능 패키지",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Calligraphy",
    "version": "4.1.0",
    "tags": [
      "adas",
      "highway"
    ],
    "salesType": "구매",
    "owner": "ADAS상품기획팀",
    "lifecycle": "RELEASED",
    "catalogType": "PACKAGE",
    "validFrom": "2026-12-01",
    "validTo": "2027-12-31",
    "features": [
      {
        "id": "FEAT-00004",
        "name": "고속도로 주행 보조 2",
        "description": "고속도로에서 차간거리·차로·차선변경을 보조하며, 차로변경 실행 전 운전자 확인 조건을 명시",
        "country": "KR",
        "vehicleModel": "GN7",
        "trim": "Calligraphy",
        "version": "4.1.0",
        "lifecycle": "RELEASED",
        "owner": "ADAS기획팀",
        "tags": [
          "adas",
          "highway",
          "driver-confirmation"
        ],
        "controlPoints": [
          "Flag",
          "Parameter"
        ],
        "relations": [
          {
            "type": "REQUIRES",
            "targetFeatureId": "FEAT-00084"
          },
          {
            "type": "REQUIRES",
            "targetFeatureId": "FEAT-00163"
          }
        ]
      },
      {
        "id": "FEAT-00084",
        "name": "스마트 크루즈 컨트롤",
        "description": "선행 차량과의 설정 거리 및 속도를 유지하며, 정지 후 재출발 시 운전자 확인 조건을 명시",
        "country": "KR",
        "vehicleModel": "GN7",
        "trim": "Calligraphy",
        "version": "5.5.0",
        "lifecycle": "RELEASED",
        "owner": "ADAS기획팀",
        "tags": [
          "adas",
          "cruise-control",
          "restart-confirmation"
        ],
        "controlPoints": [
          "Flag",
          "Signal"
        ],
        "relations": []
      },
      {
        "id": "FEAT-00163",
        "name": "차로 유지 보조",
        "description": "차선 이탈을 감지해 조향을 보조하며, 차선 인식 신뢰도 저하 시 보조 해제 조건을 명시",
        "country": "KR",
        "vehicleModel": "GN7",
        "trim": "Calligraphy",
        "version": "3.8.0",
        "lifecycle": "RELEASED",
        "owner": "ADAS기획팀",
        "tags": [
          "adas",
          "lane-assist",
          "confidence-release"
        ],
        "controlPoints": [
          "Flag",
          "Signal"
        ],
        "relations": []
      }
    ]
  },
  {
    "id": "CAT-00004",
    "name": "EV Convenience Package",
    "description": "EV 에너지 편의 기능 패키지",
    "country": "KR",
    "vehicleModel": "NE PE",
    "trim": "Prestige",
    "version": "1.0.0",
    "tags": [
      "energy",
      "convenience"
    ],
    "salesType": "구매",
    "owner": "EV상품팀",
    "lifecycle": "DEVELOPING",
    "catalogType": "SINGLE",
    "validFrom": "2027-04-01",
    "validTo": "2027-12-31",
    "features": [
      {
        "id": "FEAT-00008",
        "name": "실외 V2L 전원 공급",
        "description": "구동 배터리 전력을 외부 기기에 공급",
        "country": "KR",
        "vehicleModel": "NE PE",
        "trim": "Prestige",
        "version": "3.0.0",
        "lifecycle": "APPROVED",
        "owner": "EV기획팀",
        "tags": [
          "energy",
          "v2l"
        ],
        "controlPoints": [],
        "relations": []
      }
    ]
  },
  {
    "id": "CAT-00007",
    "name": "Digital Access and Display Beta",
    "description": "디지털 키와 AR HUD를 묶은 북미 베타 서비스",
    "country": "US",
    "vehicleModel": "CT2",
    "trim": "Limited",
    "version": "1.4.0",
    "tags": [
      "connected",
      "digital-service"
    ],
    "salesType": "구독",
    "owner": "Digital Experience팀",
    "lifecycle": "DEVELOPING",
    "catalogType": "PACKAGE",
    "validFrom": "2028-02-10",
    "validTo": "2028-12-31",
    "features": [
      {
        "id": "FEAT-00011",
        "name": "스마트폰 디지털 키",
        "description": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
        "country": "US",
        "vehicleModel": "CT2",
        "trim": "Limited",
        "version": "1.3.0",
        "lifecycle": "DEVELOPING",
        "owner": "Digital Key기획팀",
        "tags": [
          "body",
          "digital-key"
        ],
        "controlPoints": [
          "Flag",
          "DTC"
        ],
        "relations": []
      },
      {
        "id": "FEAT-00098",
        "name": "증강현실 HUD 내비게이션",
        "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
        "country": "US",
        "vehicleModel": "CT2",
        "trim": "Limited",
        "version": "1.0.0",
        "lifecycle": "DEVELOPING",
        "owner": "UX기획팀",
        "tags": [
          "ivi",
          "navigation",
          "ar"
        ],
        "controlPoints": [
          "Flag",
          "Signal"
        ],
        "relations": []
      }
    ]
  },
  {
    "id": "CAT-00010",
    "name": "Rear Entertainment Legacy Pack",
    "description": "후석 엔터테인먼트 Gen1 기존 고객 유지 상품",
    "country": "US",
    "vehicleModel": "LX2",
    "trim": "Limited",
    "version": "1.0.0",
    "tags": [
      "entertainment",
      "rear-seat"
    ],
    "salesType": "구매",
    "owner": "Legacy상품관리팀",
    "lifecycle": "DEPRECATED",
    "catalogType": "SINGLE",
    "validFrom": "2026-05-15",
    "validTo": "2027-12-31",
    "features": [
      {
        "id": "FEAT-00017",
        "name": "후석 엔터테인먼트 Gen1",
        "description": "구형 후석 디스플레이에 로컬 미디어와 미러링 제공",
        "country": "US",
        "vehicleModel": "LX2",
        "trim": "Limited",
        "version": "2.5.0",
        "lifecycle": "DEPRECATED",
        "owner": "Infotainment상품팀",
        "tags": [
          "ivi",
          "rear-seat",
          "entertainment"
        ],
        "controlPoints": [
          "Flag"
        ],
        "relations": []
      }
    ]
  },
  {
    "id": "CAT-00011",
    "name": "3G Remote Start Service",
    "description": "3G 통신망 종료로 판매·운영이 종료된 원격 시동 서비스",
    "country": "US",
    "vehicleModel": "DM",
    "trim": "Premium",
    "version": "1.0.0",
    "tags": [
      "connected",
      "emergency-call"
    ],
    "salesType": "구매",
    "owner": "커넥티드상품팀",
    "lifecycle": "RETIRED",
    "catalogType": "SINGLE",
    "validFrom": "2026-05-15",
    "validTo": "2026-09-30",
    "features": [
      {
        "id": "FEAT-00018",
        "name": "레거시 원격 시동 Gen1",
        "description": "3G 기반 구형 원격 시동 서비스로 통신망 종료에 따라 폐기",
        "country": "US",
        "vehicleModel": "DM",
        "trim": "Premium",
        "version": "1.8.4",
        "lifecycle": "RETIRED",
        "owner": "Legacy Service팀",
        "tags": [
          "body",
          "remote-start"
        ],
        "controlPoints": [
          "Flag",
          "DTC"
        ],
        "relations": []
      }
    ]
  },
  {
    "id": "CAT-00013",
    "name": "Beginner Care Pass",
    "description": "초보 운전자의 고속도로 주행 부담을 낮추는 안전거리·가속·상세안내 Feature 패키지",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "1.1.0",
    "tags": [
      "care",
      "safety"
    ],
    "salesType": "구독",
    "owner": "선행상품기획팀",
    "lifecycle": "RELEASED",
    "catalogType": "PACKAGE",
    "validFrom": "2026-09-22",
    "validTo": "2027-08-31",
    "features": [
      {
        "id": "FEAT-00187",
        "name": "급가속 억제",
        "description": "가속페달을 급격하게 밟아도 구동 토크와 가속도 상승을 완만하게 조절",
        "country": "KR",
        "vehicleModel": "NX4 PE",
        "trim": "Premium",
        "version": "1.0.0",
        "lifecycle": "RELEASED",
        "owner": "차량제어상품기획팀",
        "tags": [
          "adas",
          "acceleration-control"
        ],
        "controlPoints": [
          "Flag",
          "Parameter"
        ],
        "relations": [
          {
            "type": "EXCLUDES",
            "targetFeatureId": "FEAT-00181"
          }
        ]
      },
      {
        "id": "FEAT-00188",
        "name": "IC·JC 경로 사전안내",
        "description": "고속도로 주행 중 전방 IC·JC 진입·진출 방향, 남은 거리와 필요한 차선을 실제 차선 형태로 IVI에 사전 안내",
        "country": "KR",
        "vehicleModel": "NX4 PE",
        "trim": "Premium",
        "version": "1.0.0",
        "lifecycle": "RELEASED",
        "owner": "IVI상품기획팀",
        "tags": [
          "navigation",
          "lane-guidance"
        ],
        "controlPoints": [
          "Flag",
          "Signal"
        ],
        "relations": []
      },
      {
        "id": "FEAT-00145",
        "name": "스마트 크루즈 컨트롤",
        "description": "선행 차량과의 설정 거리 및 속도 유지",
        "country": "KR",
        "vehicleModel": "NX4 PE",
        "trim": "Premium",
        "version": "5.4.2",
        "lifecycle": "RELEASED",
        "owner": "ADAS기획팀",
        "tags": [
          "adas",
          "cruise-control"
        ],
        "controlPoints": [
          "Flag",
          "Signal"
        ],
        "relations": []
      }
    ]
  },
  {
    "id": "CAT-00014",
    "name": "Beginner Care Pass",
    "description": "초보 운전자의 고속도로 주행 부담을 낮추는 안전거리·가속·상세안내 Feature 패키지",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "1.1.0",
    "tags": [
      "care",
      "safety"
    ],
    "salesType": "구독",
    "owner": "선행상품기획팀",
    "lifecycle": "RELEASED",
    "catalogType": "PACKAGE",
    "validFrom": "2026-09-22",
    "validTo": "2027-08-31",
    "features": [
      {
        "id": "FEAT-00025",
        "name": "전방 안전거리 확대",
        "description": "전방 차량과의 목표 차간거리를 기존보다 크게 설정하고 주행 중 해당 거리를 유지하도록 속도를 조절",
        "country": "EU",
        "vehicleModel": "NX4 PE",
        "trim": "Ultimate",
        "version": "1.0.0",
        "lifecycle": "RELEASED",
        "owner": "ADAS상품기획팀",
        "tags": [
          "adas",
          "distance-control"
        ],
        "controlPoints": [
          "Signal",
          "Parameter"
        ],
        "relations": [
          {
            "type": "REQUIRES",
            "targetFeatureId": "FEAT-00150"
          }
        ]
      },
      {
        "id": "FEAT-00026",
        "name": "급가속 억제",
        "description": "가속페달을 급격하게 밟아도 구동 토크와 가속도 상승을 완만하게 조절",
        "country": "EU",
        "vehicleModel": "NX4 PE",
        "trim": "Ultimate",
        "version": "1.0.0",
        "lifecycle": "RELEASED",
        "owner": "차량제어상품기획팀",
        "tags": [
          "adas",
          "acceleration-control"
        ],
        "controlPoints": [
          "Flag",
          "Parameter"
        ],
        "relations": [
          {
            "type": "EXCLUDES",
            "targetFeatureId": "FEAT-00182"
          }
        ]
      },
      {
        "id": "FEAT-00027",
        "name": "고속도로 IC·JC 상세 안내",
        "description": "고속도로 주행 중 전방 IC·JC 정보, 진행 방향, 확대 지도 및 권장 차로를 IVI에 상세 표시",
        "country": "EU",
        "vehicleModel": "NX4 PE",
        "trim": "Ultimate",
        "version": "1.0.0",
        "lifecycle": "RELEASED",
        "owner": "IVI상품기획팀",
        "tags": [
          "navigation",
          "lane-guidance"
        ],
        "controlPoints": [
          "Flag",
          "Signal"
        ],
        "relations": []
      },
      {
        "id": "FEAT-00150",
        "name": "스마트 크루즈 컨트롤",
        "description": "선행 차량과의 설정 거리 및 속도 유지",
        "country": "EU",
        "vehicleModel": "NX4 PE",
        "trim": "Ultimate",
        "version": "5.4.2",
        "lifecycle": "RELEASED",
        "owner": "ADAS기획팀",
        "tags": [
          "adas",
          "cruise-control"
        ],
        "controlPoints": [
          "Flag",
          "Signal"
        ],
        "relations": []
      }
    ]
  },
  {
    "id": "CAT-00015",
    "name": "Beginner Care Pass",
    "description": "초보 운전자의 고속도로 주행 부담을 낮추는 안전거리·가속·상세안내 Feature 패키지",
    "country": "US",
    "vehicleModel": "NX4 PE",
    "trim": "Limited",
    "version": "1.1.0",
    "tags": [
      "care",
      "safety"
    ],
    "salesType": "구독",
    "owner": "선행상품기획팀",
    "lifecycle": "RELEASED",
    "catalogType": "PACKAGE",
    "validFrom": "2026-09-22",
    "validTo": "2027-08-31",
    "features": [
      {
        "id": "FEAT-00028",
        "name": "전방 안전거리 확대",
        "description": "전방 차량과의 목표 차간거리를 기존보다 크게 설정하고 주행 중 해당 거리를 유지하도록 속도를 조절",
        "country": "US",
        "vehicleModel": "NX4 PE",
        "trim": "Limited",
        "version": "1.0.0",
        "lifecycle": "RELEASED",
        "owner": "ADAS상품기획팀",
        "tags": [
          "adas",
          "distance-control"
        ],
        "controlPoints": [
          "Signal",
          "Parameter"
        ],
        "relations": [
          {
            "type": "REQUIRES",
            "targetFeatureId": "FEAT-00183"
          }
        ]
      },
      {
        "id": "FEAT-00029",
        "name": "급가속 억제",
        "description": "가속페달을 급격하게 밟아도 구동 토크와 가속도 상승을 완만하게 조절",
        "country": "US",
        "vehicleModel": "NX4 PE",
        "trim": "Limited",
        "version": "1.0.0",
        "lifecycle": "RELEASED",
        "owner": "차량제어상품기획팀",
        "tags": [
          "adas",
          "acceleration-control"
        ],
        "controlPoints": [
          "Flag",
          "Parameter"
        ],
        "relations": [
          {
            "type": "EXCLUDES",
            "targetFeatureId": "FEAT-00184"
          }
        ]
      },
      {
        "id": "FEAT-00030",
        "name": "고속도로 IC·JC 상세 안내",
        "description": "고속도로 주행 중 전방 IC·JC 정보, 진행 방향, 확대 지도 및 권장 차로를 IVI에 상세 표시",
        "country": "US",
        "vehicleModel": "NX4 PE",
        "trim": "Limited",
        "version": "1.0.0",
        "lifecycle": "RELEASED",
        "owner": "IVI상품기획팀",
        "tags": [
          "navigation",
          "lane-guidance"
        ],
        "controlPoints": [
          "Flag",
          "Signal"
        ],
        "relations": []
      },
      {
        "id": "FEAT-00183",
        "name": "스마트 크루즈 컨트롤",
        "description": "선행 차량과의 설정 거리 및 속도 유지",
        "country": "US",
        "vehicleModel": "NX4 PE",
        "trim": "Limited",
        "version": "5.4.2",
        "lifecycle": "RELEASED",
        "owner": "ADAS기획팀",
        "tags": [
          "adas",
          "cruise-control"
        ],
        "controlPoints": [
          "Flag",
          "Signal"
        ],
        "relations": []
      }
    ]
  },
  {
    "id": "CAT-00016",
    "name": "Beginner Care Pass",
    "description": "초보 운전자의 고속도로 주행 부담을 낮추는 안전거리·가속·상세안내 Feature 패키지",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Highlander",
    "version": "1.1.0",
    "tags": [
      "care",
      "safety"
    ],
    "salesType": "구독",
    "owner": "선행상품기획팀",
    "lifecycle": "RELEASED",
    "catalogType": "PACKAGE",
    "validFrom": "2026-09-22",
    "validTo": "2027-08-31",
    "features": [
      {
        "id": "FEAT-00031",
        "name": "전방 안전거리 확대",
        "description": "전방 차량과의 목표 차간거리를 기존보다 크게 설정하고 주행 중 해당 거리를 유지하도록 속도를 조절",
        "country": "AU",
        "vehicleModel": "NX4 PE",
        "trim": "Highlander",
        "version": "1.0.0",
        "lifecycle": "RELEASED",
        "owner": "ADAS상품기획팀",
        "tags": [
          "adas",
          "distance-control"
        ],
        "controlPoints": [
          "Signal",
          "Parameter"
        ],
        "relations": [
          {
            "type": "REQUIRES",
            "targetFeatureId": "FEAT-00185"
          }
        ]
      },
      {
        "id": "FEAT-00032",
        "name": "급가속 억제",
        "description": "가속페달을 급격하게 밟아도 구동 토크와 가속도 상승을 완만하게 조절",
        "country": "AU",
        "vehicleModel": "NX4 PE",
        "trim": "Highlander",
        "version": "1.0.0",
        "lifecycle": "RELEASED",
        "owner": "차량제어상품기획팀",
        "tags": [
          "adas",
          "acceleration-control"
        ],
        "controlPoints": [
          "Flag",
          "Parameter"
        ],
        "relations": [
          {
            "type": "EXCLUDES",
            "targetFeatureId": "FEAT-00186"
          }
        ]
      },
      {
        "id": "FEAT-00033",
        "name": "고속도로 IC·JC 상세 안내",
        "description": "고속도로 주행 중 전방 IC·JC 정보, 진행 방향, 확대 지도 및 권장 차로를 IVI에 상세 표시",
        "country": "AU",
        "vehicleModel": "NX4 PE",
        "trim": "Highlander",
        "version": "1.0.0",
        "lifecycle": "RELEASED",
        "owner": "IVI상품기획팀",
        "tags": [
          "navigation",
          "lane-guidance"
        ],
        "controlPoints": [
          "Flag",
          "Signal"
        ],
        "relations": []
      },
      {
        "id": "FEAT-00185",
        "name": "스마트 크루즈 컨트롤",
        "description": "선행 차량과의 설정 거리 및 속도 유지",
        "country": "AU",
        "vehicleModel": "NX4 PE",
        "trim": "Highlander",
        "version": "5.4.2",
        "lifecycle": "RELEASED",
        "owner": "ADAS기획팀",
        "tags": [
          "adas",
          "cruise-control"
        ],
        "controlPoints": [
          "Flag",
          "Signal"
        ],
        "relations": []
      }
    ]
  },
  {
    "id": "CAT-00017",
    "name": "원격 주차 보조 30일 체험",
    "description": "원격 주차와 주차 충돌방지 기능을 30일 동안 평가하는 체험 상품",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "1.0.0",
    "tags": [
      "parking",
      "safety"
    ],
    "salesType": "체험",
    "owner": "주차상품기획팀",
    "lifecycle": "DEVELOPING",
    "catalogType": "PACKAGE",
    "validFrom": "2026-10-01",
    "validTo": "2026-10-31",
    "features": [
      {
        "id": "FEAT-00001",
        "name": "원격 스마트 주차 보조",
        "description": "차량 외부에서 전·후진 주차를 제어하고, 원격 조작 입력 해제 시 차량 정지 조건을 명시",
        "country": "KR",
        "vehicleModel": "NX4 PE",
        "trim": "Premium",
        "version": "2.2.0",
        "lifecycle": "VERIFIED",
        "owner": "Parking기획팀",
        "tags": [
          "parking",
          "remote-control",
          "input-release-stop"
        ],
        "controlPoints": [
          "Flag",
          "Parameter",
          "Signal"
        ],
        "relations": [
          {
            "type": "REQUIRES",
            "targetFeatureId": "FEAT-00002"
          },
          {
            "type": "REQUIRES",
            "targetFeatureId": "FEAT-00144"
          }
        ]
      },
      {
        "id": "FEAT-00002",
        "name": "주차 충돌방지 보조",
        "description": "주차 중 장애물 충돌 위험 시 제동을 지원하며, 장애물 감지 신뢰도 저하 시 경고·제동 제한 조건을 명시",
        "country": "KR",
        "vehicleModel": "NX4 PE",
        "trim": "Premium",
        "version": "1.6.0",
        "lifecycle": "RELEASED",
        "owner": "ADAS기획팀",
        "tags": [
          "parking",
          "safety",
          "sensor-confidence"
        ],
        "controlPoints": [
          "Flag",
          "Signal"
        ],
        "relations": []
      },
      {
        "id": "FEAT-00144",
        "name": "서라운드 뷰 모니터",
        "description": "차량 주변 360도 영상을 운전자에게 제공하고, 저속 주차 중 화면 전환 조건을 명시",
        "country": "KR",
        "vehicleModel": "NX4 PE",
        "trim": "Premium",
        "version": "3.3.0",
        "lifecycle": "VERIFIED",
        "owner": "UX기획팀",
        "tags": [
          "parking",
          "vision",
          "low-speed-view"
        ],
        "controlPoints": [
          "Flag",
          "Signal"
        ],
        "relations": []
      }
    ]
  },
  {
    "id": "CAT-00018",
    "name": "고속도로 주행 보조 주말 체험",
    "description": "고속도로 주행 보조와 스마트 크루즈 기능을 주말 동안 체험하는 상품",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Calligraphy",
    "version": "1.0.0",
    "tags": [
      "adas",
      "highway"
    ],
    "salesType": "체험",
    "owner": "ADAS상품기획팀",
    "lifecycle": "APPROVED",
    "catalogType": "PACKAGE",
    "validFrom": "2026-10-01",
    "validTo": "2026-10-31",
    "features": [
      {
        "id": "FEAT-00004",
        "name": "고속도로 주행 보조 2",
        "description": "고속도로에서 차간거리·차로·차선변경을 보조하며, 차로변경 실행 전 운전자 확인 조건을 명시",
        "country": "KR",
        "vehicleModel": "GN7",
        "trim": "Calligraphy",
        "version": "4.1.0",
        "lifecycle": "RELEASED",
        "owner": "ADAS기획팀",
        "tags": [
          "adas",
          "highway",
          "driver-confirmation"
        ],
        "controlPoints": [
          "Flag",
          "Parameter"
        ],
        "relations": [
          {
            "type": "REQUIRES",
            "targetFeatureId": "FEAT-00084"
          },
          {
            "type": "REQUIRES",
            "targetFeatureId": "FEAT-00163"
          }
        ]
      },
      {
        "id": "FEAT-00084",
        "name": "스마트 크루즈 컨트롤",
        "description": "선행 차량과의 설정 거리 및 속도를 유지하며, 정지 후 재출발 시 운전자 확인 조건을 명시",
        "country": "KR",
        "vehicleModel": "GN7",
        "trim": "Calligraphy",
        "version": "5.5.0",
        "lifecycle": "RELEASED",
        "owner": "ADAS기획팀",
        "tags": [
          "adas",
          "cruise-control",
          "restart-confirmation"
        ],
        "controlPoints": [
          "Flag",
          "Signal"
        ],
        "relations": []
      },
      {
        "id": "FEAT-00163",
        "name": "차로 유지 보조",
        "description": "차선 이탈을 감지해 조향을 보조하며, 차선 인식 신뢰도 저하 시 보조 해제 조건을 명시",
        "country": "KR",
        "vehicleModel": "GN7",
        "trim": "Calligraphy",
        "version": "3.8.0",
        "lifecycle": "RELEASED",
        "owner": "ADAS기획팀",
        "tags": [
          "adas",
          "lane-assist",
          "confidence-release"
        ],
        "controlPoints": [
          "Flag",
          "Signal"
        ],
        "relations": []
      }
    ]
  },
  {
    "id": "CAT-00024",
    "name": "Rear Entertainment Upgrade",
    "description": "후석 엔터테인먼트 기능을 차량 구매 후 활성화하는 단품 구매 상품",
    "country": "KR",
    "vehicleModel": "CE1",
    "trim": "Premium",
    "version": "1.0.0",
    "tags": [
      "entertainment",
      "rear-seat"
    ],
    "salesType": "구매",
    "owner": "IVI상품기획팀",
    "lifecycle": "DEPRECATED",
    "catalogType": "SINGLE",
    "validFrom": "2026-09-01",
    "validTo": "2028-10-11",
    "features": [
      {
        "id": "FEAT-00136",
        "name": "후석 엔터테인먼트 Gen1",
        "description": "구형 후석 디스플레이에 로컬 미디어와 미러링 제공",
        "country": "KR",
        "vehicleModel": "CE1",
        "trim": "Premium",
        "version": "2.5.0",
        "lifecycle": "DEPRECATED",
        "owner": "Infotainment상품팀",
        "tags": [
          "ivi",
          "rear-seat",
          "entertainment"
        ],
        "controlPoints": [
          "Flag"
        ],
        "relations": []
      }
    ]
  },
  {
    "id": "CAT-00034",
    "name": "Digital Access and Display Beta",
    "description": "디지털 키와 AR HUD를 묶은 북미 베타 서비스",
    "country": "US",
    "vehicleModel": "CT2",
    "trim": "Executive",
    "version": "1.4.0",
    "tags": [
      "connected",
      "digital-service"
    ],
    "salesType": "구독",
    "owner": "Digital Experience팀",
    "lifecycle": "DEVELOPING",
    "catalogType": "PACKAGE",
    "validFrom": "2028-02-10",
    "validTo": "2028-12-31",
    "features": [
      {
        "id": "FEAT-00099",
        "name": "스마트폰 디지털 키",
        "description": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
        "country": "US",
        "vehicleModel": "CT2",
        "trim": "Executive",
        "version": "1.3.0",
        "lifecycle": "DEVELOPING",
        "owner": "Digital Key기획팀",
        "tags": [
          "body",
          "digital-key"
        ],
        "controlPoints": [
          "Flag",
          "DTC"
        ],
        "relations": []
      },
      {
        "id": "FEAT-00100",
        "name": "증강현실 HUD 내비게이션",
        "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
        "country": "US",
        "vehicleModel": "CT2",
        "trim": "Executive",
        "version": "1.0.0",
        "lifecycle": "DEVELOPING",
        "owner": "UX기획팀",
        "tags": [
          "ivi",
          "navigation",
          "ar"
        ],
        "controlPoints": [
          "Flag",
          "Signal"
        ],
        "relations": []
      }
    ]
  },
  {
    "id": "CAT-00054",
    "name": "Rear Entertainment Legacy Pack",
    "description": "후석 엔터테인먼트 Gen1 기존 고객 유지 상품",
    "country": "CA",
    "vehicleModel": "LX2",
    "trim": "Limited",
    "version": "1.0.0",
    "tags": [
      "entertainment",
      "rear-seat"
    ],
    "salesType": "구매",
    "owner": "Legacy상품관리팀",
    "lifecycle": "DEPRECATED",
    "catalogType": "SINGLE",
    "validFrom": "2026-07-20",
    "validTo": "2027-12-31",
    "features": [
      {
        "id": "FEAT-00081",
        "name": "후석 엔터테인먼트 Gen1",
        "description": "구형 후석 디스플레이에 로컬 미디어와 미러링 제공",
        "country": "CA",
        "vehicleModel": "LX2",
        "trim": "Limited",
        "version": "2.5.0",
        "lifecycle": "DEPRECATED",
        "owner": "Infotainment상품팀",
        "tags": [
          "ivi",
          "rear-seat",
          "entertainment"
        ],
        "controlPoints": [
          "Flag"
        ],
        "relations": []
      }
    ]
  },
  {
    "id": "CAT-00055",
    "name": "3G Remote Start Service",
    "description": "3G 통신망 종료로 판매·운영이 종료된 원격 시동 서비스",
    "country": "CA",
    "vehicleModel": "DM",
    "trim": "Premium",
    "version": "1.0.0",
    "tags": [
      "connected",
      "emergency-call"
    ],
    "salesType": "구매",
    "owner": "커넥티드상품팀",
    "lifecycle": "RETIRED",
    "catalogType": "SINGLE",
    "validFrom": "2026-07-20",
    "validTo": "2026-09-30",
    "features": [
      {
        "id": "FEAT-00082",
        "name": "레거시 원격 시동 Gen1",
        "description": "3G 기반 구형 원격 시동 서비스로 통신망 종료에 따라 폐기",
        "country": "CA",
        "vehicleModel": "DM",
        "trim": "Premium",
        "version": "1.8.4",
        "lifecycle": "RETIRED",
        "owner": "Legacy Service팀",
        "tags": [
          "body",
          "remote-start"
        ],
        "controlPoints": [
          "Flag",
          "DTC"
        ],
        "relations": []
      }
    ]
  },
  {
    "id": "CAT-00063",
    "name": "Rear Entertainment Upgrade",
    "description": "후석 엔터테인먼트 기능을 차량 구매 후 활성화하는 단품 구매 상품",
    "country": "US",
    "vehicleModel": "CE1",
    "trim": "Premium",
    "version": "1.0.0",
    "tags": [
      "entertainment",
      "rear-seat"
    ],
    "salesType": "구매",
    "owner": "IVI상품기획팀",
    "lifecycle": "DEPRECATED",
    "catalogType": "SINGLE",
    "validFrom": "2026-09-01",
    "validTo": "2028-10-11",
    "features": [
      {
        "id": "FEAT-00137",
        "name": "후석 엔터테인먼트 Gen1",
        "description": "구형 후석 디스플레이에 로컬 미디어와 미러링 제공",
        "country": "US",
        "vehicleModel": "CE1",
        "trim": "Premium",
        "version": "2.5.0",
        "lifecycle": "DEPRECATED",
        "owner": "Infotainment상품팀",
        "tags": [
          "ivi",
          "rear-seat",
          "entertainment"
        ],
        "controlPoints": [
          "Flag"
        ],
        "relations": []
      }
    ]
  }
]

// 데이터셋 상품에 시연용 결제 주기·체험 기간과 이름 꼬리표를 더한다(mocks/catalogSalesFixtures.ts).
export const initialCatalogs: Catalog[] = datasetCatalogs.map(withSalesFixture)

// Catalog 상품 등록 화면의 Owner는 팀 고정값을 쓴다.
export const CATALOG_OWNER = '선행상품기획팀'

// 새 상품 유효기간 기본값: 접속한 날짜부터 시연 종료일(2026-11-30)까지. 접속일이 종료일을 넘으면 종료일은 비워 둔다.
const DEFAULT_CATALOG_VALID_TO = '2026-11-30'
const todayText = () => {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

// 새 상품·시연 정책의 유효기간 기본값(접속일 ~ 2026-11-30).
export const defaultValidity = () => ({
  validFrom: todayText(),
  validTo: todayText() <= DEFAULT_CATALOG_VALID_TO ? DEFAULT_CATALOG_VALID_TO : '',
})

export const createEmptyCatalog = (): Catalog => ({
  id: '-',
  name: '',
  description: '',
  country: '',
  vehicleModel: '',
  trim: '',
  version: NEW_CATALOG_VERSION,
  tags: [],
  salesType: '',
  billingCycle: '',
  trialPeriod: '',
  owner: '',
  lifecycle: NEW_CATALOG_LIFECYCLE,
  catalogType: '',
  ...defaultValidity(),
  features: [],
})
