// Source: Feature_Catalog_BOM_DATASET_v0.81.xlsx / Feature Registry의 모든 Feature Version (scripts/generate_mock_fixtures.py로 생성)
export type RegistryDatasetRow = {
  featureId: string
  name: string
  description: string
  requirementId: string
  country: string
  vehicleModel: string
  trim: string
  version: string
  owner: string
  tags: string[]
  asil: string
  upgVc: string
  baselineId: string
  lifecycle: string
  functions: { functionId: string; functionName: string; swId: string; swVersion: string; controllerPartNo: string; purpose: string }[]
  controlPoints: string[]
  relations: { type: 'REQUIRES' | 'EXCLUDES'; targetFeatureId: string }[]
}

export const registryDatasetRows: RegistryDatasetRow[] = [
  {
    "featureId": "FEAT-00001",
    "name": "원격 스마트 주차 보조",
    "description": "차량 외부에서 전·후진 주차를 제어",
    "requirementId": "REQ-PARK-0101",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "2.1.0",
    "baselineId": "BOM-00001",
    "lifecycle": "VERIFIED",
    "owner": "Parking기획팀",
    "tags": [
      "parking",
      "remote-control"
    ],
    "asil": "B",
    "upgVc": "F111A111001",
    "functions": [
      {
        "functionId": "FUNC-000001",
        "functionName": "Remote Parking App 기능",
        "swId": "SW-RSPA-APP",
        "swVersion": "2.1.4",
        "controllerPartNo": "99211-NX400",
        "purpose": "원격 스마트 주차 보조 구현"
      },
      {
        "functionId": "FUNC-000002",
        "functionName": "Vehicle Control Service 기능",
        "swId": "SW-VEHCTRL",
        "swVersion": "5.3.1",
        "controllerPartNo": "99211-NX400",
        "purpose": "원격 스마트 주차 보조 구현"
      },
      {
        "functionId": "FUNC-000003",
        "functionName": "RSPA HMI 기능",
        "swId": "SW-RSPA-HMI",
        "swVersion": "1.3.0",
        "controllerPartNo": "96560-NX410",
        "purpose": "원격 스마트 주차 보조 구현"
      }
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
    "featureId": "FEAT-00001",
    "name": "원격 스마트 주차 보조",
    "description": "차량 외부에서 전·후진 주차를 제어하고, 원격 조작 입력 해제 시 차량 정지 조건을 명시",
    "requirementId": "REQ-PARK-0101",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "2.2.0",
    "baselineId": "BOM-00002",
    "lifecycle": "VERIFIED",
    "owner": "Parking기획팀",
    "tags": [
      "parking",
      "remote-control",
      "input-release-stop"
    ],
    "asil": "B",
    "upgVc": "F111A111001",
    "functions": [
      {
        "functionId": "FUNC-000004",
        "functionName": "Remote Parking App 기능",
        "swId": "SW-RSPA-APP",
        "swVersion": "2.2.0",
        "controllerPartNo": "99211-NX400",
        "purpose": "원격 스마트 주차 보조 구현"
      },
      {
        "functionId": "FUNC-000002",
        "functionName": "Vehicle Control Service 기능",
        "swId": "SW-VEHCTRL",
        "swVersion": "5.3.1",
        "controllerPartNo": "99211-NX400",
        "purpose": "원격 스마트 주차 보조 구현"
      },
      {
        "functionId": "FUNC-000003",
        "functionName": "RSPA HMI 기능",
        "swId": "SW-RSPA-HMI",
        "swVersion": "1.3.0",
        "controllerPartNo": "96560-NX410",
        "purpose": "원격 스마트 주차 보조 구현"
      }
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
    "featureId": "FEAT-00002",
    "name": "주차 충돌방지 보조",
    "description": "주차 중 장애물 충돌 위험 시 제동 지원",
    "requirementId": "REQ-SAFE-0204",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "1.5.0",
    "baselineId": "BOM-00003",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "parking",
      "safety"
    ],
    "asil": "C",
    "upgVc": "F111A112001",
    "functions": [
      {
        "functionId": "FUNC-000007",
        "functionName": "Parking Collision App 기능",
        "swId": "SW-PCA-APP",
        "swVersion": "1.5.6",
        "controllerPartNo": "99211-NX400",
        "purpose": "주차 충돌방지 보조 구현"
      },
      {
        "functionId": "FUNC-000008",
        "functionName": "USS Service 기능",
        "swId": "SW-USS-SVC",
        "swVersion": "2.2.0",
        "controllerPartNo": "99211-NX400",
        "purpose": "주차 충돌방지 보조 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00002",
    "name": "주차 충돌방지 보조",
    "description": "주차 중 장애물 충돌 위험 시 제동을 지원하며, 장애물 감지 신뢰도 저하 시 경고·제동 제한 조건을 명시",
    "requirementId": "REQ-SAFE-0204",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "1.6.0",
    "baselineId": "BOM-00004",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "parking",
      "safety",
      "sensor-confidence"
    ],
    "asil": "C",
    "upgVc": "F111A112001",
    "functions": [
      {
        "functionId": "FUNC-000009",
        "functionName": "Parking Collision App 기능",
        "swId": "SW-PCA-APP",
        "swVersion": "1.6.0",
        "controllerPartNo": "99211-NX400",
        "purpose": "주차 충돌방지 보조 구현"
      },
      {
        "functionId": "FUNC-000008",
        "functionName": "USS Service 기능",
        "swId": "SW-USS-SVC",
        "swVersion": "2.2.0",
        "controllerPartNo": "99211-NX400",
        "purpose": "주차 충돌방지 보조 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00003",
    "name": "서라운드 뷰 모니터",
    "description": "차량 주변 360도 영상을 운전자에게 제공",
    "requirementId": "REQ-VIS-0311",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Inspiration",
    "version": "3.2.0",
    "baselineId": "BOM-00005",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision"
    ],
    "asil": "QM",
    "upgVc": "F211A115001",
    "functions": [
      {
        "functionId": "FUNC-000011",
        "functionName": "Surround View App 기능",
        "swId": "SW-SVM-APP",
        "swVersion": "3.2.1",
        "controllerPartNo": "96560-NX410",
        "purpose": "서라운드 뷰 모니터 구현"
      },
      {
        "functionId": "FUNC-000012",
        "functionName": "Camera ECU Firmware 기능",
        "swId": "SW-CAMERA-FW",
        "swVersion": "8.1.0",
        "controllerPartNo": "95790-NX300",
        "purpose": "서라운드 뷰 모니터 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00003",
    "name": "서라운드 뷰 모니터",
    "description": "차량 주변 360도 영상을 운전자에게 제공하고, 저속 주차 중 화면 전환 조건을 명시",
    "requirementId": "REQ-VIS-0311",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Inspiration",
    "version": "3.3.0",
    "baselineId": "BOM-00006",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision",
      "low-speed-view"
    ],
    "asil": "QM",
    "upgVc": "F211A115001",
    "functions": [
      {
        "functionId": "FUNC-000013",
        "functionName": "Surround View App 기능",
        "swId": "SW-SVM-APP",
        "swVersion": "3.3.0",
        "controllerPartNo": "96560-NX410",
        "purpose": "서라운드 뷰 모니터 구현"
      },
      {
        "functionId": "FUNC-000012",
        "functionName": "Camera ECU Firmware 기능",
        "swId": "SW-CAMERA-FW",
        "swVersion": "8.1.0",
        "controllerPartNo": "95790-NX300",
        "purpose": "서라운드 뷰 모니터 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00004",
    "name": "고속도로 주행 보조 2",
    "description": "고속도로에서 차간거리·차로·차선변경 보조",
    "requirementId": "REQ-ADAS-0402",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Calligraphy",
    "version": "4.0.1",
    "baselineId": "BOM-00007",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "highway"
    ],
    "asil": "C",
    "upgVc": "F111A212001",
    "functions": [
      {
        "functionId": "FUNC-000015",
        "functionName": "Highway Assist App 기능",
        "swId": "SW-HDA2-APP",
        "swVersion": "4.0.5",
        "controllerPartNo": "99211-GN700",
        "purpose": "고속도로 주행 보조 2 구현"
      },
      {
        "functionId": "FUNC-000016",
        "functionName": "ADAS Firmware 기능",
        "swId": "SW-ADAS-FW",
        "swVersion": "11.0.0",
        "controllerPartNo": "99211-GN700",
        "purpose": "고속도로 주행 보조 2 구현"
      }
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
    "featureId": "FEAT-00004",
    "name": "고속도로 주행 보조 2",
    "description": "고속도로에서 차간거리·차로·차선변경을 보조하며, 차로변경 실행 전 운전자 확인 조건을 명시",
    "requirementId": "REQ-ADAS-0402",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Calligraphy",
    "version": "4.1.0",
    "baselineId": "BOM-00008",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "highway",
      "driver-confirmation"
    ],
    "asil": "C",
    "upgVc": "F111A212001",
    "functions": [
      {
        "functionId": "FUNC-000017",
        "functionName": "Highway Assist App 기능",
        "swId": "SW-HDA2-APP",
        "swVersion": "4.1.0",
        "controllerPartNo": "99211-GN700",
        "purpose": "고속도로 주행 보조 2 구현"
      },
      {
        "functionId": "FUNC-000016",
        "functionName": "ADAS Firmware 기능",
        "swId": "SW-ADAS-FW",
        "swVersion": "11.0.0",
        "controllerPartNo": "99211-GN700",
        "purpose": "고속도로 주행 보조 2 구현"
      }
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
    "featureId": "FEAT-00005",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "requirementId": "REQ-ADAS-0501",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Premium",
    "version": "5.4.2",
    "baselineId": "BOM-00009",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgVc": "F111A212002",
    "functions": [
      {
        "functionId": "FUNC-000019",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700",
        "purpose": "스마트 크루즈 컨트롤 구현"
      },
      {
        "functionId": "FUNC-000020",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700",
        "purpose": "스마트 크루즈 컨트롤 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00005",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도를 유지하며, 정지 후 재출발 시 운전자 확인 조건을 명시",
    "requirementId": "REQ-ADAS-0501",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Premium",
    "version": "5.5.0",
    "baselineId": "BOM-00010",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control",
      "restart-confirmation"
    ],
    "asil": "C",
    "upgVc": "F111A212002",
    "functions": [
      {
        "functionId": "FUNC-000021",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.5.0",
        "controllerPartNo": "99211-GN700",
        "purpose": "스마트 크루즈 컨트롤 구현"
      },
      {
        "functionId": "FUNC-000020",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700",
        "purpose": "스마트 크루즈 컨트롤 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00008",
    "name": "실외 V2L 전원 공급",
    "description": "구동 배터리 전력을 외부 기기에 공급",
    "requirementId": "REQ-EV-1001",
    "country": "KR",
    "vehicleModel": "NE PE",
    "trim": "Prestige",
    "version": "3.0.0",
    "baselineId": "BOM-00014",
    "lifecycle": "APPROVED",
    "owner": "EV기획팀",
    "tags": [
      "energy",
      "v2l"
    ],
    "asil": "B",
    "upgVc": "F511A118001",
    "functions": [],
    "controlPoints": [],
    "relations": []
  },
  {
    "featureId": "FEAT-00010",
    "name": "운전자 모니터링 시스템",
    "description": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "requirementId": "REQ-DMS-1201",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "2.0.0",
    "baselineId": "BOM-00016",
    "lifecycle": "DEVELOPING",
    "owner": "Cabin안전기획팀",
    "tags": [
      "safety",
      "driver-monitoring"
    ],
    "asil": "C",
    "upgVc": "F331A125001",
    "functions": [
      {
        "functionId": "FUNC-000033",
        "functionName": "Driver Monitoring System App 기능",
        "swId": "SW-DMS-APP",
        "swVersion": "2.0.0",
        "controllerPartNo": "95770-MX200",
        "purpose": "운전자 모니터링 시스템 구현"
      },
      {
        "functionId": "FUNC-000034",
        "functionName": "Driver Monitoring System Service 기능",
        "swId": "SW-DMS-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "95770-MX200",
        "purpose": "운전자 모니터링 시스템 구현"
      }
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
    "featureId": "FEAT-00011",
    "name": "스마트폰 디지털 키",
    "description": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "requirementId": "REQ-KEY-1301",
    "country": "US",
    "vehicleModel": "CT2",
    "trim": "Limited",
    "version": "1.3.0",
    "baselineId": "BOM-00017",
    "lifecycle": "DEVELOPING",
    "owner": "Digital Key기획팀",
    "tags": [
      "body",
      "digital-key"
    ],
    "asil": "QM",
    "upgVc": "F411A226001",
    "functions": [
      {
        "functionId": "FUNC-000035",
        "functionName": "Phone as Key App 기능",
        "swId": "SW-PAK-APP",
        "swVersion": "1.3.0",
        "controllerPartNo": "95400-CT500",
        "purpose": "스마트폰 디지털 키 구현"
      },
      {
        "functionId": "FUNC-000036",
        "functionName": "Phone as Key Service 기능",
        "swId": "SW-PAK-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "95400-CT500",
        "purpose": "스마트폰 디지털 키 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00012",
    "name": "전자식 차동 제한 제어",
    "description": "노면과 주행 모드에 따라 좌우 구동 토크를 배분",
    "requirementId": "REQ-CHS-1401",
    "country": "CA",
    "vehicleModel": "EV5",
    "trim": "AWD GT",
    "version": "1.1.0",
    "baselineId": "BOM-00018",
    "lifecycle": "APPROVED",
    "owner": "Driving성능팀",
    "tags": [
      "chassis",
      "handling"
    ],
    "asil": "B",
    "upgVc": "F511A221001",
    "functions": [],
    "controlPoints": [],
    "relations": []
  },
  {
    "featureId": "FEAT-00013",
    "name": "예측 공조",
    "description": "일정·날씨·배터리 상태를 이용해 탑승 전 공조를 제안",
    "requirementId": "REQ-HVAC-1501",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "SX(O)",
    "version": "0.3.0",
    "baselineId": "미발급",
    "lifecycle": "PROPOSED",
    "owner": "Climate기획팀",
    "tags": [
      "cabin",
      "climate"
    ],
    "asil": "QM",
    "upgVc": "F631A124001",
    "functions": [],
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
    "featureId": "FEAT-00014",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "requirementId": "REQ-HMI-1601",
    "country": "JP",
    "vehicleModel": "GN8",
    "trim": "Executive",
    "version": "1.0.0",
    "baselineId": "BOM-00020",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgVc": "F211A215001",
    "functions": [
      {
        "functionId": "FUNC-000041",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700",
        "purpose": "증강현실 HUD 내비게이션 구현"
      },
      {
        "functionId": "FUNC-000042",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700",
        "purpose": "증강현실 HUD 내비게이션 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00015",
    "name": "지능형 속도 제한 보조",
    "description": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "requirementId": "REQ-ISA-1701",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "1.2.0",
    "baselineId": "BOM-00021",
    "lifecycle": "DEVELOPING",
    "owner": "Regulation기획팀",
    "tags": [
      "adas",
      "speed-assist"
    ],
    "asil": "C",
    "upgVc": "F111A427001",
    "functions": [
      {
        "functionId": "FUNC-000043",
        "functionName": "Intelligent Speed Assistance App 기능",
        "swId": "SW-ISA-APP",
        "swVersion": "1.2.0",
        "controllerPartNo": "99211-MX800",
        "purpose": "지능형 속도 제한 보조 구현"
      },
      {
        "functionId": "FUNC-000044",
        "functionName": "Intelligent Speed Assistance Service 기능",
        "swId": "SW-ISA-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99211-MX800",
        "purpose": "지능형 속도 제한 보조 구현"
      }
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
    "featureId": "FEAT-00017",
    "name": "후석 엔터테인먼트 Gen1",
    "description": "구형 후석 디스플레이에 로컬 미디어와 미러링 제공",
    "requirementId": "REQ-RSE-1901",
    "country": "US",
    "vehicleModel": "LX2",
    "trim": "Limited",
    "version": "2.5.0",
    "baselineId": "BOM-00023",
    "lifecycle": "DEPRECATED",
    "owner": "Infotainment상품팀",
    "tags": [
      "ivi",
      "rear-seat",
      "entertainment"
    ],
    "asil": "QM",
    "upgVc": "F211A217001",
    "functions": [
      {
        "functionId": "FUNC-000047",
        "functionName": "Rear Seat Entertainment Gen1 App 기능",
        "swId": "SW-RSE-APP",
        "swVersion": "2.5.0",
        "controllerPartNo": "96560-MX700",
        "purpose": "후석 엔터테인먼트 Gen1 구현"
      },
      {
        "functionId": "FUNC-000048",
        "functionName": "Rear Seat Entertainment Gen1 Service 기능",
        "swId": "SW-RSE-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "96560-MX700",
        "purpose": "후석 엔터테인먼트 Gen1 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Flag"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00018",
    "name": "레거시 원격 시동 Gen1",
    "description": "3G 기반 구형 원격 시동 서비스로 통신망 종료에 따라 폐기",
    "requirementId": "REQ-RST-2001",
    "country": "US",
    "vehicleModel": "DM",
    "trim": "Premium",
    "version": "1.8.4",
    "baselineId": "BOM-00024",
    "lifecycle": "RETIRED",
    "owner": "Legacy Service팀",
    "tags": [
      "body",
      "remote-start"
    ],
    "asil": "QM",
    "upgVc": "F411A329001",
    "functions": [
      {
        "functionId": "FUNC-000049",
        "functionName": "Legacy Remote Start Gen1 App 기능",
        "swId": "SW-RSTART-APP",
        "swVersion": "1.8.4",
        "controllerPartNo": "95400-LG100",
        "purpose": "레거시 원격 시동 Gen1 구현"
      },
      {
        "functionId": "FUNC-000050",
        "functionName": "Legacy Remote Start Gen1 Service 기능",
        "swId": "SW-RSTART-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "95400-LG100",
        "purpose": "레거시 원격 시동 Gen1 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00019",
    "name": "스노우 주행 모드",
    "description": "저마찰 노면에서 구동력·회생제동·차체 자세를 통합 제어",
    "requirementId": "REQ-SNOW-2101",
    "country": "CA",
    "vehicleModel": "EV5",
    "trim": "AWD",
    "version": "2.0.0",
    "baselineId": "미발급",
    "lifecycle": "PROPOSED",
    "owner": "Vehicle Dynamics팀",
    "tags": [
      "chassis",
      "snow-mode"
    ],
    "asil": "B",
    "upgVc": "F511A222001",
    "functions": [],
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
    "featureId": "FEAT-00020",
    "name": "배터리 급속충전 예열",
    "description": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "requirementId": "REQ-BAT-2201",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Long Range",
    "version": "0.2.0",
    "baselineId": "미발급",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "asil": "QM",
    "upgVc": "F711A119001",
    "functions": [],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00187",
    "name": "급가속 억제",
    "description": "가속페달을 급격하게 밟아도 구동 토크와 가속도 상승을 완만하게 조절",
    "requirementId": "REQ-CARE-2401",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "1.0.0",
    "baselineId": "BOM-00228",
    "lifecycle": "RELEASED",
    "owner": "차량제어상품기획팀",
    "tags": [
      "adas",
      "acceleration-control"
    ],
    "asil": "B",
    "upgVc": "F511A323001",
    "functions": [
      {
        "functionId": "FUNC-000058",
        "functionName": "Acceleration Suppression 기능",
        "swId": "SW-CARE-AAS-APP",
        "swVersion": "1.4.2",
        "controllerPartNo": "39110-NX500",
        "purpose": "급가속 억제 구현"
      },
      {
        "functionId": "FUNC-000059",
        "functionName": "Torque Ramp Service 기능",
        "swId": "SW-CARE-TORQUE-SVC",
        "swVersion": "2.1.3",
        "controllerPartNo": "39110-NX500",
        "purpose": "급가속 억제 구현"
      }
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
    "featureId": "FEAT-00188",
    "name": "IC·JC 경로 사전안내",
    "description": "고속도로 주행 중 전방 IC·JC 진입·진출 방향, 남은 거리와 필요한 차선을 실제 차선 형태로 IVI에 사전 안내",
    "requirementId": "REQ-CARE-2501",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "1.0.0",
    "baselineId": "BOM-00229",
    "lifecycle": "RELEASED",
    "owner": "IVI상품기획팀",
    "tags": [
      "navigation",
      "lane-guidance"
    ],
    "asil": "QM",
    "upgVc": "F211A116001",
    "functions": [
      {
        "functionId": "FUNC-000060",
        "functionName": "Highway Detailed Guidance 기능",
        "swId": "SW-CARE-HNAV-APP",
        "swVersion": "3.2.0",
        "controllerPartNo": "96560-NX410",
        "purpose": "고속도로 IC·JC 상세 안내 구현"
      },
      {
        "functionId": "FUNC-000061",
        "functionName": "Highway Map Guidance Service 기능",
        "swId": "SW-CARE-MAP-SVC",
        "swVersion": "5.8.1",
        "controllerPartNo": "96560-NX410",
        "purpose": "고속도로 IC·JC 상세 안내 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00025",
    "name": "전방 안전거리 확대",
    "description": "전방 차량과의 목표 차간거리를 기존보다 크게 설정하고 주행 중 해당 거리를 유지하도록 속도를 조절",
    "requirementId": "REQ-CARE-2301",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "1.0.0",
    "baselineId": "BOM-00031",
    "lifecycle": "RELEASED",
    "owner": "ADAS상품기획팀",
    "tags": [
      "adas",
      "distance-control"
    ],
    "asil": "B",
    "upgVc": "F111A114002",
    "functions": [
      {
        "functionId": "FUNC-000062",
        "functionName": "Extended Gap Control 기능",
        "swId": "SW-CARE-SDIST-APP",
        "swVersion": "1.2.1",
        "controllerPartNo": "99211-NX400",
        "purpose": "전방 안전거리 확대 구현"
      },
      {
        "functionId": "FUNC-000063",
        "functionName": "SCC Policy Adapter 기능",
        "swId": "SW-CARE-SCC-ADP",
        "swVersion": "2.3.0",
        "controllerPartNo": "99211-NX400",
        "purpose": "전방 안전거리 확대 구현"
      }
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
    "featureId": "FEAT-00026",
    "name": "급가속 억제",
    "description": "가속페달을 급격하게 밟아도 구동 토크와 가속도 상승을 완만하게 조절",
    "requirementId": "REQ-CARE-2401",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "1.0.0",
    "baselineId": "BOM-00032",
    "lifecycle": "RELEASED",
    "owner": "차량제어상품기획팀",
    "tags": [
      "adas",
      "acceleration-control"
    ],
    "asil": "B",
    "upgVc": "F511A323002",
    "functions": [
      {
        "functionId": "FUNC-000064",
        "functionName": "Acceleration Suppression 기능",
        "swId": "SW-CARE-AAS-APP",
        "swVersion": "1.4.2",
        "controllerPartNo": "39110-NX500",
        "purpose": "급가속 억제 구현"
      },
      {
        "functionId": "FUNC-000065",
        "functionName": "Torque Ramp Service 기능",
        "swId": "SW-CARE-TORQUE-SVC",
        "swVersion": "2.1.3",
        "controllerPartNo": "39110-NX500",
        "purpose": "급가속 억제 구현"
      }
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
    "featureId": "FEAT-00027",
    "name": "고속도로 IC·JC 상세 안내",
    "description": "고속도로 주행 중 전방 IC·JC 정보, 진행 방향, 확대 지도 및 권장 차로를 IVI에 상세 표시",
    "requirementId": "REQ-CARE-2501",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "1.0.0",
    "baselineId": "BOM-00033",
    "lifecycle": "RELEASED",
    "owner": "IVI상품기획팀",
    "tags": [
      "navigation",
      "lane-guidance"
    ],
    "asil": "QM",
    "upgVc": "F211A116002",
    "functions": [
      {
        "functionId": "FUNC-000066",
        "functionName": "Highway Detailed Guidance 기능",
        "swId": "SW-CARE-HNAV-APP",
        "swVersion": "3.2.0",
        "controllerPartNo": "96560-NX410",
        "purpose": "고속도로 IC·JC 상세 안내 구현"
      },
      {
        "functionId": "FUNC-000067",
        "functionName": "Highway Map Guidance Service 기능",
        "swId": "SW-CARE-MAP-SVC",
        "swVersion": "5.8.1",
        "controllerPartNo": "96560-NX410",
        "purpose": "고속도로 IC·JC 상세 안내 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00028",
    "name": "전방 안전거리 확대",
    "description": "전방 차량과의 목표 차간거리를 기존보다 크게 설정하고 주행 중 해당 거리를 유지하도록 속도를 조절",
    "requirementId": "REQ-CARE-2301",
    "country": "US",
    "vehicleModel": "NX4 PE",
    "trim": "Limited",
    "version": "1.0.0",
    "baselineId": "BOM-00034",
    "lifecycle": "RELEASED",
    "owner": "ADAS상품기획팀",
    "tags": [
      "adas",
      "distance-control"
    ],
    "asil": "B",
    "upgVc": "F111A114003",
    "functions": [
      {
        "functionId": "FUNC-000068",
        "functionName": "Extended Gap Control 기능",
        "swId": "SW-CARE-SDIST-APP",
        "swVersion": "1.2.1",
        "controllerPartNo": "99211-NX400",
        "purpose": "전방 안전거리 확대 구현"
      },
      {
        "functionId": "FUNC-000069",
        "functionName": "SCC Policy Adapter 기능",
        "swId": "SW-CARE-SCC-ADP",
        "swVersion": "2.3.0",
        "controllerPartNo": "99211-NX400",
        "purpose": "전방 안전거리 확대 구현"
      }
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
    "featureId": "FEAT-00029",
    "name": "급가속 억제",
    "description": "가속페달을 급격하게 밟아도 구동 토크와 가속도 상승을 완만하게 조절",
    "requirementId": "REQ-CARE-2401",
    "country": "US",
    "vehicleModel": "NX4 PE",
    "trim": "Limited",
    "version": "1.0.0",
    "baselineId": "BOM-00035",
    "lifecycle": "RELEASED",
    "owner": "차량제어상품기획팀",
    "tags": [
      "adas",
      "acceleration-control"
    ],
    "asil": "B",
    "upgVc": "F511A323003",
    "functions": [
      {
        "functionId": "FUNC-000070",
        "functionName": "Acceleration Suppression 기능",
        "swId": "SW-CARE-AAS-APP",
        "swVersion": "1.4.2",
        "controllerPartNo": "39110-NX500",
        "purpose": "급가속 억제 구현"
      },
      {
        "functionId": "FUNC-000071",
        "functionName": "Torque Ramp Service 기능",
        "swId": "SW-CARE-TORQUE-SVC",
        "swVersion": "2.1.3",
        "controllerPartNo": "39110-NX500",
        "purpose": "급가속 억제 구현"
      }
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
    "featureId": "FEAT-00030",
    "name": "고속도로 IC·JC 상세 안내",
    "description": "고속도로 주행 중 전방 IC·JC 정보, 진행 방향, 확대 지도 및 권장 차로를 IVI에 상세 표시",
    "requirementId": "REQ-CARE-2501",
    "country": "US",
    "vehicleModel": "NX4 PE",
    "trim": "Limited",
    "version": "1.0.0",
    "baselineId": "BOM-00036",
    "lifecycle": "RELEASED",
    "owner": "IVI상품기획팀",
    "tags": [
      "navigation",
      "lane-guidance"
    ],
    "asil": "QM",
    "upgVc": "F211A116003",
    "functions": [
      {
        "functionId": "FUNC-000072",
        "functionName": "Highway Detailed Guidance 기능",
        "swId": "SW-CARE-HNAV-APP",
        "swVersion": "3.2.0",
        "controllerPartNo": "96560-NX410",
        "purpose": "고속도로 IC·JC 상세 안내 구현"
      },
      {
        "functionId": "FUNC-000073",
        "functionName": "Highway Map Guidance Service 기능",
        "swId": "SW-CARE-MAP-SVC",
        "swVersion": "5.8.1",
        "controllerPartNo": "96560-NX410",
        "purpose": "고속도로 IC·JC 상세 안내 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00031",
    "name": "전방 안전거리 확대",
    "description": "전방 차량과의 목표 차간거리를 기존보다 크게 설정하고 주행 중 해당 거리를 유지하도록 속도를 조절",
    "requirementId": "REQ-CARE-2301",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Highlander",
    "version": "1.0.0",
    "baselineId": "BOM-00037",
    "lifecycle": "RELEASED",
    "owner": "ADAS상품기획팀",
    "tags": [
      "adas",
      "distance-control"
    ],
    "asil": "B",
    "upgVc": "F111A114004",
    "functions": [
      {
        "functionId": "FUNC-000074",
        "functionName": "Extended Gap Control 기능",
        "swId": "SW-CARE-SDIST-APP",
        "swVersion": "1.2.1",
        "controllerPartNo": "99211-NX400",
        "purpose": "전방 안전거리 확대 구현"
      },
      {
        "functionId": "FUNC-000075",
        "functionName": "SCC Policy Adapter 기능",
        "swId": "SW-CARE-SCC-ADP",
        "swVersion": "2.3.0",
        "controllerPartNo": "99211-NX400",
        "purpose": "전방 안전거리 확대 구현"
      }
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
    "featureId": "FEAT-00032",
    "name": "급가속 억제",
    "description": "가속페달을 급격하게 밟아도 구동 토크와 가속도 상승을 완만하게 조절",
    "requirementId": "REQ-CARE-2401",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Highlander",
    "version": "1.0.0",
    "baselineId": "BOM-00038",
    "lifecycle": "RELEASED",
    "owner": "차량제어상품기획팀",
    "tags": [
      "adas",
      "acceleration-control"
    ],
    "asil": "B",
    "upgVc": "F511A323004",
    "functions": [
      {
        "functionId": "FUNC-000076",
        "functionName": "Acceleration Suppression 기능",
        "swId": "SW-CARE-AAS-APP",
        "swVersion": "1.4.2",
        "controllerPartNo": "39110-NX500",
        "purpose": "급가속 억제 구현"
      },
      {
        "functionId": "FUNC-000077",
        "functionName": "Torque Ramp Service 기능",
        "swId": "SW-CARE-TORQUE-SVC",
        "swVersion": "2.1.3",
        "controllerPartNo": "39110-NX500",
        "purpose": "급가속 억제 구현"
      }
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
    "featureId": "FEAT-00033",
    "name": "고속도로 IC·JC 상세 안내",
    "description": "고속도로 주행 중 전방 IC·JC 정보, 진행 방향, 확대 지도 및 권장 차로를 IVI에 상세 표시",
    "requirementId": "REQ-CARE-2501",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Highlander",
    "version": "1.0.0",
    "baselineId": "BOM-00039",
    "lifecycle": "RELEASED",
    "owner": "IVI상품기획팀",
    "tags": [
      "navigation",
      "lane-guidance"
    ],
    "asil": "QM",
    "upgVc": "F211A116004",
    "functions": [
      {
        "functionId": "FUNC-000078",
        "functionName": "Highway Detailed Guidance 기능",
        "swId": "SW-CARE-HNAV-APP",
        "swVersion": "3.2.0",
        "controllerPartNo": "96560-NX410",
        "purpose": "고속도로 IC·JC 상세 안내 구현"
      },
      {
        "functionId": "FUNC-000079",
        "functionName": "Highway Map Guidance Service 기능",
        "swId": "SW-CARE-MAP-SVC",
        "swVersion": "5.8.1",
        "controllerPartNo": "96560-NX410",
        "purpose": "고속도로 IC·JC 상세 안내 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00060",
    "name": "운전자 모니터링 시스템",
    "description": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "requirementId": "REQ-DMS-1201",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Prestige",
    "version": "2.0.0",
    "baselineId": "BOM-00076",
    "lifecycle": "DEVELOPING",
    "owner": "Cabin안전기획팀",
    "tags": [
      "safety",
      "driver-monitoring"
    ],
    "asil": "C",
    "upgVc": "F331A125002",
    "functions": [
      {
        "functionId": "FUNC-000164",
        "functionName": "Driver Monitoring System App 기능",
        "swId": "SW-DMS-APP",
        "swVersion": "2.0.0",
        "controllerPartNo": "95770-MX200",
        "purpose": "운전자 모니터링 시스템 구현"
      },
      {
        "functionId": "FUNC-000165",
        "functionName": "Driver Monitoring System Service 기능",
        "swId": "SW-DMS-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "95770-MX200",
        "purpose": "운전자 모니터링 시스템 구현"
      }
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
    "featureId": "FEAT-00061",
    "name": "운전자 모니터링 시스템",
    "description": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "requirementId": "REQ-DMS-1201",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Exclusive",
    "version": "2.0.0",
    "baselineId": "BOM-00077",
    "lifecycle": "DEVELOPING",
    "owner": "Cabin안전기획팀",
    "tags": [
      "safety",
      "driver-monitoring"
    ],
    "asil": "C",
    "upgVc": "F331A125003",
    "functions": [
      {
        "functionId": "FUNC-000166",
        "functionName": "Driver Monitoring System App 기능",
        "swId": "SW-DMS-APP",
        "swVersion": "2.0.0",
        "controllerPartNo": "95770-MX200",
        "purpose": "운전자 모니터링 시스템 구현"
      },
      {
        "functionId": "FUNC-000167",
        "functionName": "Driver Monitoring System Service 기능",
        "swId": "SW-DMS-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "95770-MX200",
        "purpose": "운전자 모니터링 시스템 구현"
      }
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
    "featureId": "FEAT-00062",
    "name": "운전자 모니터링 시스템",
    "description": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "requirementId": "REQ-DMS-1201",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Signature",
    "version": "2.0.0",
    "baselineId": "BOM-00078",
    "lifecycle": "DEVELOPING",
    "owner": "Cabin안전기획팀",
    "tags": [
      "safety",
      "driver-monitoring"
    ],
    "asil": "C",
    "upgVc": "F331A125004",
    "functions": [
      {
        "functionId": "FUNC-000168",
        "functionName": "Driver Monitoring System App 기능",
        "swId": "SW-DMS-APP",
        "swVersion": "2.0.0",
        "controllerPartNo": "95770-MX200",
        "purpose": "운전자 모니터링 시스템 구현"
      },
      {
        "functionId": "FUNC-000169",
        "functionName": "Driver Monitoring System Service 기능",
        "swId": "SW-DMS-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "95770-MX200",
        "purpose": "운전자 모니터링 시스템 구현"
      }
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
    "featureId": "FEAT-00064",
    "name": "스마트폰 디지털 키",
    "description": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "requirementId": "REQ-KEY-1301",
    "country": "CA",
    "vehicleModel": "CT2",
    "trim": "Limited",
    "version": "1.3.0",
    "baselineId": "BOM-00080",
    "lifecycle": "DEVELOPING",
    "owner": "Digital Key기획팀",
    "tags": [
      "body",
      "digital-key"
    ],
    "asil": "QM",
    "upgVc": "F411A226002",
    "functions": [
      {
        "functionId": "FUNC-000172",
        "functionName": "Phone as Key App 기능",
        "swId": "SW-PAK-APP",
        "swVersion": "1.3.0",
        "controllerPartNo": "95400-CT500",
        "purpose": "스마트폰 디지털 키 구현"
      },
      {
        "functionId": "FUNC-000173",
        "functionName": "Phone as Key Service 기능",
        "swId": "SW-PAK-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "95400-CT500",
        "purpose": "스마트폰 디지털 키 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00065",
    "name": "지능형 속도 제한 보조",
    "description": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "requirementId": "REQ-ISA-1701",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Prestige",
    "version": "1.2.0",
    "baselineId": "BOM-00081",
    "lifecycle": "DEVELOPING",
    "owner": "Regulation기획팀",
    "tags": [
      "adas",
      "speed-assist"
    ],
    "asil": "C",
    "upgVc": "F111A427002",
    "functions": [
      {
        "functionId": "FUNC-000174",
        "functionName": "Intelligent Speed Assistance App 기능",
        "swId": "SW-ISA-APP",
        "swVersion": "1.2.0",
        "controllerPartNo": "99211-MX800",
        "purpose": "지능형 속도 제한 보조 구현"
      },
      {
        "functionId": "FUNC-000175",
        "functionName": "Intelligent Speed Assistance Service 기능",
        "swId": "SW-ISA-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99211-MX800",
        "purpose": "지능형 속도 제한 보조 구현"
      }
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
    "featureId": "FEAT-00066",
    "name": "지능형 속도 제한 보조",
    "description": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "requirementId": "REQ-ISA-1701",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Exclusive",
    "version": "1.2.0",
    "baselineId": "BOM-00082",
    "lifecycle": "DEVELOPING",
    "owner": "Regulation기획팀",
    "tags": [
      "adas",
      "speed-assist"
    ],
    "asil": "C",
    "upgVc": "F111A427003",
    "functions": [
      {
        "functionId": "FUNC-000176",
        "functionName": "Intelligent Speed Assistance App 기능",
        "swId": "SW-ISA-APP",
        "swVersion": "1.2.0",
        "controllerPartNo": "99211-MX800",
        "purpose": "지능형 속도 제한 보조 구현"
      },
      {
        "functionId": "FUNC-000177",
        "functionName": "Intelligent Speed Assistance Service 기능",
        "swId": "SW-ISA-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99211-MX800",
        "purpose": "지능형 속도 제한 보조 구현"
      }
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
    "featureId": "FEAT-00067",
    "name": "지능형 속도 제한 보조",
    "description": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "requirementId": "REQ-ISA-1701",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Signature",
    "version": "1.2.0",
    "baselineId": "BOM-00083",
    "lifecycle": "DEVELOPING",
    "owner": "Regulation기획팀",
    "tags": [
      "adas",
      "speed-assist"
    ],
    "asil": "C",
    "upgVc": "F111A427004",
    "functions": [
      {
        "functionId": "FUNC-000178",
        "functionName": "Intelligent Speed Assistance App 기능",
        "swId": "SW-ISA-APP",
        "swVersion": "1.2.0",
        "controllerPartNo": "99211-MX800",
        "purpose": "지능형 속도 제한 보조 구현"
      },
      {
        "functionId": "FUNC-000179",
        "functionName": "Intelligent Speed Assistance Service 기능",
        "swId": "SW-ISA-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99211-MX800",
        "purpose": "지능형 속도 제한 보조 구현"
      }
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
    "featureId": "FEAT-00081",
    "name": "후석 엔터테인먼트 Gen1",
    "description": "구형 후석 디스플레이에 로컬 미디어와 미러링 제공",
    "requirementId": "REQ-RSE-1901",
    "country": "CA",
    "vehicleModel": "LX2",
    "trim": "Limited",
    "version": "2.5.0",
    "baselineId": "BOM-00097",
    "lifecycle": "DEPRECATED",
    "owner": "Infotainment상품팀",
    "tags": [
      "ivi",
      "rear-seat",
      "entertainment"
    ],
    "asil": "QM",
    "upgVc": "F211A217002",
    "functions": [
      {
        "functionId": "FUNC-000206",
        "functionName": "Rear Seat Entertainment Gen1 App 기능",
        "swId": "SW-RSE-APP",
        "swVersion": "2.5.0",
        "controllerPartNo": "96560-MX700",
        "purpose": "후석 엔터테인먼트 Gen1 구현"
      },
      {
        "functionId": "FUNC-000207",
        "functionName": "Rear Seat Entertainment Gen1 Service 기능",
        "swId": "SW-RSE-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "96560-MX700",
        "purpose": "후석 엔터테인먼트 Gen1 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Flag"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00082",
    "name": "레거시 원격 시동 Gen1",
    "description": "3G 기반 구형 원격 시동 서비스로 통신망 종료에 따라 폐기",
    "requirementId": "REQ-RST-2001",
    "country": "CA",
    "vehicleModel": "DM",
    "trim": "Premium",
    "version": "1.8.4",
    "baselineId": "BOM-00098",
    "lifecycle": "RETIRED",
    "owner": "Legacy Service팀",
    "tags": [
      "body",
      "remote-start"
    ],
    "asil": "QM",
    "upgVc": "F411A329002",
    "functions": [
      {
        "functionId": "FUNC-000208",
        "functionName": "Legacy Remote Start Gen1 App 기능",
        "swId": "SW-RSTART-APP",
        "swVersion": "1.8.4",
        "controllerPartNo": "95400-LG100",
        "purpose": "레거시 원격 시동 Gen1 구현"
      },
      {
        "functionId": "FUNC-000209",
        "functionName": "Legacy Remote Start Gen1 Service 기능",
        "swId": "SW-RSTART-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "95400-LG100",
        "purpose": "레거시 원격 시동 Gen1 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00083",
    "name": "배터리 급속충전 예열",
    "description": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "requirementId": "REQ-BAT-2201",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "AWD",
    "version": "0.2.0",
    "baselineId": "미발급",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "asil": "QM",
    "upgVc": "F711A119002",
    "functions": [],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00084",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "requirementId": "REQ-ADAS-0501",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Calligraphy",
    "version": "5.4.2",
    "baselineId": "BOM-00100",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgVc": "F111A212003",
    "functions": [
      {
        "functionId": "FUNC-000212",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700",
        "purpose": "스마트 크루즈 컨트롤 구현"
      },
      {
        "functionId": "FUNC-000213",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700",
        "purpose": "스마트 크루즈 컨트롤 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00084",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도를 유지하며, 정지 후 재출발 시 운전자 확인 조건을 명시",
    "requirementId": "REQ-ADAS-0501",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Calligraphy",
    "version": "5.5.0",
    "baselineId": "BOM-00101",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control",
      "restart-confirmation"
    ],
    "asil": "C",
    "upgVc": "F111A212003",
    "functions": [
      {
        "functionId": "FUNC-000214",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.5.0",
        "controllerPartNo": "99211-GN700",
        "purpose": "스마트 크루즈 컨트롤 구현"
      },
      {
        "functionId": "FUNC-000213",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700",
        "purpose": "스마트 크루즈 컨트롤 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00085",
    "name": "배터리 급속충전 예열",
    "description": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "requirementId": "REQ-BAT-2201",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "Premium",
    "version": "0.2.0",
    "baselineId": "미발급",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "asil": "QM",
    "upgVc": "F711A119003",
    "functions": [],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00086",
    "name": "예측 공조",
    "description": "일정·날씨·배터리 상태를 이용해 탑승 전 공조를 제안",
    "requirementId": "REQ-HVAC-1501",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "Premium",
    "version": "0.3.0",
    "baselineId": "미발급",
    "lifecycle": "PROPOSED",
    "owner": "Climate기획팀",
    "tags": [
      "cabin",
      "climate"
    ],
    "asil": "QM",
    "upgVc": "F631A124002",
    "functions": [],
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
    "featureId": "FEAT-00087",
    "name": "배터리 급속충전 예열",
    "description": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "requirementId": "REQ-BAT-2201",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Premium",
    "version": "0.2.0",
    "baselineId": "미발급",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "asil": "QM",
    "upgVc": "F711A119004",
    "functions": [],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00097",
    "name": "전자식 차동 제한 제어",
    "description": "노면과 주행 모드에 따라 좌우 구동 토크를 배분",
    "requirementId": "REQ-CHS-1401",
    "country": "CA",
    "vehicleModel": "EV5",
    "trim": "AWD",
    "version": "1.1.0",
    "baselineId": "BOM-00114",
    "lifecycle": "APPROVED",
    "owner": "Driving성능팀",
    "tags": [
      "chassis",
      "handling"
    ],
    "asil": "B",
    "upgVc": "F511A221002",
    "functions": [],
    "controlPoints": [],
    "relations": []
  },
  {
    "featureId": "FEAT-00098",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "requirementId": "REQ-HMI-1601",
    "country": "US",
    "vehicleModel": "CT2",
    "trim": "Limited",
    "version": "1.0.0",
    "baselineId": "BOM-00115",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgVc": "F211A215002",
    "functions": [
      {
        "functionId": "FUNC-000242",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700",
        "purpose": "증강현실 HUD 내비게이션 구현"
      },
      {
        "functionId": "FUNC-000243",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700",
        "purpose": "증강현실 HUD 내비게이션 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00099",
    "name": "스마트폰 디지털 키",
    "description": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "requirementId": "REQ-KEY-1301",
    "country": "US",
    "vehicleModel": "CT2",
    "trim": "Executive",
    "version": "1.3.0",
    "baselineId": "BOM-00116",
    "lifecycle": "DEVELOPING",
    "owner": "Digital Key기획팀",
    "tags": [
      "body",
      "digital-key"
    ],
    "asil": "QM",
    "upgVc": "F411A226003",
    "functions": [
      {
        "functionId": "FUNC-000244",
        "functionName": "Phone as Key App 기능",
        "swId": "SW-PAK-APP",
        "swVersion": "1.3.0",
        "controllerPartNo": "95400-CT500",
        "purpose": "스마트폰 디지털 키 구현"
      },
      {
        "functionId": "FUNC-000245",
        "functionName": "Phone as Key Service 기능",
        "swId": "SW-PAK-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "95400-CT500",
        "purpose": "스마트폰 디지털 키 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00100",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "requirementId": "REQ-HMI-1601",
    "country": "US",
    "vehicleModel": "CT2",
    "trim": "Executive",
    "version": "1.0.0",
    "baselineId": "BOM-00117",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgVc": "F211A215003",
    "functions": [
      {
        "functionId": "FUNC-000246",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700",
        "purpose": "증강현실 HUD 내비게이션 구현"
      },
      {
        "functionId": "FUNC-000247",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700",
        "purpose": "증강현실 HUD 내비게이션 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00122",
    "name": "스노우 주행 모드",
    "description": "저마찰 노면에서 구동력·회생제동·차체 자세를 통합 제어",
    "requirementId": "REQ-SNOW-2101",
    "country": "KR",
    "vehicleModel": "EV9",
    "trim": "Premium",
    "version": "2.0.0",
    "baselineId": "미발급",
    "lifecycle": "PROPOSED",
    "owner": "Vehicle Dynamics팀",
    "tags": [
      "chassis",
      "snow-mode"
    ],
    "asil": "B",
    "upgVc": "F511A222002",
    "functions": [],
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
    "featureId": "FEAT-00123",
    "name": "배터리 급속충전 예열",
    "description": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "requirementId": "REQ-BAT-2201",
    "country": "KR",
    "vehicleModel": "EV9",
    "trim": "Premium",
    "version": "0.2.0",
    "baselineId": "미발급",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "asil": "QM",
    "upgVc": "F711A119009",
    "functions": [],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00124",
    "name": "스노우 주행 모드",
    "description": "저마찰 노면에서 구동력·회생제동·차체 자세를 통합 제어",
    "requirementId": "REQ-SNOW-2101",
    "country": "EU",
    "vehicleModel": "EV9",
    "trim": "Premium",
    "version": "2.0.0",
    "baselineId": "미발급",
    "lifecycle": "PROPOSED",
    "owner": "Vehicle Dynamics팀",
    "tags": [
      "chassis",
      "snow-mode"
    ],
    "asil": "B",
    "upgVc": "F511A222003",
    "functions": [],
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
    "featureId": "FEAT-00125",
    "name": "배터리 급속충전 예열",
    "description": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "requirementId": "REQ-BAT-2201",
    "country": "EU",
    "vehicleModel": "EV9",
    "trim": "Premium",
    "version": "0.2.0",
    "baselineId": "미발급",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "asil": "QM",
    "upgVc": "F711A119010",
    "functions": [],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00136",
    "name": "후석 엔터테인먼트 Gen1",
    "description": "구형 후석 디스플레이에 로컬 미디어와 미러링 제공",
    "requirementId": "REQ-RSE-1901",
    "country": "KR",
    "vehicleModel": "CE1",
    "trim": "Premium",
    "version": "2.5.0",
    "baselineId": "BOM-00153",
    "lifecycle": "DEPRECATED",
    "owner": "Infotainment상품팀",
    "tags": [
      "ivi",
      "rear-seat",
      "entertainment"
    ],
    "asil": "QM",
    "upgVc": "F211A217003",
    "functions": [
      {
        "functionId": "FUNC-000318",
        "functionName": "Rear Seat Entertainment Gen1 App 기능",
        "swId": "SW-RSE-APP",
        "swVersion": "2.5.0",
        "controllerPartNo": "96560-MX700",
        "purpose": "후석 엔터테인먼트 Gen1 구현"
      },
      {
        "functionId": "FUNC-000319",
        "functionName": "Rear Seat Entertainment Gen1 Service 기능",
        "swId": "SW-RSE-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "96560-MX700",
        "purpose": "후석 엔터테인먼트 Gen1 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Flag"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00137",
    "name": "후석 엔터테인먼트 Gen1",
    "description": "구형 후석 디스플레이에 로컬 미디어와 미러링 제공",
    "requirementId": "REQ-RSE-1901",
    "country": "US",
    "vehicleModel": "CE1",
    "trim": "Premium",
    "version": "2.5.0",
    "baselineId": "BOM-00154",
    "lifecycle": "DEPRECATED",
    "owner": "Infotainment상품팀",
    "tags": [
      "ivi",
      "rear-seat",
      "entertainment"
    ],
    "asil": "QM",
    "upgVc": "F211A217004",
    "functions": [
      {
        "functionId": "FUNC-000320",
        "functionName": "Rear Seat Entertainment Gen1 App 기능",
        "swId": "SW-RSE-APP",
        "swVersion": "2.5.0",
        "controllerPartNo": "96560-MX700",
        "purpose": "후석 엔터테인먼트 Gen1 구현"
      },
      {
        "functionId": "FUNC-000321",
        "functionName": "Rear Seat Entertainment Gen1 Service 기능",
        "swId": "SW-RSE-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "96560-MX700",
        "purpose": "후석 엔터테인먼트 Gen1 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Flag"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00144",
    "name": "서라운드 뷰 모니터",
    "description": "차량 주변 360도 영상을 운전자에게 제공",
    "requirementId": "REQ-VIS-0311",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "3.2.0",
    "baselineId": "BOM-00161",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision"
    ],
    "asil": "QM",
    "upgVc": "F211A115002",
    "functions": [
      {
        "functionId": "FUNC-000334",
        "functionName": "Surround View App 기능",
        "swId": "SW-SVM-APP",
        "swVersion": "3.2.1",
        "controllerPartNo": "96560-NX410",
        "purpose": "서라운드 뷰 모니터 구현"
      },
      {
        "functionId": "FUNC-000335",
        "functionName": "Camera ECU Firmware 기능",
        "swId": "SW-CAMERA-FW",
        "swVersion": "8.1.0",
        "controllerPartNo": "95790-NX300",
        "purpose": "서라운드 뷰 모니터 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00144",
    "name": "서라운드 뷰 모니터",
    "description": "차량 주변 360도 영상을 운전자에게 제공하고, 저속 주차 중 화면 전환 조건을 명시",
    "requirementId": "REQ-VIS-0311",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "3.3.0",
    "baselineId": "BOM-00162",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision",
      "low-speed-view"
    ],
    "asil": "QM",
    "upgVc": "F211A115002",
    "functions": [
      {
        "functionId": "FUNC-000336",
        "functionName": "Surround View App 기능",
        "swId": "SW-SVM-APP",
        "swVersion": "3.3.0",
        "controllerPartNo": "96560-NX410",
        "purpose": "서라운드 뷰 모니터 구현"
      },
      {
        "functionId": "FUNC-000335",
        "functionName": "Camera ECU Firmware 기능",
        "swId": "SW-CAMERA-FW",
        "swVersion": "8.1.0",
        "controllerPartNo": "95790-NX300",
        "purpose": "서라운드 뷰 모니터 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00145",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "requirementId": "REQ-ADAS-0501",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "5.4.2",
    "baselineId": "BOM-00163",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgVc": "F111A212004",
    "functions": [
      {
        "functionId": "FUNC-000338",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700",
        "purpose": "스마트 크루즈 컨트롤 구현"
      },
      {
        "functionId": "FUNC-000339",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700",
        "purpose": "스마트 크루즈 컨트롤 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00145",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도를 유지하며, 정지 후 재출발 시 운전자 확인 조건을 명시",
    "requirementId": "REQ-ADAS-0501",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "5.5.0",
    "baselineId": "BOM-00164",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control",
      "restart-confirmation"
    ],
    "asil": "C",
    "upgVc": "F111A212004",
    "functions": [
      {
        "functionId": "FUNC-000340",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.5.0",
        "controllerPartNo": "99211-GN700",
        "purpose": "스마트 크루즈 컨트롤 구현"
      },
      {
        "functionId": "FUNC-000339",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700",
        "purpose": "스마트 크루즈 컨트롤 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00150",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "requirementId": "REQ-ADAS-0501",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "5.4.2",
    "baselineId": "BOM-00173",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgVc": "F111A212006",
    "functions": [
      {
        "functionId": "FUNC-000358",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700",
        "purpose": "스마트 크루즈 컨트롤 구현"
      },
      {
        "functionId": "FUNC-000359",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700",
        "purpose": "스마트 크루즈 컨트롤 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00150",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도를 유지하며, 정지 후 재출발 시 운전자 확인 조건을 명시",
    "requirementId": "REQ-ADAS-0501",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "5.5.0",
    "baselineId": "BOM-00174",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control",
      "restart-confirmation"
    ],
    "asil": "C",
    "upgVc": "F111A212006",
    "functions": [
      {
        "functionId": "FUNC-000360",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.5.0",
        "controllerPartNo": "99211-GN700",
        "purpose": "스마트 크루즈 컨트롤 구현"
      },
      {
        "functionId": "FUNC-000359",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700",
        "purpose": "스마트 크루즈 컨트롤 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00163",
    "name": "차로 유지 보조",
    "description": "차선 이탈을 감지해 조향을 보조",
    "requirementId": "REQ-ADAS-0603",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Calligraphy",
    "version": "3.7.0",
    "baselineId": "BOM-00199",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "lane-assist"
    ],
    "asil": "C",
    "upgVc": "F111A312011",
    "functions": [
      {
        "functionId": "FUNC-000410",
        "functionName": "Lane Keeping App 기능",
        "swId": "SW-LKA-APP",
        "swVersion": "3.7.2",
        "controllerPartNo": "99211-NE500",
        "purpose": "차로 유지 보조 구현"
      },
      {
        "functionId": "FUNC-000411",
        "functionName": "ADAS Firmware 기능",
        "swId": "SW-ADAS-FW",
        "swVersion": "11.0.1",
        "controllerPartNo": "99211-NE500",
        "purpose": "차로 유지 보조 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00163",
    "name": "차로 유지 보조",
    "description": "차선 이탈을 감지해 조향을 보조하며, 차선 인식 신뢰도 저하 시 보조 해제 조건을 명시",
    "requirementId": "REQ-ADAS-0603",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Calligraphy",
    "version": "3.8.0",
    "baselineId": "BOM-00200",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "lane-assist",
      "confidence-release"
    ],
    "asil": "C",
    "upgVc": "F111A312011",
    "functions": [
      {
        "functionId": "FUNC-000412",
        "functionName": "Lane Keeping App 기능",
        "swId": "SW-LKA-APP",
        "swVersion": "3.8.0",
        "controllerPartNo": "99211-NE500",
        "purpose": "차로 유지 보조 구현"
      },
      {
        "functionId": "FUNC-000411",
        "functionName": "ADAS Firmware 기능",
        "swId": "SW-ADAS-FW",
        "swVersion": "11.0.1",
        "controllerPartNo": "99211-NE500",
        "purpose": "차로 유지 보조 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00174",
    "name": "배터리 급속충전 예열",
    "description": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "requirementId": "REQ-BAT-2201",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "SX(O)",
    "version": "0.2.0",
    "baselineId": "미발급",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "asil": "QM",
    "upgVc": "F711A119015",
    "functions": [],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00175",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "requirementId": "REQ-HMI-1601",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "version": "1.0.0",
    "baselineId": "BOM-00214",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgVc": "F211A215015",
    "functions": [
      {
        "functionId": "FUNC-000440",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700",
        "purpose": "증강현실 HUD 내비게이션 구현"
      },
      {
        "functionId": "FUNC-000441",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700",
        "purpose": "증강현실 HUD 내비게이션 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00176",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "requirementId": "REQ-HMI-1601",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Prestige",
    "version": "1.0.0",
    "baselineId": "BOM-00215",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgVc": "F211A215016",
    "functions": [
      {
        "functionId": "FUNC-000442",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700",
        "purpose": "증강현실 HUD 내비게이션 구현"
      },
      {
        "functionId": "FUNC-000443",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700",
        "purpose": "증강현실 HUD 내비게이션 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00177",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "requirementId": "REQ-HMI-1601",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Exclusive",
    "version": "1.0.0",
    "baselineId": "BOM-00216",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgVc": "F211A215017",
    "functions": [
      {
        "functionId": "FUNC-000444",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700",
        "purpose": "증강현실 HUD 내비게이션 구현"
      },
      {
        "functionId": "FUNC-000445",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700",
        "purpose": "증강현실 HUD 내비게이션 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00178",
    "name": "증강현실 HUD 내비게이션",
    "description": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "requirementId": "REQ-HMI-1601",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Signature",
    "version": "1.0.0",
    "baselineId": "BOM-00217",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgVc": "F211A215018",
    "functions": [
      {
        "functionId": "FUNC-000446",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700",
        "purpose": "증강현실 HUD 내비게이션 구현"
      },
      {
        "functionId": "FUNC-000447",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700",
        "purpose": "증강현실 HUD 내비게이션 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00180",
    "name": "배터리 급속충전 예열",
    "description": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "requirementId": "REQ-BAT-2201",
    "country": "CA",
    "vehicleModel": "EV5",
    "trim": "AWD",
    "version": "0.2.0",
    "baselineId": "미발급",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "asil": "QM",
    "upgVc": "F711A119016",
    "functions": [],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00181",
    "name": "전자식 차동 제한 제어",
    "description": "노면과 주행 모드에 따라 좌우 구동 토크를 배분",
    "requirementId": "REQ-CHS-1401",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "version": "1.1.0",
    "baselineId": "BOM-00220",
    "lifecycle": "APPROVED",
    "owner": "Driving성능팀",
    "tags": [
      "chassis",
      "handling"
    ],
    "asil": "B",
    "upgVc": "F511A221003",
    "functions": [],
    "controlPoints": [],
    "relations": []
  },
  {
    "featureId": "FEAT-00182",
    "name": "전자식 차동 제한 제어",
    "description": "노면과 주행 모드에 따라 좌우 구동 토크를 배분",
    "requirementId": "REQ-CHS-1401",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "version": "1.1.0",
    "baselineId": "BOM-00221",
    "lifecycle": "APPROVED",
    "owner": "Driving성능팀",
    "tags": [
      "chassis",
      "handling"
    ],
    "asil": "B",
    "upgVc": "F511A221004",
    "functions": [],
    "controlPoints": [],
    "relations": []
  },
  {
    "featureId": "FEAT-00183",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "requirementId": "REQ-ADAS-0501",
    "country": "US",
    "vehicleModel": "NX4 PE",
    "trim": "Limited",
    "version": "5.4.2",
    "baselineId": "BOM-00222",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgVc": "F111A212013",
    "functions": [
      {
        "functionId": "FUNC-000456",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700",
        "purpose": "스마트 크루즈 컨트롤 구현"
      },
      {
        "functionId": "FUNC-000457",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700",
        "purpose": "스마트 크루즈 컨트롤 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00183",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도를 유지하며, 정지 후 재출발 시 운전자 확인 조건을 명시",
    "requirementId": "REQ-ADAS-0501",
    "country": "US",
    "vehicleModel": "NX4 PE",
    "trim": "Limited",
    "version": "5.5.0",
    "baselineId": "BOM-00223",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control",
      "restart-confirmation"
    ],
    "asil": "C",
    "upgVc": "F111A212013",
    "functions": [
      {
        "functionId": "FUNC-000458",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.5.0",
        "controllerPartNo": "99211-GN700",
        "purpose": "스마트 크루즈 컨트롤 구현"
      },
      {
        "functionId": "FUNC-000457",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700",
        "purpose": "스마트 크루즈 컨트롤 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00184",
    "name": "전자식 차동 제한 제어",
    "description": "노면과 주행 모드에 따라 좌우 구동 토크를 배분",
    "requirementId": "REQ-CHS-1401",
    "country": "US",
    "vehicleModel": "NX4 PE",
    "trim": "Limited",
    "version": "1.1.0",
    "baselineId": "BOM-00224",
    "lifecycle": "APPROVED",
    "owner": "Driving성능팀",
    "tags": [
      "chassis",
      "handling"
    ],
    "asil": "B",
    "upgVc": "F511A221005",
    "functions": [],
    "controlPoints": [],
    "relations": []
  },
  {
    "featureId": "FEAT-00185",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도 유지",
    "requirementId": "REQ-ADAS-0501",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Highlander",
    "version": "5.4.2",
    "baselineId": "BOM-00225",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgVc": "F111A212014",
    "functions": [
      {
        "functionId": "FUNC-000462",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700",
        "purpose": "스마트 크루즈 컨트롤 구현"
      },
      {
        "functionId": "FUNC-000463",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700",
        "purpose": "스마트 크루즈 컨트롤 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00185",
    "name": "스마트 크루즈 컨트롤",
    "description": "선행 차량과의 설정 거리 및 속도를 유지하며, 정지 후 재출발 시 운전자 확인 조건을 명시",
    "requirementId": "REQ-ADAS-0501",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Highlander",
    "version": "5.5.0",
    "baselineId": "BOM-00226",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control",
      "restart-confirmation"
    ],
    "asil": "C",
    "upgVc": "F111A212014",
    "functions": [
      {
        "functionId": "FUNC-000464",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.5.0",
        "controllerPartNo": "99211-GN700",
        "purpose": "스마트 크루즈 컨트롤 구현"
      },
      {
        "functionId": "FUNC-000463",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700",
        "purpose": "스마트 크루즈 컨트롤 구현"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "featureId": "FEAT-00186",
    "name": "전자식 차동 제한 제어",
    "description": "노면과 주행 모드에 따라 좌우 구동 토크를 배분",
    "requirementId": "REQ-CHS-1401",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Highlander",
    "version": "1.1.0",
    "baselineId": "BOM-00227",
    "lifecycle": "APPROVED",
    "owner": "Driving성능팀",
    "tags": [
      "chassis",
      "handling"
    ],
    "asil": "B",
    "upgVc": "F511A221006",
    "functions": [],
    "controlPoints": [],
    "relations": []
  }
]

// 데이터셋의 모든 Feature ID. 시연 중 새 Feature의 ID를 다음 번호로 부여할 때 쓴다.
export const datasetFeatureIds: string[] = [
  "FEAT-00001",
  "FEAT-00002",
  "FEAT-00003",
  "FEAT-00004",
  "FEAT-00005",
  "FEAT-00008",
  "FEAT-00010",
  "FEAT-00011",
  "FEAT-00012",
  "FEAT-00013",
  "FEAT-00014",
  "FEAT-00015",
  "FEAT-00017",
  "FEAT-00018",
  "FEAT-00019",
  "FEAT-00020",
  "FEAT-00189",
  "FEAT-00187",
  "FEAT-00188",
  "FEAT-00025",
  "FEAT-00026",
  "FEAT-00027",
  "FEAT-00028",
  "FEAT-00029",
  "FEAT-00030",
  "FEAT-00031",
  "FEAT-00032",
  "FEAT-00033",
  "FEAT-00060",
  "FEAT-00061",
  "FEAT-00062",
  "FEAT-00064",
  "FEAT-00065",
  "FEAT-00066",
  "FEAT-00067",
  "FEAT-00081",
  "FEAT-00082",
  "FEAT-00083",
  "FEAT-00084",
  "FEAT-00085",
  "FEAT-00086",
  "FEAT-00087",
  "FEAT-00097",
  "FEAT-00098",
  "FEAT-00099",
  "FEAT-00100",
  "FEAT-00122",
  "FEAT-00123",
  "FEAT-00124",
  "FEAT-00125",
  "FEAT-00136",
  "FEAT-00137",
  "FEAT-00144",
  "FEAT-00145",
  "FEAT-00150",
  "FEAT-00163",
  "FEAT-00174",
  "FEAT-00175",
  "FEAT-00176",
  "FEAT-00177",
  "FEAT-00178",
  "FEAT-00180",
  "FEAT-00181",
  "FEAT-00182",
  "FEAT-00183",
  "FEAT-00184",
  "FEAT-00185",
  "FEAT-00186"
]
