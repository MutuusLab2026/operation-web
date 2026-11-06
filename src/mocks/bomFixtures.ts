import type { BomItem } from '../domain/bom'

// Source: Feature_Catalog_BOM_DATASET_v0.81.xlsx / BOM_Item (scripts/generate_mock_fixtures.py로 생성)
// Demo에서 직접 등록하는 Feature(전방 안전거리 3단계)는 예시에서 제외했다.
export const bomItems: BomItem[] = [
  {
    "baselineId": "BOM-00001",
    "featureId": "FEAT-00001",
    "featureName": "원격 스마트 주차 보조",
    "featureDescription": "차량 외부에서 전·후진 주차를 제어",
    "requirementId": "REQ-PARK-0101",
    "version": "2.1.0",
    "lifecycle": "VERIFIED",
    "owner": "Parking기획팀",
    "tags": [
      "parking",
      "remote-control"
    ],
    "asil": "B",
    "upgVc": "F111A111001",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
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
    "baselineId": "BOM-00002",
    "featureId": "FEAT-00001",
    "featureName": "원격 스마트 주차 보조",
    "featureDescription": "차량 외부에서 전·후진 주차를 제어하고, 원격 조작 입력 해제 시 차량 정지 조건을 명시",
    "requirementId": "REQ-PARK-0101",
    "version": "2.2.0",
    "lifecycle": "VERIFIED",
    "owner": "Parking기획팀",
    "tags": [
      "parking",
      "remote-control",
      "input-release-stop"
    ],
    "asil": "B",
    "upgVc": "F111A111001",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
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
    "baselineId": "BOM-00003",
    "featureId": "FEAT-00002",
    "featureName": "주차 충돌방지 보조",
    "featureDescription": "주차 중 장애물 충돌 위험 시 제동 지원",
    "requirementId": "REQ-SAFE-0204",
    "version": "1.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "parking",
      "safety"
    ],
    "asil": "C",
    "upgVc": "F111A112001",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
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
    "baselineId": "BOM-00004",
    "featureId": "FEAT-00002",
    "featureName": "주차 충돌방지 보조",
    "featureDescription": "주차 중 장애물 충돌 위험 시 제동을 지원하며, 장애물 감지 신뢰도 저하 시 경고·제동 제한 조건을 명시",
    "requirementId": "REQ-SAFE-0204",
    "version": "1.6.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "parking",
      "safety",
      "sensor-confidence"
    ],
    "asil": "C",
    "upgVc": "F111A112001",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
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
    "baselineId": "BOM-00005",
    "featureId": "FEAT-00003",
    "featureName": "서라운드 뷰 모니터",
    "featureDescription": "차량 주변 360도 영상을 운전자에게 제공",
    "requirementId": "REQ-VIS-0311",
    "version": "3.2.0",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision"
    ],
    "asil": "QM",
    "upgVc": "F211A115001",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Inspiration",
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
    "baselineId": "BOM-00006",
    "featureId": "FEAT-00003",
    "featureName": "서라운드 뷰 모니터",
    "featureDescription": "차량 주변 360도 영상을 운전자에게 제공하고, 저속 주차 중 화면 전환 조건을 명시",
    "requirementId": "REQ-VIS-0311",
    "version": "3.3.0",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision",
      "low-speed-view"
    ],
    "asil": "QM",
    "upgVc": "F211A115001",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Inspiration",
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
    "baselineId": "BOM-00007",
    "featureId": "FEAT-00004",
    "featureName": "고속도로 주행 보조 2",
    "featureDescription": "고속도로에서 차간거리·차로·차선변경 보조",
    "requirementId": "REQ-ADAS-0402",
    "version": "4.0.1",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "highway"
    ],
    "asil": "C",
    "upgVc": "F111A212001",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Calligraphy",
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
    "baselineId": "BOM-00008",
    "featureId": "FEAT-00004",
    "featureName": "고속도로 주행 보조 2",
    "featureDescription": "고속도로에서 차간거리·차로·차선변경을 보조하며, 차로변경 실행 전 운전자 확인 조건을 명시",
    "requirementId": "REQ-ADAS-0402",
    "version": "4.1.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "highway",
      "driver-confirmation"
    ],
    "asil": "C",
    "upgVc": "F111A212001",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Calligraphy",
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
    "baselineId": "BOM-00009",
    "featureId": "FEAT-00005",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "requirementId": "REQ-ADAS-0501",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgVc": "F111A212002",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Premium",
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
    "baselineId": "BOM-00010",
    "featureId": "FEAT-00005",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도를 유지하며, 정지 후 재출발 시 운전자 확인 조건을 명시",
    "requirementId": "REQ-ADAS-0501",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control",
      "restart-confirmation"
    ],
    "asil": "C",
    "upgVc": "F111A212002",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Premium",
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
    "baselineId": "BOM-00014",
    "featureId": "FEAT-00008",
    "featureName": "실외 V2L 전원 공급",
    "featureDescription": "구동 배터리 전력을 외부 기기에 공급",
    "requirementId": "REQ-EV-1001",
    "version": "3.0.0",
    "lifecycle": "APPROVED",
    "owner": "EV기획팀",
    "tags": [
      "energy",
      "v2l"
    ],
    "asil": "B",
    "upgVc": "F511A118001",
    "country": "KR",
    "vehicleModel": "NE PE",
    "trim": "Prestige",
    "functions": [],
    "controlPoints": [],
    "relations": []
  },
  {
    "baselineId": "BOM-00016",
    "featureId": "FEAT-00010",
    "featureName": "운전자 모니터링 시스템",
    "featureDescription": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "requirementId": "REQ-DMS-1201",
    "version": "2.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "Cabin안전기획팀",
    "tags": [
      "safety",
      "driver-monitoring"
    ],
    "asil": "C",
    "upgVc": "F331A125001",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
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
    "baselineId": "BOM-00017",
    "featureId": "FEAT-00011",
    "featureName": "스마트폰 디지털 키",
    "featureDescription": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "requirementId": "REQ-KEY-1301",
    "version": "1.3.0",
    "lifecycle": "DEVELOPING",
    "owner": "Digital Key기획팀",
    "tags": [
      "body",
      "digital-key"
    ],
    "asil": "QM",
    "upgVc": "F411A226001",
    "country": "US",
    "vehicleModel": "CT2",
    "trim": "Limited",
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
    "baselineId": "BOM-00018",
    "featureId": "FEAT-00012",
    "featureName": "전자식 차동 제한 제어",
    "featureDescription": "노면과 주행 모드에 따라 좌우 구동 토크를 배분",
    "requirementId": "REQ-CHS-1401",
    "version": "1.1.0",
    "lifecycle": "APPROVED",
    "owner": "Driving성능팀",
    "tags": [
      "chassis",
      "handling"
    ],
    "asil": "B",
    "upgVc": "F511A221001",
    "country": "CA",
    "vehicleModel": "EV5",
    "trim": "AWD GT",
    "functions": [],
    "controlPoints": [],
    "relations": []
  },
  {
    "baselineId": "BOM-00020",
    "featureId": "FEAT-00014",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "requirementId": "REQ-HMI-1601",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgVc": "F211A215001",
    "country": "JP",
    "vehicleModel": "GN8",
    "trim": "Executive",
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
    "baselineId": "BOM-00021",
    "featureId": "FEAT-00015",
    "featureName": "지능형 속도 제한 보조",
    "featureDescription": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "requirementId": "REQ-ISA-1701",
    "version": "1.2.0",
    "lifecycle": "DEVELOPING",
    "owner": "Regulation기획팀",
    "tags": [
      "adas",
      "speed-assist"
    ],
    "asil": "C",
    "upgVc": "F111A427001",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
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
    "baselineId": "BOM-00023",
    "featureId": "FEAT-00017",
    "featureName": "후석 엔터테인먼트 Gen1",
    "featureDescription": "구형 후석 디스플레이에 로컬 미디어와 미러링 제공",
    "requirementId": "REQ-RSE-1901",
    "version": "2.5.0",
    "lifecycle": "DEPRECATED",
    "owner": "Infotainment상품팀",
    "tags": [
      "ivi",
      "rear-seat",
      "entertainment"
    ],
    "asil": "QM",
    "upgVc": "F211A217001",
    "country": "US",
    "vehicleModel": "LX2",
    "trim": "Limited",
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
    "baselineId": "BOM-00024",
    "featureId": "FEAT-00018",
    "featureName": "레거시 원격 시동 Gen1",
    "featureDescription": "3G 기반 구형 원격 시동 서비스로 통신망 종료에 따라 폐기",
    "requirementId": "REQ-RST-2001",
    "version": "1.8.4",
    "lifecycle": "RETIRED",
    "owner": "Legacy Service팀",
    "tags": [
      "body",
      "remote-start"
    ],
    "asil": "QM",
    "upgVc": "F411A329001",
    "country": "US",
    "vehicleModel": "DM",
    "trim": "Premium",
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
    "baselineId": "BOM-00029",
    "featureId": "FEAT-00023",
    "featureName": "급가속 억제",
    "featureDescription": "가속페달을 급격하게 밟아도 구동 토크와 가속도 상승을 완만하게 조절",
    "requirementId": "REQ-CARE-2401",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "차량제어상품기획팀",
    "tags": [
      "adas",
      "acceleration-control"
    ],
    "asil": "B",
    "upgVc": "F511A323001",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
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
    "baselineId": "BOM-00030",
    "featureId": "FEAT-00024",
    "featureName": "IC·JC 경로 사전안내",
    "featureDescription": "고속도로 주행 중 전방 IC·JC 진입·진출 방향, 남은 거리와 필요한 차선을 실제 차선 형태로 IVI에 사전 안내",
    "requirementId": "REQ-CARE-2501",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "IVI상품기획팀",
    "tags": [
      "navigation",
      "lane-guidance"
    ],
    "asil": "QM",
    "upgVc": "F211A116001",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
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
    "baselineId": "BOM-00031",
    "featureId": "FEAT-00025",
    "featureName": "전방 안전거리 확대",
    "featureDescription": "전방 차량과의 목표 차간거리를 기존보다 크게 설정하고 주행 중 해당 거리를 유지하도록 속도를 조절",
    "requirementId": "REQ-CARE-2301",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS상품기획팀",
    "tags": [
      "adas",
      "distance-control"
    ],
    "asil": "B",
    "upgVc": "F111A114002",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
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
    "baselineId": "BOM-00032",
    "featureId": "FEAT-00026",
    "featureName": "급가속 억제",
    "featureDescription": "가속페달을 급격하게 밟아도 구동 토크와 가속도 상승을 완만하게 조절",
    "requirementId": "REQ-CARE-2401",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "차량제어상품기획팀",
    "tags": [
      "adas",
      "acceleration-control"
    ],
    "asil": "B",
    "upgVc": "F511A323002",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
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
    "baselineId": "BOM-00033",
    "featureId": "FEAT-00027",
    "featureName": "고속도로 IC·JC 상세 안내",
    "featureDescription": "고속도로 주행 중 전방 IC·JC 정보, 진행 방향, 확대 지도 및 권장 차로를 IVI에 상세 표시",
    "requirementId": "REQ-CARE-2501",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "IVI상품기획팀",
    "tags": [
      "navigation",
      "lane-guidance"
    ],
    "asil": "QM",
    "upgVc": "F211A116002",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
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
    "baselineId": "BOM-00034",
    "featureId": "FEAT-00028",
    "featureName": "전방 안전거리 확대",
    "featureDescription": "전방 차량과의 목표 차간거리를 기존보다 크게 설정하고 주행 중 해당 거리를 유지하도록 속도를 조절",
    "requirementId": "REQ-CARE-2301",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS상품기획팀",
    "tags": [
      "adas",
      "distance-control"
    ],
    "asil": "B",
    "upgVc": "F111A114003",
    "country": "US",
    "vehicleModel": "NX4 PE",
    "trim": "Limited",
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
    "baselineId": "BOM-00035",
    "featureId": "FEAT-00029",
    "featureName": "급가속 억제",
    "featureDescription": "가속페달을 급격하게 밟아도 구동 토크와 가속도 상승을 완만하게 조절",
    "requirementId": "REQ-CARE-2401",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "차량제어상품기획팀",
    "tags": [
      "adas",
      "acceleration-control"
    ],
    "asil": "B",
    "upgVc": "F511A323003",
    "country": "US",
    "vehicleModel": "NX4 PE",
    "trim": "Limited",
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
    "baselineId": "BOM-00036",
    "featureId": "FEAT-00030",
    "featureName": "고속도로 IC·JC 상세 안내",
    "featureDescription": "고속도로 주행 중 전방 IC·JC 정보, 진행 방향, 확대 지도 및 권장 차로를 IVI에 상세 표시",
    "requirementId": "REQ-CARE-2501",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "IVI상품기획팀",
    "tags": [
      "navigation",
      "lane-guidance"
    ],
    "asil": "QM",
    "upgVc": "F211A116003",
    "country": "US",
    "vehicleModel": "NX4 PE",
    "trim": "Limited",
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
    "baselineId": "BOM-00037",
    "featureId": "FEAT-00031",
    "featureName": "전방 안전거리 확대",
    "featureDescription": "전방 차량과의 목표 차간거리를 기존보다 크게 설정하고 주행 중 해당 거리를 유지하도록 속도를 조절",
    "requirementId": "REQ-CARE-2301",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS상품기획팀",
    "tags": [
      "adas",
      "distance-control"
    ],
    "asil": "B",
    "upgVc": "F111A114004",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Highlander",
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
    "baselineId": "BOM-00038",
    "featureId": "FEAT-00032",
    "featureName": "급가속 억제",
    "featureDescription": "가속페달을 급격하게 밟아도 구동 토크와 가속도 상승을 완만하게 조절",
    "requirementId": "REQ-CARE-2401",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "차량제어상품기획팀",
    "tags": [
      "adas",
      "acceleration-control"
    ],
    "asil": "B",
    "upgVc": "F511A323004",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Highlander",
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
    "baselineId": "BOM-00039",
    "featureId": "FEAT-00033",
    "featureName": "고속도로 IC·JC 상세 안내",
    "featureDescription": "고속도로 주행 중 전방 IC·JC 정보, 진행 방향, 확대 지도 및 권장 차로를 IVI에 상세 표시",
    "requirementId": "REQ-CARE-2501",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "IVI상품기획팀",
    "tags": [
      "navigation",
      "lane-guidance"
    ],
    "asil": "QM",
    "upgVc": "F211A116004",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Highlander",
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
    "baselineId": "BOM-00076",
    "featureId": "FEAT-00060",
    "featureName": "운전자 모니터링 시스템",
    "featureDescription": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "requirementId": "REQ-DMS-1201",
    "version": "2.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "Cabin안전기획팀",
    "tags": [
      "safety",
      "driver-monitoring"
    ],
    "asil": "C",
    "upgVc": "F331A125002",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Prestige",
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
    "baselineId": "BOM-00077",
    "featureId": "FEAT-00061",
    "featureName": "운전자 모니터링 시스템",
    "featureDescription": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "requirementId": "REQ-DMS-1201",
    "version": "2.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "Cabin안전기획팀",
    "tags": [
      "safety",
      "driver-monitoring"
    ],
    "asil": "C",
    "upgVc": "F331A125003",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Exclusive",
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
    "baselineId": "BOM-00078",
    "featureId": "FEAT-00062",
    "featureName": "운전자 모니터링 시스템",
    "featureDescription": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "requirementId": "REQ-DMS-1201",
    "version": "2.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "Cabin안전기획팀",
    "tags": [
      "safety",
      "driver-monitoring"
    ],
    "asil": "C",
    "upgVc": "F331A125004",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Signature",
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
    "baselineId": "BOM-00080",
    "featureId": "FEAT-00064",
    "featureName": "스마트폰 디지털 키",
    "featureDescription": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "requirementId": "REQ-KEY-1301",
    "version": "1.3.0",
    "lifecycle": "DEVELOPING",
    "owner": "Digital Key기획팀",
    "tags": [
      "body",
      "digital-key"
    ],
    "asil": "QM",
    "upgVc": "F411A226002",
    "country": "CA",
    "vehicleModel": "CT2",
    "trim": "Limited",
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
    "baselineId": "BOM-00081",
    "featureId": "FEAT-00065",
    "featureName": "지능형 속도 제한 보조",
    "featureDescription": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "requirementId": "REQ-ISA-1701",
    "version": "1.2.0",
    "lifecycle": "DEVELOPING",
    "owner": "Regulation기획팀",
    "tags": [
      "adas",
      "speed-assist"
    ],
    "asil": "C",
    "upgVc": "F111A427002",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Prestige",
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
    "baselineId": "BOM-00082",
    "featureId": "FEAT-00066",
    "featureName": "지능형 속도 제한 보조",
    "featureDescription": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "requirementId": "REQ-ISA-1701",
    "version": "1.2.0",
    "lifecycle": "DEVELOPING",
    "owner": "Regulation기획팀",
    "tags": [
      "adas",
      "speed-assist"
    ],
    "asil": "C",
    "upgVc": "F111A427003",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Exclusive",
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
    "baselineId": "BOM-00083",
    "featureId": "FEAT-00067",
    "featureName": "지능형 속도 제한 보조",
    "featureDescription": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "requirementId": "REQ-ISA-1701",
    "version": "1.2.0",
    "lifecycle": "DEVELOPING",
    "owner": "Regulation기획팀",
    "tags": [
      "adas",
      "speed-assist"
    ],
    "asil": "C",
    "upgVc": "F111A427004",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Signature",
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
    "baselineId": "BOM-00097",
    "featureId": "FEAT-00081",
    "featureName": "후석 엔터테인먼트 Gen1",
    "featureDescription": "구형 후석 디스플레이에 로컬 미디어와 미러링 제공",
    "requirementId": "REQ-RSE-1901",
    "version": "2.5.0",
    "lifecycle": "DEPRECATED",
    "owner": "Infotainment상품팀",
    "tags": [
      "ivi",
      "rear-seat",
      "entertainment"
    ],
    "asil": "QM",
    "upgVc": "F211A217002",
    "country": "CA",
    "vehicleModel": "LX2",
    "trim": "Limited",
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
    "baselineId": "BOM-00098",
    "featureId": "FEAT-00082",
    "featureName": "레거시 원격 시동 Gen1",
    "featureDescription": "3G 기반 구형 원격 시동 서비스로 통신망 종료에 따라 폐기",
    "requirementId": "REQ-RST-2001",
    "version": "1.8.4",
    "lifecycle": "RETIRED",
    "owner": "Legacy Service팀",
    "tags": [
      "body",
      "remote-start"
    ],
    "asil": "QM",
    "upgVc": "F411A329002",
    "country": "CA",
    "vehicleModel": "DM",
    "trim": "Premium",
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
    "baselineId": "BOM-00100",
    "featureId": "FEAT-00084",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "requirementId": "REQ-ADAS-0501",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgVc": "F111A212003",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Calligraphy",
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
    "baselineId": "BOM-00101",
    "featureId": "FEAT-00084",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도를 유지하며, 정지 후 재출발 시 운전자 확인 조건을 명시",
    "requirementId": "REQ-ADAS-0501",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control",
      "restart-confirmation"
    ],
    "asil": "C",
    "upgVc": "F111A212003",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Calligraphy",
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
    "baselineId": "BOM-00114",
    "featureId": "FEAT-00097",
    "featureName": "전자식 차동 제한 제어",
    "featureDescription": "노면과 주행 모드에 따라 좌우 구동 토크를 배분",
    "requirementId": "REQ-CHS-1401",
    "version": "1.1.0",
    "lifecycle": "APPROVED",
    "owner": "Driving성능팀",
    "tags": [
      "chassis",
      "handling"
    ],
    "asil": "B",
    "upgVc": "F511A221002",
    "country": "CA",
    "vehicleModel": "EV5",
    "trim": "AWD",
    "functions": [],
    "controlPoints": [],
    "relations": []
  },
  {
    "baselineId": "BOM-00115",
    "featureId": "FEAT-00098",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "requirementId": "REQ-HMI-1601",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgVc": "F211A215002",
    "country": "US",
    "vehicleModel": "CT2",
    "trim": "Limited",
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
    "baselineId": "BOM-00116",
    "featureId": "FEAT-00099",
    "featureName": "스마트폰 디지털 키",
    "featureDescription": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "requirementId": "REQ-KEY-1301",
    "version": "1.3.0",
    "lifecycle": "DEVELOPING",
    "owner": "Digital Key기획팀",
    "tags": [
      "body",
      "digital-key"
    ],
    "asil": "QM",
    "upgVc": "F411A226003",
    "country": "US",
    "vehicleModel": "CT2",
    "trim": "Executive",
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
    "baselineId": "BOM-00117",
    "featureId": "FEAT-00100",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "requirementId": "REQ-HMI-1601",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgVc": "F211A215003",
    "country": "US",
    "vehicleModel": "CT2",
    "trim": "Executive",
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
    "baselineId": "BOM-00153",
    "featureId": "FEAT-00136",
    "featureName": "후석 엔터테인먼트 Gen1",
    "featureDescription": "구형 후석 디스플레이에 로컬 미디어와 미러링 제공",
    "requirementId": "REQ-RSE-1901",
    "version": "2.5.0",
    "lifecycle": "DEPRECATED",
    "owner": "Infotainment상품팀",
    "tags": [
      "ivi",
      "rear-seat",
      "entertainment"
    ],
    "asil": "QM",
    "upgVc": "F211A217003",
    "country": "KR",
    "vehicleModel": "CE1",
    "trim": "Premium",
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
    "baselineId": "BOM-00154",
    "featureId": "FEAT-00137",
    "featureName": "후석 엔터테인먼트 Gen1",
    "featureDescription": "구형 후석 디스플레이에 로컬 미디어와 미러링 제공",
    "requirementId": "REQ-RSE-1901",
    "version": "2.5.0",
    "lifecycle": "DEPRECATED",
    "owner": "Infotainment상품팀",
    "tags": [
      "ivi",
      "rear-seat",
      "entertainment"
    ],
    "asil": "QM",
    "upgVc": "F211A217004",
    "country": "US",
    "vehicleModel": "CE1",
    "trim": "Premium",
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
    "baselineId": "BOM-00161",
    "featureId": "FEAT-00144",
    "featureName": "서라운드 뷰 모니터",
    "featureDescription": "차량 주변 360도 영상을 운전자에게 제공",
    "requirementId": "REQ-VIS-0311",
    "version": "3.2.0",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision"
    ],
    "asil": "QM",
    "upgVc": "F211A115002",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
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
    "baselineId": "BOM-00162",
    "featureId": "FEAT-00144",
    "featureName": "서라운드 뷰 모니터",
    "featureDescription": "차량 주변 360도 영상을 운전자에게 제공하고, 저속 주차 중 화면 전환 조건을 명시",
    "requirementId": "REQ-VIS-0311",
    "version": "3.3.0",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision",
      "low-speed-view"
    ],
    "asil": "QM",
    "upgVc": "F211A115002",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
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
    "baselineId": "BOM-00163",
    "featureId": "FEAT-00145",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "requirementId": "REQ-ADAS-0501",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgVc": "F111A212004",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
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
    "baselineId": "BOM-00164",
    "featureId": "FEAT-00145",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도를 유지하며, 정지 후 재출발 시 운전자 확인 조건을 명시",
    "requirementId": "REQ-ADAS-0501",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control",
      "restart-confirmation"
    ],
    "asil": "C",
    "upgVc": "F111A212004",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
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
    "baselineId": "BOM-00173",
    "featureId": "FEAT-00150",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "requirementId": "REQ-ADAS-0501",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgVc": "F111A212006",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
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
    "baselineId": "BOM-00174",
    "featureId": "FEAT-00150",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도를 유지하며, 정지 후 재출발 시 운전자 확인 조건을 명시",
    "requirementId": "REQ-ADAS-0501",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control",
      "restart-confirmation"
    ],
    "asil": "C",
    "upgVc": "F111A212006",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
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
    "baselineId": "BOM-00199",
    "featureId": "FEAT-00163",
    "featureName": "차로 유지 보조",
    "featureDescription": "차선 이탈을 감지해 조향을 보조",
    "requirementId": "REQ-ADAS-0603",
    "version": "3.7.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "lane-assist"
    ],
    "asil": "C",
    "upgVc": "F111A312011",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Calligraphy",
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
    "baselineId": "BOM-00200",
    "featureId": "FEAT-00163",
    "featureName": "차로 유지 보조",
    "featureDescription": "차선 이탈을 감지해 조향을 보조하며, 차선 인식 신뢰도 저하 시 보조 해제 조건을 명시",
    "requirementId": "REQ-ADAS-0603",
    "version": "3.8.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "lane-assist",
      "confidence-release"
    ],
    "asil": "C",
    "upgVc": "F111A312011",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Calligraphy",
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
    "baselineId": "BOM-00214",
    "featureId": "FEAT-00175",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "requirementId": "REQ-HMI-1601",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgVc": "F211A215015",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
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
    "baselineId": "BOM-00215",
    "featureId": "FEAT-00176",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "requirementId": "REQ-HMI-1601",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgVc": "F211A215016",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Prestige",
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
    "baselineId": "BOM-00216",
    "featureId": "FEAT-00177",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "requirementId": "REQ-HMI-1601",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgVc": "F211A215017",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Exclusive",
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
    "baselineId": "BOM-00217",
    "featureId": "FEAT-00178",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "requirementId": "REQ-HMI-1601",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgVc": "F211A215018",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Signature",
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
    "baselineId": "BOM-00220",
    "featureId": "FEAT-00181",
    "featureName": "전자식 차동 제한 제어",
    "featureDescription": "노면과 주행 모드에 따라 좌우 구동 토크를 배분",
    "requirementId": "REQ-CHS-1401",
    "version": "1.1.0",
    "lifecycle": "APPROVED",
    "owner": "Driving성능팀",
    "tags": [
      "chassis",
      "handling"
    ],
    "asil": "B",
    "upgVc": "F511A221003",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "functions": [],
    "controlPoints": [],
    "relations": []
  },
  {
    "baselineId": "BOM-00221",
    "featureId": "FEAT-00182",
    "featureName": "전자식 차동 제한 제어",
    "featureDescription": "노면과 주행 모드에 따라 좌우 구동 토크를 배분",
    "requirementId": "REQ-CHS-1401",
    "version": "1.1.0",
    "lifecycle": "APPROVED",
    "owner": "Driving성능팀",
    "tags": [
      "chassis",
      "handling"
    ],
    "asil": "B",
    "upgVc": "F511A221004",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [],
    "controlPoints": [],
    "relations": []
  },
  {
    "baselineId": "BOM-00222",
    "featureId": "FEAT-00183",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "requirementId": "REQ-ADAS-0501",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgVc": "F111A212013",
    "country": "US",
    "vehicleModel": "NX4 PE",
    "trim": "Limited",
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
    "baselineId": "BOM-00223",
    "featureId": "FEAT-00183",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도를 유지하며, 정지 후 재출발 시 운전자 확인 조건을 명시",
    "requirementId": "REQ-ADAS-0501",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control",
      "restart-confirmation"
    ],
    "asil": "C",
    "upgVc": "F111A212013",
    "country": "US",
    "vehicleModel": "NX4 PE",
    "trim": "Limited",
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
    "baselineId": "BOM-00224",
    "featureId": "FEAT-00184",
    "featureName": "전자식 차동 제한 제어",
    "featureDescription": "노면과 주행 모드에 따라 좌우 구동 토크를 배분",
    "requirementId": "REQ-CHS-1401",
    "version": "1.1.0",
    "lifecycle": "APPROVED",
    "owner": "Driving성능팀",
    "tags": [
      "chassis",
      "handling"
    ],
    "asil": "B",
    "upgVc": "F511A221005",
    "country": "US",
    "vehicleModel": "NX4 PE",
    "trim": "Limited",
    "functions": [],
    "controlPoints": [],
    "relations": []
  },
  {
    "baselineId": "BOM-00225",
    "featureId": "FEAT-00185",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "requirementId": "REQ-ADAS-0501",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgVc": "F111A212014",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Highlander",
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
    "baselineId": "BOM-00226",
    "featureId": "FEAT-00185",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도를 유지하며, 정지 후 재출발 시 운전자 확인 조건을 명시",
    "requirementId": "REQ-ADAS-0501",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control",
      "restart-confirmation"
    ],
    "asil": "C",
    "upgVc": "F111A212014",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Highlander",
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
    "baselineId": "BOM-00227",
    "featureId": "FEAT-00186",
    "featureName": "전자식 차동 제한 제어",
    "featureDescription": "노면과 주행 모드에 따라 좌우 구동 토크를 배분",
    "requirementId": "REQ-CHS-1401",
    "version": "1.1.0",
    "lifecycle": "APPROVED",
    "owner": "Driving성능팀",
    "tags": [
      "chassis",
      "handling"
    ],
    "asil": "B",
    "upgVc": "F511A221006",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Highlander",
    "functions": [],
    "controlPoints": [],
    "relations": []
  }
]
