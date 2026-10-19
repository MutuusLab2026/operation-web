import { NEW_CATALOG_LIFECYCLE, NEW_CATALOG_VERSION, type Catalog, type Feature } from '../domain/catalog'

// Source: Feature_Catalog_BOM_DATASET_v0.77.xlsx
// Feature는 안정 ID별 최신 버전 행을 사용하고, Scene1B 시작 목록은 CAT-00001~CAT-00012를 사용합니다.
const featureRows = [
  {
    "id": "FEAT-00001",
    "name": "원격 스마트 주차 보조",
    "description": "차량 외부에서 전·후진 주차를 제어",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "2.2.0",
    "lifecycle": "RELEASED",
    "owner": "Parking기획팀",
    "tags": [
      "parking",
      "remote-control"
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
      },
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00145"
      }
    ]
  },
  {
    "id": "FEAT-00002",
    "name": "주차 충돌방지 보조",
    "description": "주차 중 장애물 충돌 위험 시 제동 지원",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "1.6.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "parking",
      "safety"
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
    "description": "차량 주변 360도 영상을 운전자에게 제공",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Inspiration",
    "version": "3.3.0",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision"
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
    "description": "고속도로에서 차간거리·차로·차선변경 보조",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Calligraphy",
    "version": "4.1.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "highway"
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
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Premium",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00006",
    "name": "차로 유지 보조",
    "description": "차선 이탈을 감지해 조향을 보조",
    "country": "EU",
    "vehicleModel": "NE PE",
    "trim": "Premium",
    "version": "3.8.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "lane-assist"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00007",
    "name": "후측방 충돌방지 보조",
    "description": "후측방 차량과의 충돌 위험 경고 및 제어",
    "country": "EU",
    "vehicleModel": "NE PE",
    "trim": "Premium",
    "version": "2.3.1",
    "lifecycle": "VERIFIED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "blind-spot"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00006"
      }
    ]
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
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00009",
    "name": "자동 긴급 제동",
    "description": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "country": "KR",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00166"
      }
    ]
  },
  {
    "id": "FEAT-00010",
    "name": "운전자 모니터링 시스템",
    "description": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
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
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00013",
    "name": "예측 공조",
    "description": "일정·날씨·배터리 상태를 이용해 탑승 전 공조를 제안",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "SX(O)",
    "version": "0.3.0",
    "lifecycle": "PROPOSED",
    "owner": "Climate기획팀",
    "tags": [
      "cabin",
      "climate"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00174"
      }
    ]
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
    "lifecycle": "VERIFIED",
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
    "id": "FEAT-00016",
    "name": "긴급 구조 호출",
    "description": "충돌 감지 시 위치·차량 정보를 PSAP로 전송하고 음성 연결",
    "country": "KR",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "4.2.0",
    "lifecycle": "RELEASED",
    "owner": "Connected Safety팀",
    "tags": [
      "connected",
      "safety",
      "emergency-call"
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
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
      "Flag",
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
    "id": "FEAT-00019",
    "name": "스노우 주행 모드",
    "description": "저마찰 노면에서 구동력·회생제동·차체 자세를 통합 제어",
    "country": "CA",
    "vehicleModel": "EV5",
    "trim": "AWD",
    "version": "2.0.0",
    "lifecycle": "APPROVED",
    "owner": "Vehicle Dynamics팀",
    "tags": [
      "chassis",
      "snow-mode"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00180"
      }
    ]
  },
  {
    "id": "FEAT-00020",
    "name": "배터리 급속충전 예열",
    "description": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Long Range",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00021",
    "name": "전방 안전 거리 확대",
    "description": "전방 차량과의 안전거리 단계 및 제어 여유를 확대",
    "country": "KR",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "1.1.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS 상품기획팀",
    "tags": [
      "vehicle-domain"
    ],
    "controlPoints": [
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00022",
    "name": "전방 안전거리 3단계",
    "description": "전방 차량과의 거리를 정상·주의·위험 3단계로 판정하고 운전자에게 안내하며 필요 시 속도를 조절 ",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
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
        "targetFeatureId": "FEAT-00145"
      }
    ]
  },
  {
    "id": "FEAT-00023",
    "name": "급가속 억제",
    "description": "가속페달을 급격하게 밟아도 구동 토크와 가속도 상승을 완만하게 조절 ",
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
    "id": "FEAT-00024",
    "name": "IC·JC 경로 사전안내",
    "description": "고속도로 주행 중 전방 IC·JC 진입·진출 방향, 남은 거리와 필요한 차선을 실제 차선 형태로 IVI에 사전 안내  ",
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
    "description": "전방 차량과의 목표 차간거리를 기존보다 크게 설정하고 주행 중 해당 거리를 유지하도록 속도를 조절  ",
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
    "description": "가속페달을 급격하게 밟아도 구동 토크와 가속도 상승을 완만하게 조절  ",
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
    "description": "고속도로 주행 중 전방 IC·JC 정보, 진행 방향, 확대 지도 및 권장 차로를 IVI에 상세 표시 ",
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
    "description": "전방 차량과의 목표 차간거리를 기존보다 크게 설정하고 주행 중 해당 거리를 유지하도록 속도를 조절 ",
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
    "description": "가속페달을 급격하게 밟아도 구동 토크와 가속도 상승을 완만하게 조절  ",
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
    "description": "고속도로 주행 중 전방 IC·JC 정보, 진행 방향, 확대 지도 및 권장 차로를 IVI에 상세 표시 ",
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
    "description": "전방 차량과의 목표 차간거리를 기존보다 크게 설정하고 주행 중 해당 거리를 유지하도록 속도를 조절 ",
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
    "description": "가속페달을 급격하게 밟아도 구동 토크와 가속도 상승을 완만하게 조절 ",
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
    "description": "고속도로 주행 중 전방 IC·JC 정보, 진행 방향, 확대 지도 및 권장 차로를 IVI에 상세 표시 ",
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
    "id": "FEAT-00034",
    "name": "원격 스마트 주차 보조",
    "description": "차량 외부에서 전·후진 주차를 제어",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Inspiration",
    "version": "2.2.0",
    "lifecycle": "RELEASED",
    "owner": "Parking기획팀",
    "tags": [
      "parking",
      "remote-control"
    ],
    "controlPoints": [
      "Flag",
      "Parameter",
      "Signal"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00146"
      },
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00003"
      },
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00147"
      }
    ]
  },
  {
    "id": "FEAT-00035",
    "name": "원격 스마트 주차 보조",
    "description": "차량 외부에서 전·후진 주차를 제어",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "2.2.0",
    "lifecycle": "RELEASED",
    "owner": "Parking기획팀",
    "tags": [
      "parking",
      "remote-control"
    ],
    "controlPoints": [
      "Flag",
      "Parameter",
      "Signal"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00148"
      },
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00149"
      },
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00150"
      }
    ]
  },
  {
    "id": "FEAT-00036",
    "name": "원격 스마트 주차 보조",
    "description": "차량 외부에서 전·후진 주차를 제어",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "2.2.0",
    "lifecycle": "RELEASED",
    "owner": "Parking기획팀",
    "tags": [
      "parking",
      "remote-control"
    ],
    "controlPoints": [
      "Flag",
      "Parameter",
      "Signal"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00151"
      },
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00152"
      },
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00153"
      }
    ]
  },
  {
    "id": "FEAT-00037",
    "name": "원격 스마트 주차 보조",
    "description": "차량 외부에서 전·후진 주차를 제어",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "2.2.0",
    "lifecycle": "RELEASED",
    "owner": "Parking기획팀",
    "tags": [
      "parking",
      "remote-control"
    ],
    "controlPoints": [
      "Flag",
      "Parameter",
      "Signal"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00154"
      },
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00155"
      },
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00156"
      }
    ]
  },
  {
    "id": "FEAT-00038",
    "name": "원격 스마트 주차 보조",
    "description": "차량 외부에서 전·후진 주차를 제어",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "2.2.0",
    "lifecycle": "RELEASED",
    "owner": "Parking기획팀",
    "tags": [
      "parking",
      "remote-control"
    ],
    "controlPoints": [
      "Flag",
      "Parameter",
      "Signal"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00157"
      },
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00158"
      },
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00159"
      }
    ]
  },
  {
    "id": "FEAT-00039",
    "name": "원격 스마트 주차 보조",
    "description": "차량 외부에서 전·후진 주차를 제어",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "2.2.0",
    "lifecycle": "RELEASED",
    "owner": "Parking기획팀",
    "tags": [
      "parking",
      "remote-control"
    ],
    "controlPoints": [
      "Flag",
      "Parameter",
      "Signal"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00160"
      },
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00161"
      },
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00162"
      }
    ]
  },
  {
    "id": "FEAT-00040",
    "name": "차로 유지 보조",
    "description": "차선 이탈을 감지해 조향을 보조",
    "country": "EU",
    "vehicleModel": "NE PE",
    "trim": "Premium",
    "version": "3.8.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "lane-assist"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00041",
    "name": "차로 유지 보조",
    "description": "차선 이탈을 감지해 조향을 보조",
    "country": "EU",
    "vehicleModel": "NE PE",
    "trim": "Premium",
    "version": "3.8.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "lane-assist"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00042",
    "name": "차로 유지 보조",
    "description": "차선 이탈을 감지해 조향을 보조",
    "country": "EU",
    "vehicleModel": "NE PE",
    "trim": "Premium",
    "version": "3.8.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "lane-assist"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00043",
    "name": "차로 유지 보조",
    "description": "차선 이탈을 감지해 조향을 보조",
    "country": "EU",
    "vehicleModel": "NE PE",
    "trim": "Premium",
    "version": "3.8.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "lane-assist"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00044",
    "name": "후측방 충돌방지 보조",
    "description": "후측방 차량과의 충돌 위험 경고 및 제어",
    "country": "EU",
    "vehicleModel": "NE PE",
    "trim": "Premium",
    "version": "2.3.1",
    "lifecycle": "VERIFIED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "blind-spot"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00040"
      }
    ]
  },
  {
    "id": "FEAT-00045",
    "name": "후측방 충돌방지 보조",
    "description": "후측방 차량과의 충돌 위험 경고 및 제어",
    "country": "EU",
    "vehicleModel": "NE PE",
    "trim": "Premium",
    "version": "2.3.1",
    "lifecycle": "VERIFIED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "blind-spot"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00041"
      }
    ]
  },
  {
    "id": "FEAT-00046",
    "name": "후측방 충돌방지 보조",
    "description": "후측방 차량과의 충돌 위험 경고 및 제어",
    "country": "EU",
    "vehicleModel": "NE PE",
    "trim": "Premium",
    "version": "2.3.1",
    "lifecycle": "VERIFIED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "blind-spot"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00042"
      }
    ]
  },
  {
    "id": "FEAT-00047",
    "name": "후측방 충돌방지 보조",
    "description": "후측방 차량과의 충돌 위험 경고 및 제어",
    "country": "EU",
    "vehicleModel": "NE PE",
    "trim": "Premium",
    "version": "2.3.1",
    "lifecycle": "VERIFIED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "blind-spot"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00043"
      }
    ]
  },
  {
    "id": "FEAT-00048",
    "name": "자동 긴급 제동",
    "description": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "country": "US",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00167"
      }
    ]
  },
  {
    "id": "FEAT-00049",
    "name": "자동 긴급 제동",
    "description": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "country": "CA",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00168"
      }
    ]
  },
  {
    "id": "FEAT-00050",
    "name": "자동 긴급 제동",
    "description": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00010"
      }
    ]
  },
  {
    "id": "FEAT-00051",
    "name": "자동 긴급 제동",
    "description": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00060"
      }
    ]
  },
  {
    "id": "FEAT-00052",
    "name": "자동 긴급 제동",
    "description": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00061"
      }
    ]
  },
  {
    "id": "FEAT-00053",
    "name": "자동 긴급 제동",
    "description": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00062"
      }
    ]
  },
  {
    "id": "FEAT-00054",
    "name": "자동 긴급 제동",
    "description": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00063"
      }
    ]
  },
  {
    "id": "FEAT-00055",
    "name": "자동 긴급 제동",
    "description": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "country": "JP",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00169"
      }
    ]
  },
  {
    "id": "FEAT-00056",
    "name": "자동 긴급 제동",
    "description": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "country": "AU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00170"
      }
    ]
  },
  {
    "id": "FEAT-00057",
    "name": "자동 긴급 제동",
    "description": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00171"
      }
    ]
  },
  {
    "id": "FEAT-00058",
    "name": "자동 긴급 제동",
    "description": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00172"
      }
    ]
  },
  {
    "id": "FEAT-00059",
    "name": "자동 긴급 제동",
    "description": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00173"
      }
    ]
  },
  {
    "id": "FEAT-00060",
    "name": "운전자 모니터링 시스템",
    "description": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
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
    "trim": "Premium",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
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
    "trim": "Premium",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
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
    "id": "FEAT-00063",
    "name": "운전자 모니터링 시스템",
    "description": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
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
        "targetFeatureId": "FEAT-00068"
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
    "trim": "Premium",
    "version": "1.2.0",
    "lifecycle": "VERIFIED",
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
    "trim": "Premium",
    "version": "1.2.0",
    "lifecycle": "VERIFIED",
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
    "trim": "Premium",
    "version": "1.2.0",
    "lifecycle": "VERIFIED",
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
    "id": "FEAT-00068",
    "name": "지능형 속도 제한 보조",
    "description": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "1.2.0",
    "lifecycle": "VERIFIED",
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
        "targetFeatureId": "FEAT-00179"
      }
    ]
  },
  {
    "id": "FEAT-00069",
    "name": "긴급 구조 호출",
    "description": "충돌 감지 시 위치·차량 정보를 PSAP로 전송하고 음성 연결",
    "country": "US",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "4.2.0",
    "lifecycle": "RELEASED",
    "owner": "Connected Safety팀",
    "tags": [
      "connected",
      "safety",
      "emergency-call"
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00070",
    "name": "긴급 구조 호출",
    "description": "충돌 감지 시 위치·차량 정보를 PSAP로 전송하고 음성 연결",
    "country": "CA",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "4.2.0",
    "lifecycle": "RELEASED",
    "owner": "Connected Safety팀",
    "tags": [
      "connected",
      "safety",
      "emergency-call"
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00071",
    "name": "긴급 구조 호출",
    "description": "충돌 감지 시 위치·차량 정보를 PSAP로 전송하고 음성 연결",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "4.2.0",
    "lifecycle": "RELEASED",
    "owner": "Connected Safety팀",
    "tags": [
      "connected",
      "safety",
      "emergency-call"
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00072",
    "name": "긴급 구조 호출",
    "description": "충돌 감지 시 위치·차량 정보를 PSAP로 전송하고 음성 연결",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "4.2.0",
    "lifecycle": "RELEASED",
    "owner": "Connected Safety팀",
    "tags": [
      "connected",
      "safety",
      "emergency-call"
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00073",
    "name": "긴급 구조 호출",
    "description": "충돌 감지 시 위치·차량 정보를 PSAP로 전송하고 음성 연결",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "4.2.0",
    "lifecycle": "RELEASED",
    "owner": "Connected Safety팀",
    "tags": [
      "connected",
      "safety",
      "emergency-call"
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00074",
    "name": "긴급 구조 호출",
    "description": "충돌 감지 시 위치·차량 정보를 PSAP로 전송하고 음성 연결",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "4.2.0",
    "lifecycle": "RELEASED",
    "owner": "Connected Safety팀",
    "tags": [
      "connected",
      "safety",
      "emergency-call"
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00075",
    "name": "긴급 구조 호출",
    "description": "충돌 감지 시 위치·차량 정보를 PSAP로 전송하고 음성 연결",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "4.2.0",
    "lifecycle": "RELEASED",
    "owner": "Connected Safety팀",
    "tags": [
      "connected",
      "safety",
      "emergency-call"
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00076",
    "name": "긴급 구조 호출",
    "description": "충돌 감지 시 위치·차량 정보를 PSAP로 전송하고 음성 연결",
    "country": "JP",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "4.2.0",
    "lifecycle": "RELEASED",
    "owner": "Connected Safety팀",
    "tags": [
      "connected",
      "safety",
      "emergency-call"
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00077",
    "name": "긴급 구조 호출",
    "description": "충돌 감지 시 위치·차량 정보를 PSAP로 전송하고 음성 연결",
    "country": "AU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "4.2.0",
    "lifecycle": "RELEASED",
    "owner": "Connected Safety팀",
    "tags": [
      "connected",
      "safety",
      "emergency-call"
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00078",
    "name": "긴급 구조 호출",
    "description": "충돌 감지 시 위치·차량 정보를 PSAP로 전송하고 음성 연결",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "4.2.0",
    "lifecycle": "RELEASED",
    "owner": "Connected Safety팀",
    "tags": [
      "connected",
      "safety",
      "emergency-call"
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00079",
    "name": "긴급 구조 호출",
    "description": "충돌 감지 시 위치·차량 정보를 PSAP로 전송하고 음성 연결",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "4.2.0",
    "lifecycle": "RELEASED",
    "owner": "Connected Safety팀",
    "tags": [
      "connected",
      "safety",
      "emergency-call"
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00080",
    "name": "긴급 구조 호출",
    "description": "충돌 감지 시 위치·차량 정보를 PSAP로 전송하고 음성 연결",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "4.2.0",
    "lifecycle": "RELEASED",
    "owner": "Connected Safety팀",
    "tags": [
      "connected",
      "safety",
      "emergency-call"
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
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
      "Flag",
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
    "id": "FEAT-00083",
    "name": "배터리 급속충전 예열",
    "description": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Long Range",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00084",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Calligraphy",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00085",
    "name": "배터리 급속충전 예열",
    "description": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "Premium",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00086",
    "name": "예측 공조",
    "description": "일정·날씨·배터리 상태를 이용해 탑승 전 공조를 제안",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "Premium",
    "version": "0.3.0",
    "lifecycle": "PROPOSED",
    "owner": "Climate기획팀",
    "tags": [
      "cabin",
      "climate"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00085"
      }
    ]
  },
  {
    "id": "FEAT-00087",
    "name": "배터리 급속충전 예열",
    "description": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Premium",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00088",
    "name": "예측 공조",
    "description": "일정·날씨·배터리 상태를 이용해 탑승 전 공조를 제안",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Premium",
    "version": "0.3.0",
    "lifecycle": "PROPOSED",
    "owner": "Climate기획팀",
    "tags": [
      "cabin",
      "climate"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00087"
      }
    ]
  },
  {
    "id": "FEAT-00089",
    "name": "배터리 급속충전 예열",
    "description": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "Premium",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00090",
    "name": "예측 공조",
    "description": "일정·날씨·배터리 상태를 이용해 탑승 전 공조를 제안",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "Premium",
    "version": "0.3.0",
    "lifecycle": "PROPOSED",
    "owner": "Climate기획팀",
    "tags": [
      "cabin",
      "climate"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00089"
      }
    ]
  },
  {
    "id": "FEAT-00091",
    "name": "배터리 급속충전 예열",
    "description": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Premium",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00092",
    "name": "예측 공조",
    "description": "일정·날씨·배터리 상태를 이용해 탑승 전 공조를 제안",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Premium",
    "version": "0.3.0",
    "lifecycle": "PROPOSED",
    "owner": "Climate기획팀",
    "tags": [
      "cabin",
      "climate"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00091"
      }
    ]
  },
  {
    "id": "FEAT-00093",
    "name": "배터리 급속충전 예열",
    "description": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "Premium",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00094",
    "name": "예측 공조",
    "description": "일정·날씨·배터리 상태를 이용해 탑승 전 공조를 제안",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "Premium",
    "version": "0.3.0",
    "lifecycle": "PROPOSED",
    "owner": "Climate기획팀",
    "tags": [
      "cabin",
      "climate"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00093"
      }
    ]
  },
  {
    "id": "FEAT-00095",
    "name": "배터리 급속충전 예열",
    "description": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Premium",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00096",
    "name": "예측 공조",
    "description": "일정·날씨·배터리 상태를 이용해 탑승 전 공조를 제안",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Premium",
    "version": "0.3.0",
    "lifecycle": "PROPOSED",
    "owner": "Climate기획팀",
    "tags": [
      "cabin",
      "climate"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00095"
      }
    ]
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
    "controlPoints": [
      "Flag",
      "Parameter"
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
    "id": "FEAT-00101",
    "name": "스마트폰 디지털 키",
    "description": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "country": "US",
    "vehicleModel": "GN8",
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
    "id": "FEAT-00102",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "country": "US",
    "vehicleModel": "GN8",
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
    "id": "FEAT-00103",
    "name": "스마트폰 디지털 키",
    "description": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "country": "US",
    "vehicleModel": "GN8",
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
    "id": "FEAT-00104",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "country": "US",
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
    "id": "FEAT-00105",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "country": "CA",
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
    "id": "FEAT-00106",
    "name": "스마트폰 디지털 키",
    "description": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "country": "CA",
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
    "id": "FEAT-00107",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "country": "CA",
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
    "id": "FEAT-00108",
    "name": "스마트폰 디지털 키",
    "description": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "country": "CA",
    "vehicleModel": "GN8",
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
    "id": "FEAT-00109",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "country": "CA",
    "vehicleModel": "GN8",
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
    "id": "FEAT-00110",
    "name": "스마트폰 디지털 키",
    "description": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "country": "CA",
    "vehicleModel": "GN8",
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
    "id": "FEAT-00111",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "country": "CA",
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
    "id": "FEAT-00112",
    "name": "스마트폰 디지털 키",
    "description": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "country": "JP",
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
    "id": "FEAT-00113",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "country": "JP",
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
    "id": "FEAT-00114",
    "name": "스마트폰 디지털 키",
    "description": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "country": "JP",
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
    "id": "FEAT-00115",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "country": "JP",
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
    "id": "FEAT-00116",
    "name": "스마트폰 디지털 키",
    "description": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "country": "JP",
    "vehicleModel": "GN8",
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
    "id": "FEAT-00117",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "country": "JP",
    "vehicleModel": "GN8",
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
    "id": "FEAT-00118",
    "name": "스마트폰 디지털 키",
    "description": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "country": "JP",
    "vehicleModel": "GN8",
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
    "id": "FEAT-00119",
    "name": "스마트폰 디지털 키",
    "description": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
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
    "id": "FEAT-00120",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "country": "US",
    "vehicleModel": "CE1",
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
    "id": "FEAT-00121",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "country": "CA",
    "vehicleModel": "CE1",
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
    "id": "FEAT-00122",
    "name": "스노우 주행 모드",
    "description": "저마찰 노면에서 구동력·회생제동·차체 자세를 통합 제어",
    "country": "KR",
    "vehicleModel": "EV9",
    "trim": "Premium",
    "version": "2.0.0",
    "lifecycle": "APPROVED",
    "owner": "Vehicle Dynamics팀",
    "tags": [
      "chassis",
      "snow-mode"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00123"
      }
    ]
  },
  {
    "id": "FEAT-00123",
    "name": "배터리 급속충전 예열",
    "description": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "country": "KR",
    "vehicleModel": "EV9",
    "trim": "Premium",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00124",
    "name": "스노우 주행 모드",
    "description": "저마찰 노면에서 구동력·회생제동·차체 자세를 통합 제어",
    "country": "EU",
    "vehicleModel": "EV9",
    "trim": "Premium",
    "version": "2.0.0",
    "lifecycle": "APPROVED",
    "owner": "Vehicle Dynamics팀",
    "tags": [
      "chassis",
      "snow-mode"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00125"
      }
    ]
  },
  {
    "id": "FEAT-00125",
    "name": "배터리 급속충전 예열",
    "description": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "country": "EU",
    "vehicleModel": "EV9",
    "trim": "Premium",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00126",
    "name": "배터리 급속충전 예열",
    "description": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "country": "KR",
    "vehicleModel": "EV6",
    "trim": "Premium",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00127",
    "name": "예측 공조",
    "description": "일정·날씨·배터리 상태를 이용해 탑승 전 공조를 제안",
    "country": "KR",
    "vehicleModel": "EV6",
    "trim": "Premium",
    "version": "0.3.0",
    "lifecycle": "PROPOSED",
    "owner": "Climate기획팀",
    "tags": [
      "cabin",
      "climate"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00126"
      }
    ]
  },
  {
    "id": "FEAT-00128",
    "name": "예측 공조",
    "description": "일정·날씨·배터리 상태를 이용해 탑승 전 공조를 제안",
    "country": "KR",
    "vehicleModel": "EV9",
    "trim": "Premium",
    "version": "0.3.0",
    "lifecycle": "PROPOSED",
    "owner": "Climate기획팀",
    "tags": [
      "cabin",
      "climate"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00123"
      }
    ]
  },
  {
    "id": "FEAT-00129",
    "name": "배터리 급속충전 예열",
    "description": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "country": "US",
    "vehicleModel": "EV6",
    "trim": "Premium",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00130",
    "name": "예측 공조",
    "description": "일정·날씨·배터리 상태를 이용해 탑승 전 공조를 제안",
    "country": "US",
    "vehicleModel": "EV6",
    "trim": "Premium",
    "version": "0.3.0",
    "lifecycle": "PROPOSED",
    "owner": "Climate기획팀",
    "tags": [
      "cabin",
      "climate"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00129"
      }
    ]
  },
  {
    "id": "FEAT-00131",
    "name": "배터리 급속충전 예열",
    "description": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "country": "US",
    "vehicleModel": "EV9",
    "trim": "Premium",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00132",
    "name": "예측 공조",
    "description": "일정·날씨·배터리 상태를 이용해 탑승 전 공조를 제안",
    "country": "US",
    "vehicleModel": "EV9",
    "trim": "Premium",
    "version": "0.3.0",
    "lifecycle": "PROPOSED",
    "owner": "Climate기획팀",
    "tags": [
      "cabin",
      "climate"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00131"
      }
    ]
  },
  {
    "id": "FEAT-00133",
    "name": "배터리 급속충전 예열",
    "description": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "country": "EU",
    "vehicleModel": "EV6",
    "trim": "Premium",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00134",
    "name": "예측 공조",
    "description": "일정·날씨·배터리 상태를 이용해 탑승 전 공조를 제안",
    "country": "EU",
    "vehicleModel": "EV6",
    "trim": "Premium",
    "version": "0.3.0",
    "lifecycle": "PROPOSED",
    "owner": "Climate기획팀",
    "tags": [
      "cabin",
      "climate"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00133"
      }
    ]
  },
  {
    "id": "FEAT-00135",
    "name": "예측 공조",
    "description": "일정·날씨·배터리 상태를 이용해 탑승 전 공조를 제안",
    "country": "EU",
    "vehicleModel": "EV9",
    "trim": "Premium",
    "version": "0.3.0",
    "lifecycle": "PROPOSED",
    "owner": "Climate기획팀",
    "tags": [
      "cabin",
      "climate"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00125"
      }
    ]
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
      "Flag",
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
      "Flag",
      "Flag"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00138",
    "name": "운전자 모니터링 시스템",
    "description": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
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
        "targetFeatureId": "FEAT-00139"
      }
    ]
  },
  {
    "id": "FEAT-00139",
    "name": "지능형 속도 제한 보조",
    "description": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "1.2.0",
    "lifecycle": "VERIFIED",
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
        "targetFeatureId": "FEAT-00190"
      }
    ]
  },
  {
    "id": "FEAT-00140",
    "name": "자동 긴급 제동",
    "description": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00138"
      }
    ]
  },
  {
    "id": "FEAT-00141",
    "name": "운전자 모니터링 시스템",
    "description": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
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
        "targetFeatureId": "FEAT-00142"
      }
    ]
  },
  {
    "id": "FEAT-00142",
    "name": "지능형 속도 제한 보조",
    "description": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "1.2.0",
    "lifecycle": "VERIFIED",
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
        "targetFeatureId": "FEAT-00191"
      }
    ]
  },
  {
    "id": "FEAT-00143",
    "name": "자동 긴급 제동",
    "description": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": [
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00141"
      }
    ]
  },
  {
    "id": "FEAT-00144",
    "name": "서라운드 뷰 모니터",
    "description": "차량 주변 360도 영상을 운전자에게 제공",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "3.3.0",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision"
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
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00146",
    "name": "주차 충돌방지 보조",
    "description": "주차 중 장애물 충돌 위험 시 제동 지원",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Inspiration",
    "version": "1.6.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "parking",
      "safety"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00147",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Inspiration",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00148",
    "name": "주차 충돌방지 보조",
    "description": "주차 중 장애물 충돌 위험 시 제동 지원",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "1.6.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "parking",
      "safety"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00149",
    "name": "서라운드 뷰 모니터",
    "description": "차량 주변 360도 영상을 운전자에게 제공",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "3.3.0",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision"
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
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00151",
    "name": "주차 충돌방지 보조",
    "description": "주차 중 장애물 충돌 위험 시 제동 지원",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "1.6.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "parking",
      "safety"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00152",
    "name": "서라운드 뷰 모니터",
    "description": "차량 주변 360도 영상을 운전자에게 제공",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "3.3.0",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00153",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00154",
    "name": "주차 충돌방지 보조",
    "description": "주차 중 장애물 충돌 위험 시 제동 지원",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "1.6.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "parking",
      "safety"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00155",
    "name": "서라운드 뷰 모니터",
    "description": "차량 주변 360도 영상을 운전자에게 제공",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "3.3.0",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00156",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00157",
    "name": "주차 충돌방지 보조",
    "description": "주차 중 장애물 충돌 위험 시 제동 지원",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "1.6.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "parking",
      "safety"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00158",
    "name": "서라운드 뷰 모니터",
    "description": "차량 주변 360도 영상을 운전자에게 제공",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "3.3.0",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00159",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00160",
    "name": "주차 충돌방지 보조",
    "description": "주차 중 장애물 충돌 위험 시 제동 지원",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "1.6.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "parking",
      "safety"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00161",
    "name": "서라운드 뷰 모니터",
    "description": "차량 주변 360도 영상을 운전자에게 제공",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "3.3.0",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00162",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00163",
    "name": "차로 유지 보조",
    "description": "차선 이탈을 감지해 조향을 보조",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Calligraphy",
    "version": "3.8.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "lane-assist"
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00164",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "US",
    "vehicleModel": "CE1",
    "trim": "Premium",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00165",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "CA",
    "vehicleModel": "CE1",
    "trim": "Premium",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00166",
    "name": "운전자 모니터링 시스템",
    "description": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "country": "KR",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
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
        "targetFeatureId": "FEAT-00193"
      }
    ]
  },
  {
    "id": "FEAT-00167",
    "name": "운전자 모니터링 시스템",
    "description": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "country": "US",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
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
        "targetFeatureId": "FEAT-00194"
      }
    ]
  },
  {
    "id": "FEAT-00168",
    "name": "운전자 모니터링 시스템",
    "description": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "country": "CA",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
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
        "targetFeatureId": "FEAT-00195"
      }
    ]
  },
  {
    "id": "FEAT-00169",
    "name": "운전자 모니터링 시스템",
    "description": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "country": "JP",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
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
        "targetFeatureId": "FEAT-00196"
      }
    ]
  },
  {
    "id": "FEAT-00170",
    "name": "운전자 모니터링 시스템",
    "description": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "country": "AU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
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
        "targetFeatureId": "FEAT-00197"
      }
    ]
  },
  {
    "id": "FEAT-00171",
    "name": "운전자 모니터링 시스템",
    "description": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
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
        "targetFeatureId": "FEAT-00198"
      }
    ]
  },
  {
    "id": "FEAT-00172",
    "name": "운전자 모니터링 시스템",
    "description": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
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
        "targetFeatureId": "FEAT-00199"
      }
    ]
  },
  {
    "id": "FEAT-00173",
    "name": "운전자 모니터링 시스템",
    "description": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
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
        "targetFeatureId": "FEAT-00200"
      }
    ]
  },
  {
    "id": "FEAT-00174",
    "name": "배터리 급속충전 예열",
    "description": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "SX(O)",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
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
    "id": "FEAT-00177",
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
    "id": "FEAT-00178",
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
    "id": "FEAT-00179",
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
    "id": "FEAT-00180",
    "name": "배터리 급속충전 예열",
    "description": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "country": "CA",
    "vehicleModel": "EV5",
    "trim": "AWD",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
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
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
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
    "controlPoints": [
      "Flag",
      "Parameter"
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
    "version": "5.5.0",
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
    "controlPoints": [
      "Flag",
      "Parameter"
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
    "version": "5.5.0",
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
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "id": "FEAT-00187",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "KR",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00188",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "US",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00189",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00190",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "country": "KR",
    "vehicleModel": "NX4 PE",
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
    "id": "FEAT-00191",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "country": "AU",
    "vehicleModel": "NX4 PE",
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
    "id": "FEAT-00192",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "KR",
    "vehicleModel": "NE PE",
    "trim": "Prestige",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00193",
    "name": "지능형 속도 제한 보조",
    "description": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "country": "KR",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "1.2.0",
    "lifecycle": "VERIFIED",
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
        "targetFeatureId": "FEAT-00239"
      }
    ]
  },
  {
    "id": "FEAT-00194",
    "name": "지능형 속도 제한 보조",
    "description": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "country": "US",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "1.2.0",
    "lifecycle": "VERIFIED",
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
        "targetFeatureId": "FEAT-00240"
      }
    ]
  },
  {
    "id": "FEAT-00195",
    "name": "지능형 속도 제한 보조",
    "description": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "country": "CA",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "1.2.0",
    "lifecycle": "VERIFIED",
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
        "targetFeatureId": "FEAT-00241"
      }
    ]
  },
  {
    "id": "FEAT-00196",
    "name": "지능형 속도 제한 보조",
    "description": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "country": "JP",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "1.2.0",
    "lifecycle": "VERIFIED",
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
        "targetFeatureId": "FEAT-00242"
      }
    ]
  },
  {
    "id": "FEAT-00197",
    "name": "지능형 속도 제한 보조",
    "description": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "country": "AU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "1.2.0",
    "lifecycle": "VERIFIED",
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
        "targetFeatureId": "FEAT-00243"
      }
    ]
  },
  {
    "id": "FEAT-00198",
    "name": "지능형 속도 제한 보조",
    "description": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "1.2.0",
    "lifecycle": "VERIFIED",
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
        "targetFeatureId": "FEAT-00244"
      }
    ]
  },
  {
    "id": "FEAT-00199",
    "name": "지능형 속도 제한 보조",
    "description": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "1.2.0",
    "lifecycle": "VERIFIED",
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
        "targetFeatureId": "FEAT-00245"
      }
    ]
  },
  {
    "id": "FEAT-00200",
    "name": "지능형 속도 제한 보조",
    "description": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "1.2.0",
    "lifecycle": "VERIFIED",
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
        "targetFeatureId": "FEAT-00246"
      }
    ]
  },
  {
    "id": "FEAT-00201",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "US",
    "vehicleModel": "CT2",
    "trim": "Limited",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00202",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "CA",
    "vehicleModel": "CT2",
    "trim": "Limited",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00203",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "JP",
    "vehicleModel": "GN8",
    "trim": "Executive",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00204",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "CA",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00205",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00206",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00207",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00208",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00209",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "JP",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00210",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "AU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00211",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00212",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00213",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00214",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Long Range",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00215",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Long Range",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00216",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "Premium",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00217",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Premium",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00218",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "Premium",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00219",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Premium",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00220",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "Premium",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00221",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Premium",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00222",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "US",
    "vehicleModel": "CT2",
    "trim": "Executive",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00223",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "US",
    "vehicleModel": "GN8",
    "trim": "Limited",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00224",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "US",
    "vehicleModel": "GN8",
    "trim": "Executive",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00225",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "CA",
    "vehicleModel": "CT2",
    "trim": "Executive",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00226",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "CA",
    "vehicleModel": "GN8",
    "trim": "Limited",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00227",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "CA",
    "vehicleModel": "GN8",
    "trim": "Executive",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00228",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "JP",
    "vehicleModel": "CT2",
    "trim": "Limited",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00229",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "JP",
    "vehicleModel": "CT2",
    "trim": "Executive",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00230",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "JP",
    "vehicleModel": "GN8",
    "trim": "Limited",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00231",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "US",
    "vehicleModel": "CE1",
    "trim": "Limited",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00232",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "CA",
    "vehicleModel": "CE1",
    "trim": "Limited",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00233",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "KR",
    "vehicleModel": "EV9",
    "trim": "Premium",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00234",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "EU",
    "vehicleModel": "EV9",
    "trim": "Premium",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00235",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "KR",
    "vehicleModel": "EV6",
    "trim": "Premium",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00236",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "US",
    "vehicleModel": "EV6",
    "trim": "Premium",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00237",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "US",
    "vehicleModel": "EV9",
    "trim": "Premium",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00238",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "EU",
    "vehicleModel": "EV6",
    "trim": "Premium",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00239",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "country": "KR",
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
    "id": "FEAT-00240",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "country": "US",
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
    "id": "FEAT-00241",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "country": "CA",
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
    "id": "FEAT-00242",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "country": "JP",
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
    "id": "FEAT-00243",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "country": "AU",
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
    "id": "FEAT-00244",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "country": "ME",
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
    "id": "FEAT-00245",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "country": "ME",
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
    "id": "FEAT-00246",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "country": "ME",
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
    "id": "FEAT-00247",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "SX(O)",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00248",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "CA",
    "vehicleModel": "EV5",
    "trim": "AWD",
    "version": "5.5.0",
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
  },
  {
    "id": "FEAT-00249",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "5.5.0",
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
] as const

export const availableFeatures: Feature[] = featureRows.map((feature) => ({
  ...feature,
  tags: [...feature.tags],
  controlPoints: [...feature.controlPoints],
  relations: feature.relations.map((relation) => ({ ...relation })),
}))

const featureById = new Map(availableFeatures.map((feature) => [feature.id, feature]))

type CatalogFixtureRow = Omit<Catalog, 'features'> & { featureIds: string[] }

const hydrateCatalog = (row: CatalogFixtureRow): Catalog => {
  const { featureIds, ...catalog } = row
  return {
    ...catalog,
    tags: [...catalog.tags],
    features: featureIds.map((featureId) => featureById.get(featureId)).filter((feature): feature is Feature => Boolean(feature)),
  }
}

const initialCatalogRows: CatalogFixtureRow[] = [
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
    "lifecycle": "APPROVED",
    "catalogType": "PACKAGE",
    "validFrom": "2027-01-15",
    "validTo": "2027-12-31",
    "featureIds": [
      "FEAT-00001",
      "FEAT-00002"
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
    "featureIds": [
      "FEAT-00004",
      "FEAT-00084"
    ]
  },
  {
    "id": "CAT-00003",
    "name": "EU Safety Package",
    "description": "EU GSR 대응 안전 기능 패키지",
    "country": "EU",
    "vehicleModel": "NE PE",
    "trim": "Premium",
    "version": "2.6.0",
    "tags": [
      "adas",
      "safety"
    ],
    "salesType": "구매",
    "owner": "ADAS상품기획팀",
    "lifecycle": "VERIFIED",
    "catalogType": "PACKAGE",
    "validFrom": "2027-03-01",
    "validTo": "2027-12-31",
    "featureIds": [
      "FEAT-00007",
      "FEAT-00006"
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
    "featureIds": [
      "FEAT-00008"
    ]
  },
  {
    "id": "CAT-00005",
    "name": "Urban Comfort Concept",
    "description": "도심 생활형 공조·에너지 Feature 선행 상품",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "Premium",
    "version": "1.1.0",
    "tags": [
      "comfort",
      "cabin"
    ],
    "salesType": "체험",
    "owner": "선행상품기획팀",
    "lifecycle": "PROPOSED",
    "catalogType": "PACKAGE",
    "validFrom": "2029-02-01",
    "validTo": "2029-12-31",
    "featureIds": [
      "FEAT-00085",
      "FEAT-00086"
    ]
  },
  {
    "id": "CAT-00006",
    "name": "Canada Winter Performance Pack",
    "description": "저온·눈길 주행과 배터리 성능을 묶은 겨울 패키지",
    "country": "CA",
    "vehicleModel": "EV5",
    "trim": "AWD",
    "version": "2.0.0",
    "tags": [
      "winter",
      "handling"
    ],
    "salesType": "구매",
    "owner": "EV상품팀",
    "lifecycle": "APPROVED",
    "catalogType": "PACKAGE",
    "validFrom": "2028-10-01",
    "validTo": "2029-04-30",
    "featureIds": [
      "FEAT-00019",
      "FEAT-00097"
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
    "featureIds": [
      "FEAT-00011",
      "FEAT-00098"
    ]
  },
  {
    "id": "CAT-00008",
    "name": "EU GSR2 Safety Suite",
    "description": "EU GSR2 대응 DMS·ISA·AEB 안전 구성",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "1.2.0",
    "tags": [
      "adas",
      "safety"
    ],
    "salesType": "구매",
    "owner": "ADAS상품기획팀",
    "lifecycle": "VERIFIED",
    "catalogType": "PACKAGE",
    "validFrom": "2028-03-01",
    "validTo": "2029-12-31",
    "featureIds": [
      "FEAT-00010",
      "FEAT-00015",
      "FEAT-00050"
    ]
  },
  {
    "id": "CAT-00009",
    "name": "Global Emergency Safety",
    "description": "AEB와 eCall을 기본 제공하는 글로벌 안전 번들",
    "country": "KR",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "1.0.0",
    "tags": [
      "safety",
      "care"
    ],
    "salesType": "구매",
    "owner": "ADAS상품기획팀",
    "lifecycle": "RELEASED",
    "catalogType": "PACKAGE",
    "validFrom": "2028-01-01",
    "validTo": "2029-12-31",
    "featureIds": [
      "FEAT-00009",
      "FEAT-00016"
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
    "validFrom": "2026-01-01",
    "validTo": "2027-12-31",
    "featureIds": [
      "FEAT-00017"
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
    "validFrom": "2020-07-01",
    "validTo": "2024-12-31",
    "featureIds": [
      "FEAT-00018"
    ]
  },
  {
    "id": "CAT-00012",
    "name": "전방 안전거리 케어",
    "description": "전방 안전거리 확대 기능을 제공하는 안전 상품",
    "country": "KR",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "1.3.0",
    "tags": [
      "adas",
      "safety",
      "care"
    ],
    "salesType": "구매",
    "owner": "선행상품기획팀",
    "lifecycle": "RELEASED",
    "catalogType": "SINGLE",
    "validFrom": "2027-01-01",
    "validTo": "2028-12-31",
    "featureIds": [
      "FEAT-00021"
    ]
  }
]

export const initialCatalogs: Catalog[] = initialCatalogRows.map(hydrateCatalog)

export const scene1bTargetCatalog: Catalog = hydrateCatalog({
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
  "featureIds": [
    "FEAT-00022",
    "FEAT-00023",
    "FEAT-00024"
  ]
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
  owner: '',
  lifecycle: NEW_CATALOG_LIFECYCLE,
  catalogType: '',
  validFrom: '',
  validTo: '',
  features: [],
})
