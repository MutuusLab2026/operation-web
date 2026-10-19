import type { BomItem } from '../domain/bom'

// Source: Feature_Catalog_BOM_DATASET_v0.77.xlsx / BOM_Item
// Every Baseline row is preserved so version history appears as separate list rows.
export const bomItems: BomItem[] = [
  {
    "baselineId": "BL-00001",
    "featureId": "FEAT-00001",
    "featureName": "원격 스마트 주차 보조",
    "featureDescription": "차량 외부에서 전·후진 주차를 제어",
    "version": "2.1.0",
    "lifecycle": "RELEASED",
    "owner": "Parking기획팀",
    "tags": [
      "parking",
      "remote-control"
    ],
    "asil": "B",
    "upgNo": "11F111A1",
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
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000002",
        "functionName": "Vehicle Control Service 기능",
        "swId": "SW-VEHCTRL",
        "swVersion": "5.3.1",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000003",
        "functionName": "RSPA HMI 기능",
        "swId": "SW-RSPA-HMI",
        "swVersion": "1.3.0",
        "controllerPartNo": "96560-NX410"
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
      },
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00145"
      }
    ]
  },
  {
    "baselineId": "BL-00002",
    "featureId": "FEAT-00001",
    "featureName": "원격 스마트 주차 보조",
    "featureDescription": "차량 외부에서 전·후진 주차를 제어",
    "version": "2.2.0",
    "lifecycle": "RELEASED",
    "owner": "Parking기획팀",
    "tags": [
      "parking",
      "remote-control"
    ],
    "asil": "B",
    "upgNo": "11F111A1",
    "upgVc": "F111A111001",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000004",
        "functionName": "Remote Parking App 기능",
        "swId": "SW-RSPA-APP",
        "swVersion": "2.1.4",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000005",
        "functionName": "Vehicle Control Service 기능",
        "swId": "SW-VEHCTRL",
        "swVersion": "5.3.1",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000006",
        "functionName": "RSPA HMI 기능",
        "swId": "SW-RSPA-HMI",
        "swVersion": "1.3.0",
        "controllerPartNo": "96560-NX410"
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
      },
      {
        "type": "REQUIRES",
        "targetFeatureId": "FEAT-00145"
      }
    ]
  },
  {
    "baselineId": "BL-00003",
    "featureId": "FEAT-00002",
    "featureName": "주차 충돌방지 보조",
    "featureDescription": "주차 중 장애물 충돌 위험 시 제동 지원",
    "version": "1.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "parking",
      "safety"
    ],
    "asil": "C",
    "upgNo": "12F111A1",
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
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000008",
        "functionName": "USS Service 기능",
        "swId": "SW-USS-SVC",
        "swVersion": "2.2.0",
        "controllerPartNo": "99211-NX400"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00004",
    "featureId": "FEAT-00002",
    "featureName": "주차 충돌방지 보조",
    "featureDescription": "주차 중 장애물 충돌 위험 시 제동 지원",
    "version": "1.6.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "parking",
      "safety"
    ],
    "asil": "C",
    "upgNo": "12F111A1",
    "upgVc": "F111A112001",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000009",
        "functionName": "Parking Collision App 기능",
        "swId": "SW-PCA-APP",
        "swVersion": "1.5.6",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000010",
        "functionName": "USS Service 기능",
        "swId": "SW-USS-SVC",
        "swVersion": "2.2.0",
        "controllerPartNo": "99211-NX400"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00005",
    "featureId": "FEAT-00003",
    "featureName": "서라운드 뷰 모니터",
    "featureDescription": "차량 주변 360도 영상을 운전자에게 제공",
    "version": "3.2.0",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision"
    ],
    "asil": "QM",
    "upgNo": "15F211A1",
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
        "controllerPartNo": "96560-NX410"
      },
      {
        "functionId": "FUNC-000012",
        "functionName": "Camera ECU Firmware 기능",
        "swId": "SW-CAMERA-FW",
        "swVersion": "8.1.0",
        "controllerPartNo": "95790-NX300"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00006",
    "featureId": "FEAT-00003",
    "featureName": "서라운드 뷰 모니터",
    "featureDescription": "차량 주변 360도 영상을 운전자에게 제공",
    "version": "3.3.0",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision"
    ],
    "asil": "QM",
    "upgNo": "15F211A1",
    "upgVc": "F211A115001",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Inspiration",
    "functions": [
      {
        "functionId": "FUNC-000013",
        "functionName": "Surround View App 기능",
        "swId": "SW-SVM-APP",
        "swVersion": "3.2.1",
        "controllerPartNo": "96560-NX410"
      },
      {
        "functionId": "FUNC-000014",
        "functionName": "Camera ECU Firmware 기능",
        "swId": "SW-CAMERA-FW",
        "swVersion": "8.1.0",
        "controllerPartNo": "95790-NX300"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00007",
    "featureId": "FEAT-00004",
    "featureName": "고속도로 주행 보조 2",
    "featureDescription": "고속도로에서 차간거리·차로·차선변경 보조",
    "version": "4.0.1",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "highway"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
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
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000016",
        "functionName": "ADAS Firmware 기능",
        "swId": "SW-ADAS-FW",
        "swVersion": "11.0.0",
        "controllerPartNo": "99211-GN700"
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
    "baselineId": "BL-00008",
    "featureId": "FEAT-00004",
    "featureName": "고속도로 주행 보조 2",
    "featureDescription": "고속도로에서 차간거리·차로·차선변경 보조",
    "version": "4.1.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "highway"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212001",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Calligraphy",
    "functions": [
      {
        "functionId": "FUNC-000017",
        "functionName": "Highway Assist App 기능",
        "swId": "SW-HDA2-APP",
        "swVersion": "4.0.5",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000018",
        "functionName": "ADAS Firmware 기능",
        "swId": "SW-ADAS-FW",
        "swVersion": "11.0.0",
        "controllerPartNo": "99211-GN700"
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
    "baselineId": "BL-00009",
    "featureId": "FEAT-00005",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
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
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000020",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00010",
    "featureId": "FEAT-00005",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212002",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000021",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000022",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00011",
    "featureId": "FEAT-00006",
    "featureName": "차로 유지 보조",
    "featureDescription": "차선 이탈을 감지해 조향을 보조",
    "version": "3.7.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "lane-assist"
    ],
    "asil": "C",
    "upgNo": "12F111A3",
    "upgVc": "F111A312001",
    "country": "EU",
    "vehicleModel": "NE PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000023",
        "functionName": "Lane Keeping App 기능",
        "swId": "SW-LKA-APP",
        "swVersion": "3.7.2",
        "controllerPartNo": "99211-NE500"
      },
      {
        "functionId": "FUNC-000024",
        "functionName": "ADAS Firmware 기능",
        "swId": "SW-ADAS-FW",
        "swVersion": "11.0.1",
        "controllerPartNo": "99211-NE500"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00012",
    "featureId": "FEAT-00006",
    "featureName": "차로 유지 보조",
    "featureDescription": "차선 이탈을 감지해 조향을 보조",
    "version": "3.8.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "lane-assist"
    ],
    "asil": "C",
    "upgNo": "12F111A3",
    "upgVc": "F111A312001",
    "country": "EU",
    "vehicleModel": "NE PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000025",
        "functionName": "Lane Keeping App 기능",
        "swId": "SW-LKA-APP",
        "swVersion": "3.7.2",
        "controllerPartNo": "99211-NE500"
      },
      {
        "functionId": "FUNC-000026",
        "functionName": "ADAS Firmware 기능",
        "swId": "SW-ADAS-FW",
        "swVersion": "11.0.1",
        "controllerPartNo": "99211-NE500"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00013",
    "featureId": "FEAT-00007",
    "featureName": "후측방 충돌방지 보조",
    "featureDescription": "후측방 차량과의 충돌 위험 경고 및 제어",
    "version": "2.3.1",
    "lifecycle": "VERIFIED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "blind-spot"
    ],
    "asil": "C",
    "upgNo": "12F111A3",
    "upgVc": "F111A312002",
    "country": "EU",
    "vehicleModel": "NE PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000027",
        "functionName": "Blind-spot Collision App 기능",
        "swId": "SW-BCA-APP",
        "swVersion": "2.3.3",
        "controllerPartNo": "99211-NE500"
      },
      {
        "functionId": "FUNC-000028",
        "functionName": "Corner Radar Firmware 기능",
        "swId": "SW-CNR-RADAR-FW",
        "swVersion": "6.2.0",
        "controllerPartNo": "95820-NE200"
      }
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
    "baselineId": "BL-00014",
    "featureId": "FEAT-00008",
    "featureName": "실외 V2L 전원 공급",
    "featureDescription": "구동 배터리 전력을 외부 기기에 공급",
    "version": "3.0.0",
    "lifecycle": "APPROVED",
    "owner": "EV기획팀",
    "tags": [
      "energy",
      "v2l"
    ],
    "asil": "B",
    "upgNo": "18F511A1",
    "upgVc": "F511A118001",
    "country": "KR",
    "vehicleModel": "NE PE",
    "trim": "Prestige",
    "functions": [
      {
        "functionId": "FUNC-000029",
        "functionName": "V2L Control App 기능",
        "swId": "SW-V2L-APP",
        "swVersion": "3.0.0",
        "controllerPartNo": "39110-NE700"
      },
      {
        "functionId": "FUNC-000030",
        "functionName": "VCU Firmware 기능",
        "swId": "SW-VCU-FW",
        "swVersion": "12.2.0",
        "controllerPartNo": "39110-NE700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00015",
    "featureId": "FEAT-00009",
    "featureName": "자동 긴급 제동",
    "featureDescription": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "asil": "D",
    "upgNo": "13F111A4",
    "upgVc": "F111A413001",
    "country": "KR",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000031",
        "functionName": "Autonomous Emergency Braking App 기능",
        "swId": "SW-AEB-APP",
        "swVersion": "6.0.0",
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000032",
        "functionName": "Autonomous Emergency Braking Service 기능",
        "swId": "SW-AEB-SVC",
        "swVersion": "6.1.0",
        "controllerPartNo": "99211-MX800"
      }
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
    "baselineId": "BL-00016",
    "featureId": "FEAT-00010",
    "featureName": "운전자 모니터링 시스템",
    "featureDescription": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
    "owner": "Cabin안전기획팀",
    "tags": [
      "safety",
      "driver-monitoring"
    ],
    "asil": "C",
    "upgNo": "25F331A1",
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
        "controllerPartNo": "95770-MX200"
      },
      {
        "functionId": "FUNC-000034",
        "functionName": "Driver Monitoring System Service 기능",
        "swId": "SW-DMS-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "95770-MX200"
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
    "baselineId": "BL-00017",
    "featureId": "FEAT-00011",
    "featureName": "스마트폰 디지털 키",
    "featureDescription": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "version": "1.3.0",
    "lifecycle": "DEVELOPING",
    "owner": "Digital Key기획팀",
    "tags": [
      "body",
      "digital-key"
    ],
    "asil": "QM",
    "upgNo": "26F411A2",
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
        "controllerPartNo": "95400-CT500"
      },
      {
        "functionId": "FUNC-000036",
        "functionName": "Phone as Key Service 기능",
        "swId": "SW-PAK-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "95400-CT500"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00018",
    "featureId": "FEAT-00012",
    "featureName": "전자식 차동 제한 제어",
    "featureDescription": "노면과 주행 모드에 따라 좌우 구동 토크를 배분",
    "version": "1.1.0",
    "lifecycle": "APPROVED",
    "owner": "Driving성능팀",
    "tags": [
      "chassis",
      "handling"
    ],
    "asil": "B",
    "upgNo": "21F511A2",
    "upgVc": "F511A221001",
    "country": "CA",
    "vehicleModel": "EV5",
    "trim": "AWD GT",
    "functions": [
      {
        "functionId": "FUNC-000037",
        "functionName": "Electronic Limited Slip Differential App 기능",
        "swId": "SW-ELSD-APP",
        "swVersion": "1.1.0",
        "controllerPartNo": "39110-EV900"
      },
      {
        "functionId": "FUNC-000038",
        "functionName": "Electronic Limited Slip Differential Service 기능",
        "swId": "SW-ELSD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "39110-EV900"
      }
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00019",
    "featureId": "FEAT-00013",
    "featureName": "예측 공조",
    "featureDescription": "일정·날씨·배터리 상태를 이용해 탑승 전 공조를 제안",
    "version": "0.3.0",
    "lifecycle": "PROPOSED",
    "owner": "Climate기획팀",
    "tags": [
      "cabin",
      "climate"
    ],
    "asil": "QM",
    "upgNo": "24F631A1",
    "upgVc": "F631A124001",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "SX(O)",
    "functions": [
      {
        "functionId": "FUNC-000039",
        "functionName": "Predictive Climate Control App 기능",
        "swId": "SW-PCLM-APP",
        "swVersion": "0.3.0",
        "controllerPartNo": "99220-MX100"
      },
      {
        "functionId": "FUNC-000040",
        "functionName": "Predictive Climate Control Service 기능",
        "swId": "SW-PCLM-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99220-MX100"
      }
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
    "baselineId": "BL-00020",
    "featureId": "FEAT-00014",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgNo": "15F211A2",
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
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000042",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00021",
    "featureId": "FEAT-00015",
    "featureName": "지능형 속도 제한 보조",
    "featureDescription": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "version": "1.2.0",
    "lifecycle": "VERIFIED",
    "owner": "Regulation기획팀",
    "tags": [
      "adas",
      "speed-assist"
    ],
    "asil": "C",
    "upgNo": "27F111A4",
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
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000044",
        "functionName": "Intelligent Speed Assistance Service 기능",
        "swId": "SW-ISA-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99211-MX800"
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
    "baselineId": "BL-00022",
    "featureId": "FEAT-00016",
    "featureName": "긴급 구조 호출",
    "featureDescription": "충돌 감지 시 위치·차량 정보를 PSAP로 전송하고 음성 연결",
    "version": "4.2.0",
    "lifecycle": "RELEASED",
    "owner": "Connected Safety팀",
    "tags": [
      "connected",
      "safety",
      "emergency-call"
    ],
    "asil": "C",
    "upgNo": "28F621A1",
    "upgVc": "F621A128001",
    "country": "KR",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000045",
        "functionName": "Emergency Call App 기능",
        "swId": "SW-ECALL-APP",
        "swVersion": "4.2.0",
        "controllerPartNo": "96500-MX300"
      },
      {
        "functionId": "FUNC-000046",
        "functionName": "Emergency Call Service 기능",
        "swId": "SW-ECALL-SVC",
        "swVersion": "4.1.0",
        "controllerPartNo": "96500-MX300"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00023",
    "featureId": "FEAT-00017",
    "featureName": "후석 엔터테인먼트 Gen1",
    "featureDescription": "구형 후석 디스플레이에 로컬 미디어와 미러링 제공",
    "version": "2.5.0",
    "lifecycle": "DEPRECATED",
    "owner": "Infotainment상품팀",
    "tags": [
      "ivi",
      "rear-seat",
      "entertainment"
    ],
    "asil": "QM",
    "upgNo": "17F211A2",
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
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000048",
        "functionName": "Rear Seat Entertainment Gen1 Service 기능",
        "swId": "SW-RSE-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Flag"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00024",
    "featureId": "FEAT-00018",
    "featureName": "레거시 원격 시동 Gen1",
    "featureDescription": "3G 기반 구형 원격 시동 서비스로 통신망 종료에 따라 폐기",
    "version": "1.8.4",
    "lifecycle": "RETIRED",
    "owner": "Legacy Service팀",
    "tags": [
      "body",
      "remote-start"
    ],
    "asil": "QM",
    "upgNo": "29F411A3",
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
        "controllerPartNo": "95400-LG100"
      },
      {
        "functionId": "FUNC-000050",
        "functionName": "Legacy Remote Start Gen1 Service 기능",
        "swId": "SW-RSTART-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "95400-LG100"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00025",
    "featureId": "FEAT-00019",
    "featureName": "스노우 주행 모드",
    "featureDescription": "저마찰 노면에서 구동력·회생제동·차체 자세를 통합 제어",
    "version": "2.0.0",
    "lifecycle": "APPROVED",
    "owner": "Vehicle Dynamics팀",
    "tags": [
      "chassis",
      "snow-mode"
    ],
    "asil": "B",
    "upgNo": "22F511A2",
    "upgVc": "F511A222001",
    "country": "CA",
    "vehicleModel": "EV5",
    "trim": "AWD",
    "functions": [
      {
        "functionId": "FUNC-000051",
        "functionName": "Snow Driving Mode App 기능",
        "swId": "SW-SNOW-APP",
        "swVersion": "2.0.0",
        "controllerPartNo": "39110-EV900"
      },
      {
        "functionId": "FUNC-000052",
        "functionName": "Snow Driving Mode Service 기능",
        "swId": "SW-SNOW-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "39110-EV900"
      }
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
    "baselineId": "BL-00026",
    "featureId": "FEAT-00020",
    "featureName": "배터리 급속충전 예열",
    "featureDescription": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "asil": "QM",
    "upgNo": "19F711A1",
    "upgVc": "F711A119001",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Long Range",
    "functions": [
      {
        "functionId": "FUNC-000053",
        "functionName": "Battery Fast-charge Preconditioning App 기능",
        "swId": "SW-BPRE-APP",
        "swVersion": "0.2.0",
        "controllerPartNo": "37501-EV800"
      },
      {
        "functionId": "FUNC-000054",
        "functionName": "Battery Fast-charge Preconditioning Service 기능",
        "swId": "SW-BPRE-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "37501-EV800"
      }
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00027",
    "featureId": "FEAT-00021",
    "featureName": "전방 안전 거리 확대",
    "featureDescription": "전방 차량과의 안전거리 단계 및 제어 여유를 확대",
    "version": "1.1.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS 상품기획팀",
    "tags": [
      "vehicle-domain"
    ],
    "asil": "C",
    "upgNo": "14F111A5",
    "upgVc": "F111A514001",
    "country": "KR",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000055",
        "functionName": "전방 안전거리 단계 조정",
        "swId": "SW-ADAS-FSD-0001",
        "swVersion": "1.1.0",
        "controllerPartNo": "PN-ADAS-0001"
      }
    ],
    "controlPoints": [
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00028",
    "featureId": "FEAT-00022",
    "featureName": "전방 안전거리 3단계",
    "featureDescription": "전방 차량과의 거리를 정상·주의·위험 3단계로 판정하고 운전자에게 안내하며 필요 시 속도를 조절",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS상품기획팀",
    "tags": [
      "adas",
      "distance-control"
    ],
    "asil": "B",
    "upgNo": "14F111A1",
    "upgVc": "F111A114001",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000056",
        "functionName": "Extended Gap Control 기능",
        "swId": "SW-CARE-SDIST-APP",
        "swVersion": "1.2.1",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000057",
        "functionName": "SCC Policy Adapter 기능",
        "swId": "SW-CARE-SCC-ADP",
        "swVersion": "2.3.0",
        "controllerPartNo": "99211-NX400"
      }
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
    "baselineId": "BL-00029",
    "featureId": "FEAT-00023",
    "featureName": "급가속 억제",
    "featureDescription": "가속페달을 급격하게 밟아도 구동 토크와 가속도 상승을 완만하게 조절",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "차량제어상품기획팀",
    "tags": [
      "adas",
      "acceleration-control"
    ],
    "asil": "B",
    "upgNo": "23F511A3",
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
        "controllerPartNo": "39110-NX500"
      },
      {
        "functionId": "FUNC-000059",
        "functionName": "Torque Ramp Service 기능",
        "swId": "SW-CARE-TORQUE-SVC",
        "swVersion": "2.1.3",
        "controllerPartNo": "39110-NX500"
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
    "baselineId": "BL-00030",
    "featureId": "FEAT-00024",
    "featureName": "IC·JC 경로 사전안내",
    "featureDescription": "고속도로 주행 중 전방 IC·JC 진입·진출 방향, 남은 거리와 필요한 차선을 실제 차선 형태로 IVI에 사전 안내",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "IVI상품기획팀",
    "tags": [
      "navigation",
      "lane-guidance"
    ],
    "asil": "QM",
    "upgNo": "16F211A1",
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
        "controllerPartNo": "96560-NX410"
      },
      {
        "functionId": "FUNC-000061",
        "functionName": "Highway Map Guidance Service 기능",
        "swId": "SW-CARE-MAP-SVC",
        "swVersion": "5.8.1",
        "controllerPartNo": "96560-NX410"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00031",
    "featureId": "FEAT-00025",
    "featureName": "전방 안전거리 확대",
    "featureDescription": "전방 차량과의 목표 차간거리를 기존보다 크게 설정하고 주행 중 해당 거리를 유지하도록 속도를 조절",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS상품기획팀",
    "tags": [
      "adas",
      "distance-control"
    ],
    "asil": "B",
    "upgNo": "14F111A1",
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
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000063",
        "functionName": "SCC Policy Adapter 기능",
        "swId": "SW-CARE-SCC-ADP",
        "swVersion": "2.3.0",
        "controllerPartNo": "99211-NX400"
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
    "baselineId": "BL-00032",
    "featureId": "FEAT-00026",
    "featureName": "급가속 억제",
    "featureDescription": "가속페달을 급격하게 밟아도 구동 토크와 가속도 상승을 완만하게 조절",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "차량제어상품기획팀",
    "tags": [
      "adas",
      "acceleration-control"
    ],
    "asil": "B",
    "upgNo": "23F511A3",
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
        "controllerPartNo": "39110-NX500"
      },
      {
        "functionId": "FUNC-000065",
        "functionName": "Torque Ramp Service 기능",
        "swId": "SW-CARE-TORQUE-SVC",
        "swVersion": "2.1.3",
        "controllerPartNo": "39110-NX500"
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
    "baselineId": "BL-00033",
    "featureId": "FEAT-00027",
    "featureName": "고속도로 IC·JC 상세 안내",
    "featureDescription": "고속도로 주행 중 전방 IC·JC 정보, 진행 방향, 확대 지도 및 권장 차로를 IVI에 상세 표시",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "IVI상품기획팀",
    "tags": [
      "navigation",
      "lane-guidance"
    ],
    "asil": "QM",
    "upgNo": "16F211A1",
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
        "controllerPartNo": "96560-NX410"
      },
      {
        "functionId": "FUNC-000067",
        "functionName": "Highway Map Guidance Service 기능",
        "swId": "SW-CARE-MAP-SVC",
        "swVersion": "5.8.1",
        "controllerPartNo": "96560-NX410"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00034",
    "featureId": "FEAT-00028",
    "featureName": "전방 안전거리 확대",
    "featureDescription": "전방 차량과의 목표 차간거리를 기존보다 크게 설정하고 주행 중 해당 거리를 유지하도록 속도를 조절",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS상품기획팀",
    "tags": [
      "adas",
      "distance-control"
    ],
    "asil": "B",
    "upgNo": "14F111A1",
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
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000069",
        "functionName": "SCC Policy Adapter 기능",
        "swId": "SW-CARE-SCC-ADP",
        "swVersion": "2.3.0",
        "controllerPartNo": "99211-NX400"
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
    "baselineId": "BL-00035",
    "featureId": "FEAT-00029",
    "featureName": "급가속 억제",
    "featureDescription": "가속페달을 급격하게 밟아도 구동 토크와 가속도 상승을 완만하게 조절",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "차량제어상품기획팀",
    "tags": [
      "adas",
      "acceleration-control"
    ],
    "asil": "B",
    "upgNo": "23F511A3",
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
        "controllerPartNo": "39110-NX500"
      },
      {
        "functionId": "FUNC-000071",
        "functionName": "Torque Ramp Service 기능",
        "swId": "SW-CARE-TORQUE-SVC",
        "swVersion": "2.1.3",
        "controllerPartNo": "39110-NX500"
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
    "baselineId": "BL-00036",
    "featureId": "FEAT-00030",
    "featureName": "고속도로 IC·JC 상세 안내",
    "featureDescription": "고속도로 주행 중 전방 IC·JC 정보, 진행 방향, 확대 지도 및 권장 차로를 IVI에 상세 표시",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "IVI상품기획팀",
    "tags": [
      "navigation",
      "lane-guidance"
    ],
    "asil": "QM",
    "upgNo": "16F211A1",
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
        "controllerPartNo": "96560-NX410"
      },
      {
        "functionId": "FUNC-000073",
        "functionName": "Highway Map Guidance Service 기능",
        "swId": "SW-CARE-MAP-SVC",
        "swVersion": "5.8.1",
        "controllerPartNo": "96560-NX410"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00037",
    "featureId": "FEAT-00031",
    "featureName": "전방 안전거리 확대",
    "featureDescription": "전방 차량과의 목표 차간거리를 기존보다 크게 설정하고 주행 중 해당 거리를 유지하도록 속도를 조절",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS상품기획팀",
    "tags": [
      "adas",
      "distance-control"
    ],
    "asil": "B",
    "upgNo": "14F111A1",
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
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000075",
        "functionName": "SCC Policy Adapter 기능",
        "swId": "SW-CARE-SCC-ADP",
        "swVersion": "2.3.0",
        "controllerPartNo": "99211-NX400"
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
    "baselineId": "BL-00038",
    "featureId": "FEAT-00032",
    "featureName": "급가속 억제",
    "featureDescription": "가속페달을 급격하게 밟아도 구동 토크와 가속도 상승을 완만하게 조절",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "차량제어상품기획팀",
    "tags": [
      "adas",
      "acceleration-control"
    ],
    "asil": "B",
    "upgNo": "23F511A3",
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
        "controllerPartNo": "39110-NX500"
      },
      {
        "functionId": "FUNC-000077",
        "functionName": "Torque Ramp Service 기능",
        "swId": "SW-CARE-TORQUE-SVC",
        "swVersion": "2.1.3",
        "controllerPartNo": "39110-NX500"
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
    "baselineId": "BL-00039",
    "featureId": "FEAT-00033",
    "featureName": "고속도로 IC·JC 상세 안내",
    "featureDescription": "고속도로 주행 중 전방 IC·JC 정보, 진행 방향, 확대 지도 및 권장 차로를 IVI에 상세 표시",
    "version": "1.0.0",
    "lifecycle": "RELEASED",
    "owner": "IVI상품기획팀",
    "tags": [
      "navigation",
      "lane-guidance"
    ],
    "asil": "QM",
    "upgNo": "16F211A1",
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
        "controllerPartNo": "96560-NX410"
      },
      {
        "functionId": "FUNC-000079",
        "functionName": "Highway Map Guidance Service 기능",
        "swId": "SW-CARE-MAP-SVC",
        "swVersion": "5.8.1",
        "controllerPartNo": "96560-NX410"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00040",
    "featureId": "FEAT-00034",
    "featureName": "원격 스마트 주차 보조",
    "featureDescription": "차량 외부에서 전·후진 주차를 제어",
    "version": "2.1.0",
    "lifecycle": "RELEASED",
    "owner": "Parking기획팀",
    "tags": [
      "parking",
      "remote-control"
    ],
    "asil": "B",
    "upgNo": "11F111A1",
    "upgVc": "F111A111002",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Inspiration",
    "functions": [
      {
        "functionId": "FUNC-000080",
        "functionName": "Remote Parking App 기능",
        "swId": "SW-RSPA-APP",
        "swVersion": "2.1.4",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000081",
        "functionName": "Vehicle Control Service 기능",
        "swId": "SW-VEHCTRL",
        "swVersion": "5.3.1",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000082",
        "functionName": "RSPA HMI 기능",
        "swId": "SW-RSPA-HMI",
        "swVersion": "1.3.0",
        "controllerPartNo": "96560-NX410"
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
    "baselineId": "BL-00041",
    "featureId": "FEAT-00034",
    "featureName": "원격 스마트 주차 보조",
    "featureDescription": "차량 외부에서 전·후진 주차를 제어",
    "version": "2.2.0",
    "lifecycle": "RELEASED",
    "owner": "Parking기획팀",
    "tags": [
      "parking",
      "remote-control"
    ],
    "asil": "B",
    "upgNo": "11F111A1",
    "upgVc": "F111A111002",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Inspiration",
    "functions": [
      {
        "functionId": "FUNC-000083",
        "functionName": "Remote Parking App 기능",
        "swId": "SW-RSPA-APP",
        "swVersion": "2.1.4",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000084",
        "functionName": "Vehicle Control Service 기능",
        "swId": "SW-VEHCTRL",
        "swVersion": "5.3.1",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000085",
        "functionName": "RSPA HMI 기능",
        "swId": "SW-RSPA-HMI",
        "swVersion": "1.3.0",
        "controllerPartNo": "96560-NX410"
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
    "baselineId": "BL-00042",
    "featureId": "FEAT-00035",
    "featureName": "원격 스마트 주차 보조",
    "featureDescription": "차량 외부에서 전·후진 주차를 제어",
    "version": "2.1.0",
    "lifecycle": "RELEASED",
    "owner": "Parking기획팀",
    "tags": [
      "parking",
      "remote-control"
    ],
    "asil": "B",
    "upgNo": "11F111A1",
    "upgVc": "F111A111003",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000086",
        "functionName": "Remote Parking App 기능",
        "swId": "SW-RSPA-APP",
        "swVersion": "2.1.4",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000087",
        "functionName": "Vehicle Control Service 기능",
        "swId": "SW-VEHCTRL",
        "swVersion": "5.3.1",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000088",
        "functionName": "RSPA HMI 기능",
        "swId": "SW-RSPA-HMI",
        "swVersion": "1.3.0",
        "controllerPartNo": "96560-NX410"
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
    "baselineId": "BL-00043",
    "featureId": "FEAT-00035",
    "featureName": "원격 스마트 주차 보조",
    "featureDescription": "차량 외부에서 전·후진 주차를 제어",
    "version": "2.2.0",
    "lifecycle": "RELEASED",
    "owner": "Parking기획팀",
    "tags": [
      "parking",
      "remote-control"
    ],
    "asil": "B",
    "upgNo": "11F111A1",
    "upgVc": "F111A111003",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000089",
        "functionName": "Remote Parking App 기능",
        "swId": "SW-RSPA-APP",
        "swVersion": "2.1.4",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000090",
        "functionName": "Vehicle Control Service 기능",
        "swId": "SW-VEHCTRL",
        "swVersion": "5.3.1",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000091",
        "functionName": "RSPA HMI 기능",
        "swId": "SW-RSPA-HMI",
        "swVersion": "1.3.0",
        "controllerPartNo": "96560-NX410"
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
    "baselineId": "BL-00044",
    "featureId": "FEAT-00036",
    "featureName": "원격 스마트 주차 보조",
    "featureDescription": "차량 외부에서 전·후진 주차를 제어",
    "version": "2.1.0",
    "lifecycle": "RELEASED",
    "owner": "Parking기획팀",
    "tags": [
      "parking",
      "remote-control"
    ],
    "asil": "B",
    "upgNo": "11F111A1",
    "upgVc": "F111A111004",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000092",
        "functionName": "Remote Parking App 기능",
        "swId": "SW-RSPA-APP",
        "swVersion": "2.1.4",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000093",
        "functionName": "Vehicle Control Service 기능",
        "swId": "SW-VEHCTRL",
        "swVersion": "5.3.1",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000094",
        "functionName": "RSPA HMI 기능",
        "swId": "SW-RSPA-HMI",
        "swVersion": "1.3.0",
        "controllerPartNo": "96560-NX410"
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
    "baselineId": "BL-00045",
    "featureId": "FEAT-00036",
    "featureName": "원격 스마트 주차 보조",
    "featureDescription": "차량 외부에서 전·후진 주차를 제어",
    "version": "2.2.0",
    "lifecycle": "RELEASED",
    "owner": "Parking기획팀",
    "tags": [
      "parking",
      "remote-control"
    ],
    "asil": "B",
    "upgNo": "11F111A1",
    "upgVc": "F111A111004",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000095",
        "functionName": "Remote Parking App 기능",
        "swId": "SW-RSPA-APP",
        "swVersion": "2.1.4",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000096",
        "functionName": "Vehicle Control Service 기능",
        "swId": "SW-VEHCTRL",
        "swVersion": "5.3.1",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000097",
        "functionName": "RSPA HMI 기능",
        "swId": "SW-RSPA-HMI",
        "swVersion": "1.3.0",
        "controllerPartNo": "96560-NX410"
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
    "baselineId": "BL-00046",
    "featureId": "FEAT-00037",
    "featureName": "원격 스마트 주차 보조",
    "featureDescription": "차량 외부에서 전·후진 주차를 제어",
    "version": "2.1.0",
    "lifecycle": "RELEASED",
    "owner": "Parking기획팀",
    "tags": [
      "parking",
      "remote-control"
    ],
    "asil": "B",
    "upgNo": "11F111A1",
    "upgVc": "F111A111005",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000098",
        "functionName": "Remote Parking App 기능",
        "swId": "SW-RSPA-APP",
        "swVersion": "2.1.4",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000099",
        "functionName": "Vehicle Control Service 기능",
        "swId": "SW-VEHCTRL",
        "swVersion": "5.3.1",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000100",
        "functionName": "RSPA HMI 기능",
        "swId": "SW-RSPA-HMI",
        "swVersion": "1.3.0",
        "controllerPartNo": "96560-NX410"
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
    "baselineId": "BL-00047",
    "featureId": "FEAT-00037",
    "featureName": "원격 스마트 주차 보조",
    "featureDescription": "차량 외부에서 전·후진 주차를 제어",
    "version": "2.2.0",
    "lifecycle": "RELEASED",
    "owner": "Parking기획팀",
    "tags": [
      "parking",
      "remote-control"
    ],
    "asil": "B",
    "upgNo": "11F111A1",
    "upgVc": "F111A111005",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000101",
        "functionName": "Remote Parking App 기능",
        "swId": "SW-RSPA-APP",
        "swVersion": "2.1.4",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000102",
        "functionName": "Vehicle Control Service 기능",
        "swId": "SW-VEHCTRL",
        "swVersion": "5.3.1",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000103",
        "functionName": "RSPA HMI 기능",
        "swId": "SW-RSPA-HMI",
        "swVersion": "1.3.0",
        "controllerPartNo": "96560-NX410"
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
    "baselineId": "BL-00048",
    "featureId": "FEAT-00038",
    "featureName": "원격 스마트 주차 보조",
    "featureDescription": "차량 외부에서 전·후진 주차를 제어",
    "version": "2.1.0",
    "lifecycle": "RELEASED",
    "owner": "Parking기획팀",
    "tags": [
      "parking",
      "remote-control"
    ],
    "asil": "B",
    "upgNo": "11F111A1",
    "upgVc": "F111A111006",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000104",
        "functionName": "Remote Parking App 기능",
        "swId": "SW-RSPA-APP",
        "swVersion": "2.1.4",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000105",
        "functionName": "Vehicle Control Service 기능",
        "swId": "SW-VEHCTRL",
        "swVersion": "5.3.1",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000106",
        "functionName": "RSPA HMI 기능",
        "swId": "SW-RSPA-HMI",
        "swVersion": "1.3.0",
        "controllerPartNo": "96560-NX410"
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
    "baselineId": "BL-00049",
    "featureId": "FEAT-00038",
    "featureName": "원격 스마트 주차 보조",
    "featureDescription": "차량 외부에서 전·후진 주차를 제어",
    "version": "2.2.0",
    "lifecycle": "RELEASED",
    "owner": "Parking기획팀",
    "tags": [
      "parking",
      "remote-control"
    ],
    "asil": "B",
    "upgNo": "11F111A1",
    "upgVc": "F111A111006",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000107",
        "functionName": "Remote Parking App 기능",
        "swId": "SW-RSPA-APP",
        "swVersion": "2.1.4",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000108",
        "functionName": "Vehicle Control Service 기능",
        "swId": "SW-VEHCTRL",
        "swVersion": "5.3.1",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000109",
        "functionName": "RSPA HMI 기능",
        "swId": "SW-RSPA-HMI",
        "swVersion": "1.3.0",
        "controllerPartNo": "96560-NX410"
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
    "baselineId": "BL-00050",
    "featureId": "FEAT-00039",
    "featureName": "원격 스마트 주차 보조",
    "featureDescription": "차량 외부에서 전·후진 주차를 제어",
    "version": "2.1.0",
    "lifecycle": "RELEASED",
    "owner": "Parking기획팀",
    "tags": [
      "parking",
      "remote-control"
    ],
    "asil": "B",
    "upgNo": "11F111A1",
    "upgVc": "F111A111007",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000110",
        "functionName": "Remote Parking App 기능",
        "swId": "SW-RSPA-APP",
        "swVersion": "2.1.4",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000111",
        "functionName": "Vehicle Control Service 기능",
        "swId": "SW-VEHCTRL",
        "swVersion": "5.3.1",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000112",
        "functionName": "RSPA HMI 기능",
        "swId": "SW-RSPA-HMI",
        "swVersion": "1.3.0",
        "controllerPartNo": "96560-NX410"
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
    "baselineId": "BL-00051",
    "featureId": "FEAT-00039",
    "featureName": "원격 스마트 주차 보조",
    "featureDescription": "차량 외부에서 전·후진 주차를 제어",
    "version": "2.2.0",
    "lifecycle": "RELEASED",
    "owner": "Parking기획팀",
    "tags": [
      "parking",
      "remote-control"
    ],
    "asil": "B",
    "upgNo": "11F111A1",
    "upgVc": "F111A111007",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000113",
        "functionName": "Remote Parking App 기능",
        "swId": "SW-RSPA-APP",
        "swVersion": "2.1.4",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000114",
        "functionName": "Vehicle Control Service 기능",
        "swId": "SW-VEHCTRL",
        "swVersion": "5.3.1",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000115",
        "functionName": "RSPA HMI 기능",
        "swId": "SW-RSPA-HMI",
        "swVersion": "1.3.0",
        "controllerPartNo": "96560-NX410"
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
    "baselineId": "BL-00052",
    "featureId": "FEAT-00040",
    "featureName": "차로 유지 보조",
    "featureDescription": "차선 이탈을 감지해 조향을 보조",
    "version": "3.7.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "lane-assist"
    ],
    "asil": "C",
    "upgNo": "12F111A3",
    "upgVc": "F111A312003",
    "country": "EU",
    "vehicleModel": "NE PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000116",
        "functionName": "Lane Keeping App 기능",
        "swId": "SW-LKA-APP",
        "swVersion": "3.7.2",
        "controllerPartNo": "99211-NE500"
      },
      {
        "functionId": "FUNC-000117",
        "functionName": "ADAS Firmware 기능",
        "swId": "SW-ADAS-FW",
        "swVersion": "11.0.1",
        "controllerPartNo": "99211-NE500"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00053",
    "featureId": "FEAT-00040",
    "featureName": "차로 유지 보조",
    "featureDescription": "차선 이탈을 감지해 조향을 보조",
    "version": "3.8.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "lane-assist"
    ],
    "asil": "C",
    "upgNo": "12F111A3",
    "upgVc": "F111A312003",
    "country": "EU",
    "vehicleModel": "NE PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000118",
        "functionName": "Lane Keeping App 기능",
        "swId": "SW-LKA-APP",
        "swVersion": "3.7.2",
        "controllerPartNo": "99211-NE500"
      },
      {
        "functionId": "FUNC-000119",
        "functionName": "ADAS Firmware 기능",
        "swId": "SW-ADAS-FW",
        "swVersion": "11.0.1",
        "controllerPartNo": "99211-NE500"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00054",
    "featureId": "FEAT-00041",
    "featureName": "차로 유지 보조",
    "featureDescription": "차선 이탈을 감지해 조향을 보조",
    "version": "3.7.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "lane-assist"
    ],
    "asil": "C",
    "upgNo": "12F111A3",
    "upgVc": "F111A312004",
    "country": "EU",
    "vehicleModel": "NE PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000120",
        "functionName": "Lane Keeping App 기능",
        "swId": "SW-LKA-APP",
        "swVersion": "3.7.2",
        "controllerPartNo": "99211-NE500"
      },
      {
        "functionId": "FUNC-000121",
        "functionName": "ADAS Firmware 기능",
        "swId": "SW-ADAS-FW",
        "swVersion": "11.0.1",
        "controllerPartNo": "99211-NE500"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00055",
    "featureId": "FEAT-00041",
    "featureName": "차로 유지 보조",
    "featureDescription": "차선 이탈을 감지해 조향을 보조",
    "version": "3.8.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "lane-assist"
    ],
    "asil": "C",
    "upgNo": "12F111A3",
    "upgVc": "F111A312004",
    "country": "EU",
    "vehicleModel": "NE PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000122",
        "functionName": "Lane Keeping App 기능",
        "swId": "SW-LKA-APP",
        "swVersion": "3.7.2",
        "controllerPartNo": "99211-NE500"
      },
      {
        "functionId": "FUNC-000123",
        "functionName": "ADAS Firmware 기능",
        "swId": "SW-ADAS-FW",
        "swVersion": "11.0.1",
        "controllerPartNo": "99211-NE500"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00056",
    "featureId": "FEAT-00042",
    "featureName": "차로 유지 보조",
    "featureDescription": "차선 이탈을 감지해 조향을 보조",
    "version": "3.7.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "lane-assist"
    ],
    "asil": "C",
    "upgNo": "12F111A3",
    "upgVc": "F111A312005",
    "country": "EU",
    "vehicleModel": "NE PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000124",
        "functionName": "Lane Keeping App 기능",
        "swId": "SW-LKA-APP",
        "swVersion": "3.7.2",
        "controllerPartNo": "99211-NE500"
      },
      {
        "functionId": "FUNC-000125",
        "functionName": "ADAS Firmware 기능",
        "swId": "SW-ADAS-FW",
        "swVersion": "11.0.1",
        "controllerPartNo": "99211-NE500"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00057",
    "featureId": "FEAT-00042",
    "featureName": "차로 유지 보조",
    "featureDescription": "차선 이탈을 감지해 조향을 보조",
    "version": "3.8.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "lane-assist"
    ],
    "asil": "C",
    "upgNo": "12F111A3",
    "upgVc": "F111A312005",
    "country": "EU",
    "vehicleModel": "NE PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000126",
        "functionName": "Lane Keeping App 기능",
        "swId": "SW-LKA-APP",
        "swVersion": "3.7.2",
        "controllerPartNo": "99211-NE500"
      },
      {
        "functionId": "FUNC-000127",
        "functionName": "ADAS Firmware 기능",
        "swId": "SW-ADAS-FW",
        "swVersion": "11.0.1",
        "controllerPartNo": "99211-NE500"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00058",
    "featureId": "FEAT-00043",
    "featureName": "차로 유지 보조",
    "featureDescription": "차선 이탈을 감지해 조향을 보조",
    "version": "3.7.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "lane-assist"
    ],
    "asil": "C",
    "upgNo": "12F111A3",
    "upgVc": "F111A312006",
    "country": "EU",
    "vehicleModel": "NE PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000128",
        "functionName": "Lane Keeping App 기능",
        "swId": "SW-LKA-APP",
        "swVersion": "3.7.2",
        "controllerPartNo": "99211-NE500"
      },
      {
        "functionId": "FUNC-000129",
        "functionName": "ADAS Firmware 기능",
        "swId": "SW-ADAS-FW",
        "swVersion": "11.0.1",
        "controllerPartNo": "99211-NE500"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00059",
    "featureId": "FEAT-00043",
    "featureName": "차로 유지 보조",
    "featureDescription": "차선 이탈을 감지해 조향을 보조",
    "version": "3.8.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "lane-assist"
    ],
    "asil": "C",
    "upgNo": "12F111A3",
    "upgVc": "F111A312006",
    "country": "EU",
    "vehicleModel": "NE PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000130",
        "functionName": "Lane Keeping App 기능",
        "swId": "SW-LKA-APP",
        "swVersion": "3.7.2",
        "controllerPartNo": "99211-NE500"
      },
      {
        "functionId": "FUNC-000131",
        "functionName": "ADAS Firmware 기능",
        "swId": "SW-ADAS-FW",
        "swVersion": "11.0.1",
        "controllerPartNo": "99211-NE500"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00060",
    "featureId": "FEAT-00044",
    "featureName": "후측방 충돌방지 보조",
    "featureDescription": "후측방 차량과의 충돌 위험 경고 및 제어",
    "version": "2.3.1",
    "lifecycle": "VERIFIED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "blind-spot"
    ],
    "asil": "C",
    "upgNo": "12F111A3",
    "upgVc": "F111A312007",
    "country": "EU",
    "vehicleModel": "NE PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000132",
        "functionName": "Blind-spot Collision App 기능",
        "swId": "SW-BCA-APP",
        "swVersion": "2.3.3",
        "controllerPartNo": "99211-NE500"
      },
      {
        "functionId": "FUNC-000133",
        "functionName": "Corner Radar Firmware 기능",
        "swId": "SW-CNR-RADAR-FW",
        "swVersion": "6.2.0",
        "controllerPartNo": "95820-NE200"
      }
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
    "baselineId": "BL-00061",
    "featureId": "FEAT-00045",
    "featureName": "후측방 충돌방지 보조",
    "featureDescription": "후측방 차량과의 충돌 위험 경고 및 제어",
    "version": "2.3.1",
    "lifecycle": "VERIFIED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "blind-spot"
    ],
    "asil": "C",
    "upgNo": "12F111A3",
    "upgVc": "F111A312008",
    "country": "EU",
    "vehicleModel": "NE PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000134",
        "functionName": "Blind-spot Collision App 기능",
        "swId": "SW-BCA-APP",
        "swVersion": "2.3.3",
        "controllerPartNo": "99211-NE500"
      },
      {
        "functionId": "FUNC-000135",
        "functionName": "Corner Radar Firmware 기능",
        "swId": "SW-CNR-RADAR-FW",
        "swVersion": "6.2.0",
        "controllerPartNo": "95820-NE200"
      }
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
    "baselineId": "BL-00062",
    "featureId": "FEAT-00046",
    "featureName": "후측방 충돌방지 보조",
    "featureDescription": "후측방 차량과의 충돌 위험 경고 및 제어",
    "version": "2.3.1",
    "lifecycle": "VERIFIED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "blind-spot"
    ],
    "asil": "C",
    "upgNo": "12F111A3",
    "upgVc": "F111A312009",
    "country": "EU",
    "vehicleModel": "NE PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000136",
        "functionName": "Blind-spot Collision App 기능",
        "swId": "SW-BCA-APP",
        "swVersion": "2.3.3",
        "controllerPartNo": "99211-NE500"
      },
      {
        "functionId": "FUNC-000137",
        "functionName": "Corner Radar Firmware 기능",
        "swId": "SW-CNR-RADAR-FW",
        "swVersion": "6.2.0",
        "controllerPartNo": "95820-NE200"
      }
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
    "baselineId": "BL-00063",
    "featureId": "FEAT-00047",
    "featureName": "후측방 충돌방지 보조",
    "featureDescription": "후측방 차량과의 충돌 위험 경고 및 제어",
    "version": "2.3.1",
    "lifecycle": "VERIFIED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "blind-spot"
    ],
    "asil": "C",
    "upgNo": "12F111A3",
    "upgVc": "F111A312010",
    "country": "EU",
    "vehicleModel": "NE PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000138",
        "functionName": "Blind-spot Collision App 기능",
        "swId": "SW-BCA-APP",
        "swVersion": "2.3.3",
        "controllerPartNo": "99211-NE500"
      },
      {
        "functionId": "FUNC-000139",
        "functionName": "Corner Radar Firmware 기능",
        "swId": "SW-CNR-RADAR-FW",
        "swVersion": "6.2.0",
        "controllerPartNo": "95820-NE200"
      }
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
    "baselineId": "BL-00064",
    "featureId": "FEAT-00048",
    "featureName": "자동 긴급 제동",
    "featureDescription": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "asil": "D",
    "upgNo": "13F111A4",
    "upgVc": "F111A413002",
    "country": "US",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000140",
        "functionName": "Autonomous Emergency Braking App 기능",
        "swId": "SW-AEB-APP",
        "swVersion": "6.0.0",
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000141",
        "functionName": "Autonomous Emergency Braking Service 기능",
        "swId": "SW-AEB-SVC",
        "swVersion": "6.1.0",
        "controllerPartNo": "99211-MX800"
      }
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
    "baselineId": "BL-00065",
    "featureId": "FEAT-00049",
    "featureName": "자동 긴급 제동",
    "featureDescription": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "asil": "D",
    "upgNo": "13F111A4",
    "upgVc": "F111A413003",
    "country": "CA",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000142",
        "functionName": "Autonomous Emergency Braking App 기능",
        "swId": "SW-AEB-APP",
        "swVersion": "6.0.0",
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000143",
        "functionName": "Autonomous Emergency Braking Service 기능",
        "swId": "SW-AEB-SVC",
        "swVersion": "6.1.0",
        "controllerPartNo": "99211-MX800"
      }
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
    "baselineId": "BL-00066",
    "featureId": "FEAT-00050",
    "featureName": "자동 긴급 제동",
    "featureDescription": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "asil": "D",
    "upgNo": "13F111A4",
    "upgVc": "F111A413004",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000144",
        "functionName": "Autonomous Emergency Braking App 기능",
        "swId": "SW-AEB-APP",
        "swVersion": "6.0.0",
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000145",
        "functionName": "Autonomous Emergency Braking Service 기능",
        "swId": "SW-AEB-SVC",
        "swVersion": "6.1.0",
        "controllerPartNo": "99211-MX800"
      }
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
    "baselineId": "BL-00067",
    "featureId": "FEAT-00051",
    "featureName": "자동 긴급 제동",
    "featureDescription": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "asil": "D",
    "upgNo": "13F111A4",
    "upgVc": "F111A413005",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000146",
        "functionName": "Autonomous Emergency Braking App 기능",
        "swId": "SW-AEB-APP",
        "swVersion": "6.0.0",
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000147",
        "functionName": "Autonomous Emergency Braking Service 기능",
        "swId": "SW-AEB-SVC",
        "swVersion": "6.1.0",
        "controllerPartNo": "99211-MX800"
      }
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
    "baselineId": "BL-00068",
    "featureId": "FEAT-00052",
    "featureName": "자동 긴급 제동",
    "featureDescription": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "asil": "D",
    "upgNo": "13F111A4",
    "upgVc": "F111A413006",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000148",
        "functionName": "Autonomous Emergency Braking App 기능",
        "swId": "SW-AEB-APP",
        "swVersion": "6.0.0",
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000149",
        "functionName": "Autonomous Emergency Braking Service 기능",
        "swId": "SW-AEB-SVC",
        "swVersion": "6.1.0",
        "controllerPartNo": "99211-MX800"
      }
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
    "baselineId": "BL-00069",
    "featureId": "FEAT-00053",
    "featureName": "자동 긴급 제동",
    "featureDescription": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "asil": "D",
    "upgNo": "13F111A4",
    "upgVc": "F111A413007",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000150",
        "functionName": "Autonomous Emergency Braking App 기능",
        "swId": "SW-AEB-APP",
        "swVersion": "6.0.0",
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000151",
        "functionName": "Autonomous Emergency Braking Service 기능",
        "swId": "SW-AEB-SVC",
        "swVersion": "6.1.0",
        "controllerPartNo": "99211-MX800"
      }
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
    "baselineId": "BL-00070",
    "featureId": "FEAT-00054",
    "featureName": "자동 긴급 제동",
    "featureDescription": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "asil": "D",
    "upgNo": "13F111A4",
    "upgVc": "F111A413008",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000152",
        "functionName": "Autonomous Emergency Braking App 기능",
        "swId": "SW-AEB-APP",
        "swVersion": "6.0.0",
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000153",
        "functionName": "Autonomous Emergency Braking Service 기능",
        "swId": "SW-AEB-SVC",
        "swVersion": "6.1.0",
        "controllerPartNo": "99211-MX800"
      }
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
    "baselineId": "BL-00071",
    "featureId": "FEAT-00055",
    "featureName": "자동 긴급 제동",
    "featureDescription": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "asil": "D",
    "upgNo": "13F111A4",
    "upgVc": "F111A413009",
    "country": "JP",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000154",
        "functionName": "Autonomous Emergency Braking App 기능",
        "swId": "SW-AEB-APP",
        "swVersion": "6.0.0",
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000155",
        "functionName": "Autonomous Emergency Braking Service 기능",
        "swId": "SW-AEB-SVC",
        "swVersion": "6.1.0",
        "controllerPartNo": "99211-MX800"
      }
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
    "baselineId": "BL-00072",
    "featureId": "FEAT-00056",
    "featureName": "자동 긴급 제동",
    "featureDescription": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "asil": "D",
    "upgNo": "13F111A4",
    "upgVc": "F111A413010",
    "country": "AU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000156",
        "functionName": "Autonomous Emergency Braking App 기능",
        "swId": "SW-AEB-APP",
        "swVersion": "6.0.0",
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000157",
        "functionName": "Autonomous Emergency Braking Service 기능",
        "swId": "SW-AEB-SVC",
        "swVersion": "6.1.0",
        "controllerPartNo": "99211-MX800"
      }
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
    "baselineId": "BL-00073",
    "featureId": "FEAT-00057",
    "featureName": "자동 긴급 제동",
    "featureDescription": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "asil": "D",
    "upgNo": "13F111A4",
    "upgVc": "F111A413011",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000158",
        "functionName": "Autonomous Emergency Braking App 기능",
        "swId": "SW-AEB-APP",
        "swVersion": "6.0.0",
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000159",
        "functionName": "Autonomous Emergency Braking Service 기능",
        "swId": "SW-AEB-SVC",
        "swVersion": "6.1.0",
        "controllerPartNo": "99211-MX800"
      }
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
    "baselineId": "BL-00074",
    "featureId": "FEAT-00058",
    "featureName": "자동 긴급 제동",
    "featureDescription": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "asil": "D",
    "upgNo": "13F111A4",
    "upgVc": "F111A413012",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000160",
        "functionName": "Autonomous Emergency Braking App 기능",
        "swId": "SW-AEB-APP",
        "swVersion": "6.0.0",
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000161",
        "functionName": "Autonomous Emergency Braking Service 기능",
        "swId": "SW-AEB-SVC",
        "swVersion": "6.1.0",
        "controllerPartNo": "99211-MX800"
      }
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
    "baselineId": "BL-00075",
    "featureId": "FEAT-00059",
    "featureName": "자동 긴급 제동",
    "featureDescription": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "asil": "D",
    "upgNo": "13F111A4",
    "upgVc": "F111A413013",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000162",
        "functionName": "Autonomous Emergency Braking App 기능",
        "swId": "SW-AEB-APP",
        "swVersion": "6.0.0",
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000163",
        "functionName": "Autonomous Emergency Braking Service 기능",
        "swId": "SW-AEB-SVC",
        "swVersion": "6.1.0",
        "controllerPartNo": "99211-MX800"
      }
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
    "baselineId": "BL-00076",
    "featureId": "FEAT-00060",
    "featureName": "운전자 모니터링 시스템",
    "featureDescription": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
    "owner": "Cabin안전기획팀",
    "tags": [
      "safety",
      "driver-monitoring"
    ],
    "asil": "C",
    "upgNo": "25F331A1",
    "upgVc": "F331A125002",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000164",
        "functionName": "Driver Monitoring System App 기능",
        "swId": "SW-DMS-APP",
        "swVersion": "2.0.0",
        "controllerPartNo": "95770-MX200"
      },
      {
        "functionId": "FUNC-000165",
        "functionName": "Driver Monitoring System Service 기능",
        "swId": "SW-DMS-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "95770-MX200"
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
    "baselineId": "BL-00077",
    "featureId": "FEAT-00061",
    "featureName": "운전자 모니터링 시스템",
    "featureDescription": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
    "owner": "Cabin안전기획팀",
    "tags": [
      "safety",
      "driver-monitoring"
    ],
    "asil": "C",
    "upgNo": "25F331A1",
    "upgVc": "F331A125003",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000166",
        "functionName": "Driver Monitoring System App 기능",
        "swId": "SW-DMS-APP",
        "swVersion": "2.0.0",
        "controllerPartNo": "95770-MX200"
      },
      {
        "functionId": "FUNC-000167",
        "functionName": "Driver Monitoring System Service 기능",
        "swId": "SW-DMS-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "95770-MX200"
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
    "baselineId": "BL-00078",
    "featureId": "FEAT-00062",
    "featureName": "운전자 모니터링 시스템",
    "featureDescription": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
    "owner": "Cabin안전기획팀",
    "tags": [
      "safety",
      "driver-monitoring"
    ],
    "asil": "C",
    "upgNo": "25F331A1",
    "upgVc": "F331A125004",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000168",
        "functionName": "Driver Monitoring System App 기능",
        "swId": "SW-DMS-APP",
        "swVersion": "2.0.0",
        "controllerPartNo": "95770-MX200"
      },
      {
        "functionId": "FUNC-000169",
        "functionName": "Driver Monitoring System Service 기능",
        "swId": "SW-DMS-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "95770-MX200"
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
    "baselineId": "BL-00079",
    "featureId": "FEAT-00063",
    "featureName": "운전자 모니터링 시스템",
    "featureDescription": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
    "owner": "Cabin안전기획팀",
    "tags": [
      "safety",
      "driver-monitoring"
    ],
    "asil": "C",
    "upgNo": "25F331A1",
    "upgVc": "F331A125005",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000170",
        "functionName": "Driver Monitoring System App 기능",
        "swId": "SW-DMS-APP",
        "swVersion": "2.0.0",
        "controllerPartNo": "95770-MX200"
      },
      {
        "functionId": "FUNC-000171",
        "functionName": "Driver Monitoring System Service 기능",
        "swId": "SW-DMS-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "95770-MX200"
      }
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
    "baselineId": "BL-00080",
    "featureId": "FEAT-00064",
    "featureName": "스마트폰 디지털 키",
    "featureDescription": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "version": "1.3.0",
    "lifecycle": "DEVELOPING",
    "owner": "Digital Key기획팀",
    "tags": [
      "body",
      "digital-key"
    ],
    "asil": "QM",
    "upgNo": "26F411A2",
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
        "controllerPartNo": "95400-CT500"
      },
      {
        "functionId": "FUNC-000173",
        "functionName": "Phone as Key Service 기능",
        "swId": "SW-PAK-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "95400-CT500"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00081",
    "featureId": "FEAT-00065",
    "featureName": "지능형 속도 제한 보조",
    "featureDescription": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "version": "1.2.0",
    "lifecycle": "VERIFIED",
    "owner": "Regulation기획팀",
    "tags": [
      "adas",
      "speed-assist"
    ],
    "asil": "C",
    "upgNo": "27F111A4",
    "upgVc": "F111A427002",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000174",
        "functionName": "Intelligent Speed Assistance App 기능",
        "swId": "SW-ISA-APP",
        "swVersion": "1.2.0",
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000175",
        "functionName": "Intelligent Speed Assistance Service 기능",
        "swId": "SW-ISA-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99211-MX800"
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
    "baselineId": "BL-00082",
    "featureId": "FEAT-00066",
    "featureName": "지능형 속도 제한 보조",
    "featureDescription": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "version": "1.2.0",
    "lifecycle": "VERIFIED",
    "owner": "Regulation기획팀",
    "tags": [
      "adas",
      "speed-assist"
    ],
    "asil": "C",
    "upgNo": "27F111A4",
    "upgVc": "F111A427003",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000176",
        "functionName": "Intelligent Speed Assistance App 기능",
        "swId": "SW-ISA-APP",
        "swVersion": "1.2.0",
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000177",
        "functionName": "Intelligent Speed Assistance Service 기능",
        "swId": "SW-ISA-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99211-MX800"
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
    "baselineId": "BL-00083",
    "featureId": "FEAT-00067",
    "featureName": "지능형 속도 제한 보조",
    "featureDescription": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "version": "1.2.0",
    "lifecycle": "VERIFIED",
    "owner": "Regulation기획팀",
    "tags": [
      "adas",
      "speed-assist"
    ],
    "asil": "C",
    "upgNo": "27F111A4",
    "upgVc": "F111A427004",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000178",
        "functionName": "Intelligent Speed Assistance App 기능",
        "swId": "SW-ISA-APP",
        "swVersion": "1.2.0",
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000179",
        "functionName": "Intelligent Speed Assistance Service 기능",
        "swId": "SW-ISA-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99211-MX800"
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
    "baselineId": "BL-00084",
    "featureId": "FEAT-00068",
    "featureName": "지능형 속도 제한 보조",
    "featureDescription": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "version": "1.2.0",
    "lifecycle": "VERIFIED",
    "owner": "Regulation기획팀",
    "tags": [
      "adas",
      "speed-assist"
    ],
    "asil": "C",
    "upgNo": "27F111A4",
    "upgVc": "F111A427005",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000180",
        "functionName": "Intelligent Speed Assistance App 기능",
        "swId": "SW-ISA-APP",
        "swVersion": "1.2.0",
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000181",
        "functionName": "Intelligent Speed Assistance Service 기능",
        "swId": "SW-ISA-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99211-MX800"
      }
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
    "baselineId": "BL-00085",
    "featureId": "FEAT-00069",
    "featureName": "긴급 구조 호출",
    "featureDescription": "충돌 감지 시 위치·차량 정보를 PSAP로 전송하고 음성 연결",
    "version": "4.2.0",
    "lifecycle": "RELEASED",
    "owner": "Connected Safety팀",
    "tags": [
      "connected",
      "safety",
      "emergency-call"
    ],
    "asil": "C",
    "upgNo": "28F621A1",
    "upgVc": "F621A128002",
    "country": "US",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000182",
        "functionName": "Emergency Call App 기능",
        "swId": "SW-ECALL-APP",
        "swVersion": "4.2.0",
        "controllerPartNo": "96500-MX300"
      },
      {
        "functionId": "FUNC-000183",
        "functionName": "Emergency Call Service 기능",
        "swId": "SW-ECALL-SVC",
        "swVersion": "4.1.0",
        "controllerPartNo": "96500-MX300"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00086",
    "featureId": "FEAT-00070",
    "featureName": "긴급 구조 호출",
    "featureDescription": "충돌 감지 시 위치·차량 정보를 PSAP로 전송하고 음성 연결",
    "version": "4.2.0",
    "lifecycle": "RELEASED",
    "owner": "Connected Safety팀",
    "tags": [
      "connected",
      "safety",
      "emergency-call"
    ],
    "asil": "C",
    "upgNo": "28F621A1",
    "upgVc": "F621A128003",
    "country": "CA",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000184",
        "functionName": "Emergency Call App 기능",
        "swId": "SW-ECALL-APP",
        "swVersion": "4.2.0",
        "controllerPartNo": "96500-MX300"
      },
      {
        "functionId": "FUNC-000185",
        "functionName": "Emergency Call Service 기능",
        "swId": "SW-ECALL-SVC",
        "swVersion": "4.1.0",
        "controllerPartNo": "96500-MX300"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00087",
    "featureId": "FEAT-00071",
    "featureName": "긴급 구조 호출",
    "featureDescription": "충돌 감지 시 위치·차량 정보를 PSAP로 전송하고 음성 연결",
    "version": "4.2.0",
    "lifecycle": "RELEASED",
    "owner": "Connected Safety팀",
    "tags": [
      "connected",
      "safety",
      "emergency-call"
    ],
    "asil": "C",
    "upgNo": "28F621A1",
    "upgVc": "F621A128004",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000186",
        "functionName": "Emergency Call App 기능",
        "swId": "SW-ECALL-APP",
        "swVersion": "4.2.0",
        "controllerPartNo": "96500-MX300"
      },
      {
        "functionId": "FUNC-000187",
        "functionName": "Emergency Call Service 기능",
        "swId": "SW-ECALL-SVC",
        "swVersion": "4.1.0",
        "controllerPartNo": "96500-MX300"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00088",
    "featureId": "FEAT-00072",
    "featureName": "긴급 구조 호출",
    "featureDescription": "충돌 감지 시 위치·차량 정보를 PSAP로 전송하고 음성 연결",
    "version": "4.2.0",
    "lifecycle": "RELEASED",
    "owner": "Connected Safety팀",
    "tags": [
      "connected",
      "safety",
      "emergency-call"
    ],
    "asil": "C",
    "upgNo": "28F621A1",
    "upgVc": "F621A128005",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000188",
        "functionName": "Emergency Call App 기능",
        "swId": "SW-ECALL-APP",
        "swVersion": "4.2.0",
        "controllerPartNo": "96500-MX300"
      },
      {
        "functionId": "FUNC-000189",
        "functionName": "Emergency Call Service 기능",
        "swId": "SW-ECALL-SVC",
        "swVersion": "4.1.0",
        "controllerPartNo": "96500-MX300"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00089",
    "featureId": "FEAT-00073",
    "featureName": "긴급 구조 호출",
    "featureDescription": "충돌 감지 시 위치·차량 정보를 PSAP로 전송하고 음성 연결",
    "version": "4.2.0",
    "lifecycle": "RELEASED",
    "owner": "Connected Safety팀",
    "tags": [
      "connected",
      "safety",
      "emergency-call"
    ],
    "asil": "C",
    "upgNo": "28F621A1",
    "upgVc": "F621A128006",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000190",
        "functionName": "Emergency Call App 기능",
        "swId": "SW-ECALL-APP",
        "swVersion": "4.2.0",
        "controllerPartNo": "96500-MX300"
      },
      {
        "functionId": "FUNC-000191",
        "functionName": "Emergency Call Service 기능",
        "swId": "SW-ECALL-SVC",
        "swVersion": "4.1.0",
        "controllerPartNo": "96500-MX300"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00090",
    "featureId": "FEAT-00074",
    "featureName": "긴급 구조 호출",
    "featureDescription": "충돌 감지 시 위치·차량 정보를 PSAP로 전송하고 음성 연결",
    "version": "4.2.0",
    "lifecycle": "RELEASED",
    "owner": "Connected Safety팀",
    "tags": [
      "connected",
      "safety",
      "emergency-call"
    ],
    "asil": "C",
    "upgNo": "28F621A1",
    "upgVc": "F621A128007",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000192",
        "functionName": "Emergency Call App 기능",
        "swId": "SW-ECALL-APP",
        "swVersion": "4.2.0",
        "controllerPartNo": "96500-MX300"
      },
      {
        "functionId": "FUNC-000193",
        "functionName": "Emergency Call Service 기능",
        "swId": "SW-ECALL-SVC",
        "swVersion": "4.1.0",
        "controllerPartNo": "96500-MX300"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00091",
    "featureId": "FEAT-00075",
    "featureName": "긴급 구조 호출",
    "featureDescription": "충돌 감지 시 위치·차량 정보를 PSAP로 전송하고 음성 연결",
    "version": "4.2.0",
    "lifecycle": "RELEASED",
    "owner": "Connected Safety팀",
    "tags": [
      "connected",
      "safety",
      "emergency-call"
    ],
    "asil": "C",
    "upgNo": "28F621A1",
    "upgVc": "F621A128008",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000194",
        "functionName": "Emergency Call App 기능",
        "swId": "SW-ECALL-APP",
        "swVersion": "4.2.0",
        "controllerPartNo": "96500-MX300"
      },
      {
        "functionId": "FUNC-000195",
        "functionName": "Emergency Call Service 기능",
        "swId": "SW-ECALL-SVC",
        "swVersion": "4.1.0",
        "controllerPartNo": "96500-MX300"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00092",
    "featureId": "FEAT-00076",
    "featureName": "긴급 구조 호출",
    "featureDescription": "충돌 감지 시 위치·차량 정보를 PSAP로 전송하고 음성 연결",
    "version": "4.2.0",
    "lifecycle": "RELEASED",
    "owner": "Connected Safety팀",
    "tags": [
      "connected",
      "safety",
      "emergency-call"
    ],
    "asil": "C",
    "upgNo": "28F621A1",
    "upgVc": "F621A128009",
    "country": "JP",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000196",
        "functionName": "Emergency Call App 기능",
        "swId": "SW-ECALL-APP",
        "swVersion": "4.2.0",
        "controllerPartNo": "96500-MX300"
      },
      {
        "functionId": "FUNC-000197",
        "functionName": "Emergency Call Service 기능",
        "swId": "SW-ECALL-SVC",
        "swVersion": "4.1.0",
        "controllerPartNo": "96500-MX300"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00093",
    "featureId": "FEAT-00077",
    "featureName": "긴급 구조 호출",
    "featureDescription": "충돌 감지 시 위치·차량 정보를 PSAP로 전송하고 음성 연결",
    "version": "4.2.0",
    "lifecycle": "RELEASED",
    "owner": "Connected Safety팀",
    "tags": [
      "connected",
      "safety",
      "emergency-call"
    ],
    "asil": "C",
    "upgNo": "28F621A1",
    "upgVc": "F621A128010",
    "country": "AU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000198",
        "functionName": "Emergency Call App 기능",
        "swId": "SW-ECALL-APP",
        "swVersion": "4.2.0",
        "controllerPartNo": "96500-MX300"
      },
      {
        "functionId": "FUNC-000199",
        "functionName": "Emergency Call Service 기능",
        "swId": "SW-ECALL-SVC",
        "swVersion": "4.1.0",
        "controllerPartNo": "96500-MX300"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00094",
    "featureId": "FEAT-00078",
    "featureName": "긴급 구조 호출",
    "featureDescription": "충돌 감지 시 위치·차량 정보를 PSAP로 전송하고 음성 연결",
    "version": "4.2.0",
    "lifecycle": "RELEASED",
    "owner": "Connected Safety팀",
    "tags": [
      "connected",
      "safety",
      "emergency-call"
    ],
    "asil": "C",
    "upgNo": "28F621A1",
    "upgVc": "F621A128011",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000200",
        "functionName": "Emergency Call App 기능",
        "swId": "SW-ECALL-APP",
        "swVersion": "4.2.0",
        "controllerPartNo": "96500-MX300"
      },
      {
        "functionId": "FUNC-000201",
        "functionName": "Emergency Call Service 기능",
        "swId": "SW-ECALL-SVC",
        "swVersion": "4.1.0",
        "controllerPartNo": "96500-MX300"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00095",
    "featureId": "FEAT-00079",
    "featureName": "긴급 구조 호출",
    "featureDescription": "충돌 감지 시 위치·차량 정보를 PSAP로 전송하고 음성 연결",
    "version": "4.2.0",
    "lifecycle": "RELEASED",
    "owner": "Connected Safety팀",
    "tags": [
      "connected",
      "safety",
      "emergency-call"
    ],
    "asil": "C",
    "upgNo": "28F621A1",
    "upgVc": "F621A128012",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000202",
        "functionName": "Emergency Call App 기능",
        "swId": "SW-ECALL-APP",
        "swVersion": "4.2.0",
        "controllerPartNo": "96500-MX300"
      },
      {
        "functionId": "FUNC-000203",
        "functionName": "Emergency Call Service 기능",
        "swId": "SW-ECALL-SVC",
        "swVersion": "4.1.0",
        "controllerPartNo": "96500-MX300"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00096",
    "featureId": "FEAT-00080",
    "featureName": "긴급 구조 호출",
    "featureDescription": "충돌 감지 시 위치·차량 정보를 PSAP로 전송하고 음성 연결",
    "version": "4.2.0",
    "lifecycle": "RELEASED",
    "owner": "Connected Safety팀",
    "tags": [
      "connected",
      "safety",
      "emergency-call"
    ],
    "asil": "C",
    "upgNo": "28F621A1",
    "upgVc": "F621A128013",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000204",
        "functionName": "Emergency Call App 기능",
        "swId": "SW-ECALL-APP",
        "swVersion": "4.2.0",
        "controllerPartNo": "96500-MX300"
      },
      {
        "functionId": "FUNC-000205",
        "functionName": "Emergency Call Service 기능",
        "swId": "SW-ECALL-SVC",
        "swVersion": "4.1.0",
        "controllerPartNo": "96500-MX300"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00097",
    "featureId": "FEAT-00081",
    "featureName": "후석 엔터테인먼트 Gen1",
    "featureDescription": "구형 후석 디스플레이에 로컬 미디어와 미러링 제공",
    "version": "2.5.0",
    "lifecycle": "DEPRECATED",
    "owner": "Infotainment상품팀",
    "tags": [
      "ivi",
      "rear-seat",
      "entertainment"
    ],
    "asil": "QM",
    "upgNo": "17F211A2",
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
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000207",
        "functionName": "Rear Seat Entertainment Gen1 Service 기능",
        "swId": "SW-RSE-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Flag"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00098",
    "featureId": "FEAT-00082",
    "featureName": "레거시 원격 시동 Gen1",
    "featureDescription": "3G 기반 구형 원격 시동 서비스로 통신망 종료에 따라 폐기",
    "version": "1.8.4",
    "lifecycle": "RETIRED",
    "owner": "Legacy Service팀",
    "tags": [
      "body",
      "remote-start"
    ],
    "asil": "QM",
    "upgNo": "29F411A3",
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
        "controllerPartNo": "95400-LG100"
      },
      {
        "functionId": "FUNC-000209",
        "functionName": "Legacy Remote Start Gen1 Service 기능",
        "swId": "SW-RSTART-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "95400-LG100"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00099",
    "featureId": "FEAT-00083",
    "featureName": "배터리 급속충전 예열",
    "featureDescription": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "asil": "QM",
    "upgNo": "19F711A1",
    "upgVc": "F711A119002",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Long Range",
    "functions": [
      {
        "functionId": "FUNC-000210",
        "functionName": "Battery Fast-charge Preconditioning App 기능",
        "swId": "SW-BPRE-APP",
        "swVersion": "0.2.0",
        "controllerPartNo": "37501-EV800"
      },
      {
        "functionId": "FUNC-000211",
        "functionName": "Battery Fast-charge Preconditioning Service 기능",
        "swId": "SW-BPRE-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "37501-EV800"
      }
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00100",
    "featureId": "FEAT-00084",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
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
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000213",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00101",
    "featureId": "FEAT-00084",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212003",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Calligraphy",
    "functions": [
      {
        "functionId": "FUNC-000214",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000215",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00102",
    "featureId": "FEAT-00085",
    "featureName": "배터리 급속충전 예열",
    "featureDescription": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "asil": "QM",
    "upgNo": "19F711A1",
    "upgVc": "F711A119003",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000216",
        "functionName": "Battery Fast-charge Preconditioning App 기능",
        "swId": "SW-BPRE-APP",
        "swVersion": "0.2.0",
        "controllerPartNo": "37501-EV800"
      },
      {
        "functionId": "FUNC-000217",
        "functionName": "Battery Fast-charge Preconditioning Service 기능",
        "swId": "SW-BPRE-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "37501-EV800"
      }
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00103",
    "featureId": "FEAT-00086",
    "featureName": "예측 공조",
    "featureDescription": "일정·날씨·배터리 상태를 이용해 탑승 전 공조를 제안",
    "version": "0.3.0",
    "lifecycle": "PROPOSED",
    "owner": "Climate기획팀",
    "tags": [
      "cabin",
      "climate"
    ],
    "asil": "QM",
    "upgNo": "24F631A1",
    "upgVc": "F631A124002",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000218",
        "functionName": "Predictive Climate Control App 기능",
        "swId": "SW-PCLM-APP",
        "swVersion": "0.3.0",
        "controllerPartNo": "99220-MX100"
      },
      {
        "functionId": "FUNC-000219",
        "functionName": "Predictive Climate Control Service 기능",
        "swId": "SW-PCLM-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99220-MX100"
      }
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
    "baselineId": "BL-00104",
    "featureId": "FEAT-00087",
    "featureName": "배터리 급속충전 예열",
    "featureDescription": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "asil": "QM",
    "upgNo": "19F711A1",
    "upgVc": "F711A119004",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000220",
        "functionName": "Battery Fast-charge Preconditioning App 기능",
        "swId": "SW-BPRE-APP",
        "swVersion": "0.2.0",
        "controllerPartNo": "37501-EV800"
      },
      {
        "functionId": "FUNC-000221",
        "functionName": "Battery Fast-charge Preconditioning Service 기능",
        "swId": "SW-BPRE-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "37501-EV800"
      }
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00105",
    "featureId": "FEAT-00088",
    "featureName": "예측 공조",
    "featureDescription": "일정·날씨·배터리 상태를 이용해 탑승 전 공조를 제안",
    "version": "0.3.0",
    "lifecycle": "PROPOSED",
    "owner": "Climate기획팀",
    "tags": [
      "cabin",
      "climate"
    ],
    "asil": "QM",
    "upgNo": "24F631A1",
    "upgVc": "F631A124003",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000222",
        "functionName": "Predictive Climate Control App 기능",
        "swId": "SW-PCLM-APP",
        "swVersion": "0.3.0",
        "controllerPartNo": "99220-MX100"
      },
      {
        "functionId": "FUNC-000223",
        "functionName": "Predictive Climate Control Service 기능",
        "swId": "SW-PCLM-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99220-MX100"
      }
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
    "baselineId": "BL-00106",
    "featureId": "FEAT-00089",
    "featureName": "배터리 급속충전 예열",
    "featureDescription": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "asil": "QM",
    "upgNo": "19F711A1",
    "upgVc": "F711A119005",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000224",
        "functionName": "Battery Fast-charge Preconditioning App 기능",
        "swId": "SW-BPRE-APP",
        "swVersion": "0.2.0",
        "controllerPartNo": "37501-EV800"
      },
      {
        "functionId": "FUNC-000225",
        "functionName": "Battery Fast-charge Preconditioning Service 기능",
        "swId": "SW-BPRE-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "37501-EV800"
      }
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00107",
    "featureId": "FEAT-00090",
    "featureName": "예측 공조",
    "featureDescription": "일정·날씨·배터리 상태를 이용해 탑승 전 공조를 제안",
    "version": "0.3.0",
    "lifecycle": "PROPOSED",
    "owner": "Climate기획팀",
    "tags": [
      "cabin",
      "climate"
    ],
    "asil": "QM",
    "upgNo": "24F631A1",
    "upgVc": "F631A124004",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000226",
        "functionName": "Predictive Climate Control App 기능",
        "swId": "SW-PCLM-APP",
        "swVersion": "0.3.0",
        "controllerPartNo": "99220-MX100"
      },
      {
        "functionId": "FUNC-000227",
        "functionName": "Predictive Climate Control Service 기능",
        "swId": "SW-PCLM-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99220-MX100"
      }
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
    "baselineId": "BL-00108",
    "featureId": "FEAT-00091",
    "featureName": "배터리 급속충전 예열",
    "featureDescription": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "asil": "QM",
    "upgNo": "19F711A1",
    "upgVc": "F711A119006",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000228",
        "functionName": "Battery Fast-charge Preconditioning App 기능",
        "swId": "SW-BPRE-APP",
        "swVersion": "0.2.0",
        "controllerPartNo": "37501-EV800"
      },
      {
        "functionId": "FUNC-000229",
        "functionName": "Battery Fast-charge Preconditioning Service 기능",
        "swId": "SW-BPRE-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "37501-EV800"
      }
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00109",
    "featureId": "FEAT-00092",
    "featureName": "예측 공조",
    "featureDescription": "일정·날씨·배터리 상태를 이용해 탑승 전 공조를 제안",
    "version": "0.3.0",
    "lifecycle": "PROPOSED",
    "owner": "Climate기획팀",
    "tags": [
      "cabin",
      "climate"
    ],
    "asil": "QM",
    "upgNo": "24F631A1",
    "upgVc": "F631A124005",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000230",
        "functionName": "Predictive Climate Control App 기능",
        "swId": "SW-PCLM-APP",
        "swVersion": "0.3.0",
        "controllerPartNo": "99220-MX100"
      },
      {
        "functionId": "FUNC-000231",
        "functionName": "Predictive Climate Control Service 기능",
        "swId": "SW-PCLM-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99220-MX100"
      }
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
    "baselineId": "BL-00110",
    "featureId": "FEAT-00093",
    "featureName": "배터리 급속충전 예열",
    "featureDescription": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "asil": "QM",
    "upgNo": "19F711A1",
    "upgVc": "F711A119007",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000232",
        "functionName": "Battery Fast-charge Preconditioning App 기능",
        "swId": "SW-BPRE-APP",
        "swVersion": "0.2.0",
        "controllerPartNo": "37501-EV800"
      },
      {
        "functionId": "FUNC-000233",
        "functionName": "Battery Fast-charge Preconditioning Service 기능",
        "swId": "SW-BPRE-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "37501-EV800"
      }
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00111",
    "featureId": "FEAT-00094",
    "featureName": "예측 공조",
    "featureDescription": "일정·날씨·배터리 상태를 이용해 탑승 전 공조를 제안",
    "version": "0.3.0",
    "lifecycle": "PROPOSED",
    "owner": "Climate기획팀",
    "tags": [
      "cabin",
      "climate"
    ],
    "asil": "QM",
    "upgNo": "24F631A1",
    "upgVc": "F631A124006",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000234",
        "functionName": "Predictive Climate Control App 기능",
        "swId": "SW-PCLM-APP",
        "swVersion": "0.3.0",
        "controllerPartNo": "99220-MX100"
      },
      {
        "functionId": "FUNC-000235",
        "functionName": "Predictive Climate Control Service 기능",
        "swId": "SW-PCLM-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99220-MX100"
      }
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
    "baselineId": "BL-00112",
    "featureId": "FEAT-00095",
    "featureName": "배터리 급속충전 예열",
    "featureDescription": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "asil": "QM",
    "upgNo": "19F711A1",
    "upgVc": "F711A119008",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000236",
        "functionName": "Battery Fast-charge Preconditioning App 기능",
        "swId": "SW-BPRE-APP",
        "swVersion": "0.2.0",
        "controllerPartNo": "37501-EV800"
      },
      {
        "functionId": "FUNC-000237",
        "functionName": "Battery Fast-charge Preconditioning Service 기능",
        "swId": "SW-BPRE-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "37501-EV800"
      }
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00113",
    "featureId": "FEAT-00096",
    "featureName": "예측 공조",
    "featureDescription": "일정·날씨·배터리 상태를 이용해 탑승 전 공조를 제안",
    "version": "0.3.0",
    "lifecycle": "PROPOSED",
    "owner": "Climate기획팀",
    "tags": [
      "cabin",
      "climate"
    ],
    "asil": "QM",
    "upgNo": "24F631A1",
    "upgVc": "F631A124007",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000238",
        "functionName": "Predictive Climate Control App 기능",
        "swId": "SW-PCLM-APP",
        "swVersion": "0.3.0",
        "controllerPartNo": "99220-MX100"
      },
      {
        "functionId": "FUNC-000239",
        "functionName": "Predictive Climate Control Service 기능",
        "swId": "SW-PCLM-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99220-MX100"
      }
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
    "baselineId": "BL-00114",
    "featureId": "FEAT-00097",
    "featureName": "전자식 차동 제한 제어",
    "featureDescription": "노면과 주행 모드에 따라 좌우 구동 토크를 배분",
    "version": "1.1.0",
    "lifecycle": "APPROVED",
    "owner": "Driving성능팀",
    "tags": [
      "chassis",
      "handling"
    ],
    "asil": "B",
    "upgNo": "21F511A2",
    "upgVc": "F511A221002",
    "country": "CA",
    "vehicleModel": "EV5",
    "trim": "AWD",
    "functions": [
      {
        "functionId": "FUNC-000240",
        "functionName": "Electronic Limited Slip Differential App 기능",
        "swId": "SW-ELSD-APP",
        "swVersion": "1.1.0",
        "controllerPartNo": "39110-EV900"
      },
      {
        "functionId": "FUNC-000241",
        "functionName": "Electronic Limited Slip Differential Service 기능",
        "swId": "SW-ELSD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "39110-EV900"
      }
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00115",
    "featureId": "FEAT-00098",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgNo": "15F211A2",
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
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000243",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00116",
    "featureId": "FEAT-00099",
    "featureName": "스마트폰 디지털 키",
    "featureDescription": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "version": "1.3.0",
    "lifecycle": "DEVELOPING",
    "owner": "Digital Key기획팀",
    "tags": [
      "body",
      "digital-key"
    ],
    "asil": "QM",
    "upgNo": "26F411A2",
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
        "controllerPartNo": "95400-CT500"
      },
      {
        "functionId": "FUNC-000245",
        "functionName": "Phone as Key Service 기능",
        "swId": "SW-PAK-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "95400-CT500"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00117",
    "featureId": "FEAT-00100",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgNo": "15F211A2",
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
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000247",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00118",
    "featureId": "FEAT-00101",
    "featureName": "스마트폰 디지털 키",
    "featureDescription": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "version": "1.3.0",
    "lifecycle": "DEVELOPING",
    "owner": "Digital Key기획팀",
    "tags": [
      "body",
      "digital-key"
    ],
    "asil": "QM",
    "upgNo": "26F411A2",
    "upgVc": "F411A226004",
    "country": "US",
    "vehicleModel": "GN8",
    "trim": "Limited",
    "functions": [
      {
        "functionId": "FUNC-000248",
        "functionName": "Phone as Key App 기능",
        "swId": "SW-PAK-APP",
        "swVersion": "1.3.0",
        "controllerPartNo": "95400-CT500"
      },
      {
        "functionId": "FUNC-000249",
        "functionName": "Phone as Key Service 기능",
        "swId": "SW-PAK-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "95400-CT500"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00119",
    "featureId": "FEAT-00102",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgNo": "15F211A2",
    "upgVc": "F211A215004",
    "country": "US",
    "vehicleModel": "GN8",
    "trim": "Limited",
    "functions": [
      {
        "functionId": "FUNC-000250",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000251",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00120",
    "featureId": "FEAT-00103",
    "featureName": "스마트폰 디지털 키",
    "featureDescription": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "version": "1.3.0",
    "lifecycle": "DEVELOPING",
    "owner": "Digital Key기획팀",
    "tags": [
      "body",
      "digital-key"
    ],
    "asil": "QM",
    "upgNo": "26F411A2",
    "upgVc": "F411A226005",
    "country": "US",
    "vehicleModel": "GN8",
    "trim": "Executive",
    "functions": [
      {
        "functionId": "FUNC-000252",
        "functionName": "Phone as Key App 기능",
        "swId": "SW-PAK-APP",
        "swVersion": "1.3.0",
        "controllerPartNo": "95400-CT500"
      },
      {
        "functionId": "FUNC-000253",
        "functionName": "Phone as Key Service 기능",
        "swId": "SW-PAK-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "95400-CT500"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00121",
    "featureId": "FEAT-00104",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgNo": "15F211A2",
    "upgVc": "F211A215005",
    "country": "US",
    "vehicleModel": "GN8",
    "trim": "Executive",
    "functions": [
      {
        "functionId": "FUNC-000254",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000255",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00122",
    "featureId": "FEAT-00105",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgNo": "15F211A2",
    "upgVc": "F211A215006",
    "country": "CA",
    "vehicleModel": "CT2",
    "trim": "Limited",
    "functions": [
      {
        "functionId": "FUNC-000256",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000257",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00123",
    "featureId": "FEAT-00106",
    "featureName": "스마트폰 디지털 키",
    "featureDescription": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "version": "1.3.0",
    "lifecycle": "DEVELOPING",
    "owner": "Digital Key기획팀",
    "tags": [
      "body",
      "digital-key"
    ],
    "asil": "QM",
    "upgNo": "26F411A2",
    "upgVc": "F411A226006",
    "country": "CA",
    "vehicleModel": "CT2",
    "trim": "Executive",
    "functions": [
      {
        "functionId": "FUNC-000258",
        "functionName": "Phone as Key App 기능",
        "swId": "SW-PAK-APP",
        "swVersion": "1.3.0",
        "controllerPartNo": "95400-CT500"
      },
      {
        "functionId": "FUNC-000259",
        "functionName": "Phone as Key Service 기능",
        "swId": "SW-PAK-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "95400-CT500"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00124",
    "featureId": "FEAT-00107",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgNo": "15F211A2",
    "upgVc": "F211A215007",
    "country": "CA",
    "vehicleModel": "CT2",
    "trim": "Executive",
    "functions": [
      {
        "functionId": "FUNC-000260",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000261",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00125",
    "featureId": "FEAT-00108",
    "featureName": "스마트폰 디지털 키",
    "featureDescription": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "version": "1.3.0",
    "lifecycle": "DEVELOPING",
    "owner": "Digital Key기획팀",
    "tags": [
      "body",
      "digital-key"
    ],
    "asil": "QM",
    "upgNo": "26F411A2",
    "upgVc": "F411A226007",
    "country": "CA",
    "vehicleModel": "GN8",
    "trim": "Limited",
    "functions": [
      {
        "functionId": "FUNC-000262",
        "functionName": "Phone as Key App 기능",
        "swId": "SW-PAK-APP",
        "swVersion": "1.3.0",
        "controllerPartNo": "95400-CT500"
      },
      {
        "functionId": "FUNC-000263",
        "functionName": "Phone as Key Service 기능",
        "swId": "SW-PAK-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "95400-CT500"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00126",
    "featureId": "FEAT-00109",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgNo": "15F211A2",
    "upgVc": "F211A215008",
    "country": "CA",
    "vehicleModel": "GN8",
    "trim": "Limited",
    "functions": [
      {
        "functionId": "FUNC-000264",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000265",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00127",
    "featureId": "FEAT-00110",
    "featureName": "스마트폰 디지털 키",
    "featureDescription": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "version": "1.3.0",
    "lifecycle": "DEVELOPING",
    "owner": "Digital Key기획팀",
    "tags": [
      "body",
      "digital-key"
    ],
    "asil": "QM",
    "upgNo": "26F411A2",
    "upgVc": "F411A226008",
    "country": "CA",
    "vehicleModel": "GN8",
    "trim": "Executive",
    "functions": [
      {
        "functionId": "FUNC-000266",
        "functionName": "Phone as Key App 기능",
        "swId": "SW-PAK-APP",
        "swVersion": "1.3.0",
        "controllerPartNo": "95400-CT500"
      },
      {
        "functionId": "FUNC-000267",
        "functionName": "Phone as Key Service 기능",
        "swId": "SW-PAK-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "95400-CT500"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00128",
    "featureId": "FEAT-00111",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgNo": "15F211A2",
    "upgVc": "F211A215009",
    "country": "CA",
    "vehicleModel": "GN8",
    "trim": "Executive",
    "functions": [
      {
        "functionId": "FUNC-000268",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000269",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00129",
    "featureId": "FEAT-00112",
    "featureName": "스마트폰 디지털 키",
    "featureDescription": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "version": "1.3.0",
    "lifecycle": "DEVELOPING",
    "owner": "Digital Key기획팀",
    "tags": [
      "body",
      "digital-key"
    ],
    "asil": "QM",
    "upgNo": "26F411A2",
    "upgVc": "F411A226009",
    "country": "JP",
    "vehicleModel": "CT2",
    "trim": "Limited",
    "functions": [
      {
        "functionId": "FUNC-000270",
        "functionName": "Phone as Key App 기능",
        "swId": "SW-PAK-APP",
        "swVersion": "1.3.0",
        "controllerPartNo": "95400-CT500"
      },
      {
        "functionId": "FUNC-000271",
        "functionName": "Phone as Key Service 기능",
        "swId": "SW-PAK-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "95400-CT500"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00130",
    "featureId": "FEAT-00113",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgNo": "15F211A2",
    "upgVc": "F211A215010",
    "country": "JP",
    "vehicleModel": "CT2",
    "trim": "Limited",
    "functions": [
      {
        "functionId": "FUNC-000272",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000273",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00131",
    "featureId": "FEAT-00114",
    "featureName": "스마트폰 디지털 키",
    "featureDescription": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "version": "1.3.0",
    "lifecycle": "DEVELOPING",
    "owner": "Digital Key기획팀",
    "tags": [
      "body",
      "digital-key"
    ],
    "asil": "QM",
    "upgNo": "26F411A2",
    "upgVc": "F411A226010",
    "country": "JP",
    "vehicleModel": "CT2",
    "trim": "Executive",
    "functions": [
      {
        "functionId": "FUNC-000274",
        "functionName": "Phone as Key App 기능",
        "swId": "SW-PAK-APP",
        "swVersion": "1.3.0",
        "controllerPartNo": "95400-CT500"
      },
      {
        "functionId": "FUNC-000275",
        "functionName": "Phone as Key Service 기능",
        "swId": "SW-PAK-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "95400-CT500"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00132",
    "featureId": "FEAT-00115",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgNo": "15F211A2",
    "upgVc": "F211A215011",
    "country": "JP",
    "vehicleModel": "CT2",
    "trim": "Executive",
    "functions": [
      {
        "functionId": "FUNC-000276",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000277",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00133",
    "featureId": "FEAT-00116",
    "featureName": "스마트폰 디지털 키",
    "featureDescription": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "version": "1.3.0",
    "lifecycle": "DEVELOPING",
    "owner": "Digital Key기획팀",
    "tags": [
      "body",
      "digital-key"
    ],
    "asil": "QM",
    "upgNo": "26F411A2",
    "upgVc": "F411A226011",
    "country": "JP",
    "vehicleModel": "GN8",
    "trim": "Limited",
    "functions": [
      {
        "functionId": "FUNC-000278",
        "functionName": "Phone as Key App 기능",
        "swId": "SW-PAK-APP",
        "swVersion": "1.3.0",
        "controllerPartNo": "95400-CT500"
      },
      {
        "functionId": "FUNC-000279",
        "functionName": "Phone as Key Service 기능",
        "swId": "SW-PAK-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "95400-CT500"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00134",
    "featureId": "FEAT-00117",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgNo": "15F211A2",
    "upgVc": "F211A215012",
    "country": "JP",
    "vehicleModel": "GN8",
    "trim": "Limited",
    "functions": [
      {
        "functionId": "FUNC-000280",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000281",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00135",
    "featureId": "FEAT-00118",
    "featureName": "스마트폰 디지털 키",
    "featureDescription": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "version": "1.3.0",
    "lifecycle": "DEVELOPING",
    "owner": "Digital Key기획팀",
    "tags": [
      "body",
      "digital-key"
    ],
    "asil": "QM",
    "upgNo": "26F411A2",
    "upgVc": "F411A226012",
    "country": "JP",
    "vehicleModel": "GN8",
    "trim": "Executive",
    "functions": [
      {
        "functionId": "FUNC-000282",
        "functionName": "Phone as Key App 기능",
        "swId": "SW-PAK-APP",
        "swVersion": "1.3.0",
        "controllerPartNo": "95400-CT500"
      },
      {
        "functionId": "FUNC-000283",
        "functionName": "Phone as Key Service 기능",
        "swId": "SW-PAK-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "95400-CT500"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00136",
    "featureId": "FEAT-00119",
    "featureName": "스마트폰 디지털 키",
    "featureDescription": "UWB·BLE 기반 스마트폰 인증으로 도어 및 시동 제어",
    "version": "1.3.0",
    "lifecycle": "DEVELOPING",
    "owner": "Digital Key기획팀",
    "tags": [
      "body",
      "digital-key"
    ],
    "asil": "QM",
    "upgNo": "26F411A2",
    "upgVc": "F411A226013",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000284",
        "functionName": "Phone as Key App 기능",
        "swId": "SW-PAK-APP",
        "swVersion": "1.3.0",
        "controllerPartNo": "95400-CT500"
      },
      {
        "functionId": "FUNC-000285",
        "functionName": "Phone as Key Service 기능",
        "swId": "SW-PAK-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "95400-CT500"
      }
    ],
    "controlPoints": [
      "Flag",
      "DTC"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00137",
    "featureId": "FEAT-00120",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgNo": "15F211A2",
    "upgVc": "F211A215013",
    "country": "US",
    "vehicleModel": "CE1",
    "trim": "Limited",
    "functions": [
      {
        "functionId": "FUNC-000286",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000287",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00138",
    "featureId": "FEAT-00121",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgNo": "15F211A2",
    "upgVc": "F211A215014",
    "country": "CA",
    "vehicleModel": "CE1",
    "trim": "Limited",
    "functions": [
      {
        "functionId": "FUNC-000288",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000289",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00139",
    "featureId": "FEAT-00122",
    "featureName": "스노우 주행 모드",
    "featureDescription": "저마찰 노면에서 구동력·회생제동·차체 자세를 통합 제어",
    "version": "2.0.0",
    "lifecycle": "APPROVED",
    "owner": "Vehicle Dynamics팀",
    "tags": [
      "chassis",
      "snow-mode"
    ],
    "asil": "B",
    "upgNo": "22F511A2",
    "upgVc": "F511A222002",
    "country": "KR",
    "vehicleModel": "EV9",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000290",
        "functionName": "Snow Driving Mode App 기능",
        "swId": "SW-SNOW-APP",
        "swVersion": "2.0.0",
        "controllerPartNo": "39110-EV900"
      },
      {
        "functionId": "FUNC-000291",
        "functionName": "Snow Driving Mode Service 기능",
        "swId": "SW-SNOW-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "39110-EV900"
      }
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
    "baselineId": "BL-00140",
    "featureId": "FEAT-00123",
    "featureName": "배터리 급속충전 예열",
    "featureDescription": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "asil": "QM",
    "upgNo": "19F711A1",
    "upgVc": "F711A119009",
    "country": "KR",
    "vehicleModel": "EV9",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000292",
        "functionName": "Battery Fast-charge Preconditioning App 기능",
        "swId": "SW-BPRE-APP",
        "swVersion": "0.2.0",
        "controllerPartNo": "37501-EV800"
      },
      {
        "functionId": "FUNC-000293",
        "functionName": "Battery Fast-charge Preconditioning Service 기능",
        "swId": "SW-BPRE-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "37501-EV800"
      }
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00141",
    "featureId": "FEAT-00124",
    "featureName": "스노우 주행 모드",
    "featureDescription": "저마찰 노면에서 구동력·회생제동·차체 자세를 통합 제어",
    "version": "2.0.0",
    "lifecycle": "APPROVED",
    "owner": "Vehicle Dynamics팀",
    "tags": [
      "chassis",
      "snow-mode"
    ],
    "asil": "B",
    "upgNo": "22F511A2",
    "upgVc": "F511A222003",
    "country": "EU",
    "vehicleModel": "EV9",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000294",
        "functionName": "Snow Driving Mode App 기능",
        "swId": "SW-SNOW-APP",
        "swVersion": "2.0.0",
        "controllerPartNo": "39110-EV900"
      },
      {
        "functionId": "FUNC-000295",
        "functionName": "Snow Driving Mode Service 기능",
        "swId": "SW-SNOW-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "39110-EV900"
      }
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
    "baselineId": "BL-00142",
    "featureId": "FEAT-00125",
    "featureName": "배터리 급속충전 예열",
    "featureDescription": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "asil": "QM",
    "upgNo": "19F711A1",
    "upgVc": "F711A119010",
    "country": "EU",
    "vehicleModel": "EV9",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000296",
        "functionName": "Battery Fast-charge Preconditioning App 기능",
        "swId": "SW-BPRE-APP",
        "swVersion": "0.2.0",
        "controllerPartNo": "37501-EV800"
      },
      {
        "functionId": "FUNC-000297",
        "functionName": "Battery Fast-charge Preconditioning Service 기능",
        "swId": "SW-BPRE-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "37501-EV800"
      }
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00143",
    "featureId": "FEAT-00126",
    "featureName": "배터리 급속충전 예열",
    "featureDescription": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "asil": "QM",
    "upgNo": "19F711A1",
    "upgVc": "F711A119011",
    "country": "KR",
    "vehicleModel": "EV6",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000298",
        "functionName": "Battery Fast-charge Preconditioning App 기능",
        "swId": "SW-BPRE-APP",
        "swVersion": "0.2.0",
        "controllerPartNo": "37501-EV800"
      },
      {
        "functionId": "FUNC-000299",
        "functionName": "Battery Fast-charge Preconditioning Service 기능",
        "swId": "SW-BPRE-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "37501-EV800"
      }
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00144",
    "featureId": "FEAT-00127",
    "featureName": "예측 공조",
    "featureDescription": "일정·날씨·배터리 상태를 이용해 탑승 전 공조를 제안",
    "version": "0.3.0",
    "lifecycle": "PROPOSED",
    "owner": "Climate기획팀",
    "tags": [
      "cabin",
      "climate"
    ],
    "asil": "QM",
    "upgNo": "24F631A1",
    "upgVc": "F631A124008",
    "country": "KR",
    "vehicleModel": "EV6",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000300",
        "functionName": "Predictive Climate Control App 기능",
        "swId": "SW-PCLM-APP",
        "swVersion": "0.3.0",
        "controllerPartNo": "99220-MX100"
      },
      {
        "functionId": "FUNC-000301",
        "functionName": "Predictive Climate Control Service 기능",
        "swId": "SW-PCLM-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99220-MX100"
      }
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
    "baselineId": "BL-00145",
    "featureId": "FEAT-00128",
    "featureName": "예측 공조",
    "featureDescription": "일정·날씨·배터리 상태를 이용해 탑승 전 공조를 제안",
    "version": "0.3.0",
    "lifecycle": "PROPOSED",
    "owner": "Climate기획팀",
    "tags": [
      "cabin",
      "climate"
    ],
    "asil": "QM",
    "upgNo": "24F631A1",
    "upgVc": "F631A124009",
    "country": "KR",
    "vehicleModel": "EV9",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000302",
        "functionName": "Predictive Climate Control App 기능",
        "swId": "SW-PCLM-APP",
        "swVersion": "0.3.0",
        "controllerPartNo": "99220-MX100"
      },
      {
        "functionId": "FUNC-000303",
        "functionName": "Predictive Climate Control Service 기능",
        "swId": "SW-PCLM-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99220-MX100"
      }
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
    "baselineId": "BL-00146",
    "featureId": "FEAT-00129",
    "featureName": "배터리 급속충전 예열",
    "featureDescription": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "asil": "QM",
    "upgNo": "19F711A1",
    "upgVc": "F711A119012",
    "country": "US",
    "vehicleModel": "EV6",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000304",
        "functionName": "Battery Fast-charge Preconditioning App 기능",
        "swId": "SW-BPRE-APP",
        "swVersion": "0.2.0",
        "controllerPartNo": "37501-EV800"
      },
      {
        "functionId": "FUNC-000305",
        "functionName": "Battery Fast-charge Preconditioning Service 기능",
        "swId": "SW-BPRE-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "37501-EV800"
      }
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00147",
    "featureId": "FEAT-00130",
    "featureName": "예측 공조",
    "featureDescription": "일정·날씨·배터리 상태를 이용해 탑승 전 공조를 제안",
    "version": "0.3.0",
    "lifecycle": "PROPOSED",
    "owner": "Climate기획팀",
    "tags": [
      "cabin",
      "climate"
    ],
    "asil": "QM",
    "upgNo": "24F631A1",
    "upgVc": "F631A124010",
    "country": "US",
    "vehicleModel": "EV6",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000306",
        "functionName": "Predictive Climate Control App 기능",
        "swId": "SW-PCLM-APP",
        "swVersion": "0.3.0",
        "controllerPartNo": "99220-MX100"
      },
      {
        "functionId": "FUNC-000307",
        "functionName": "Predictive Climate Control Service 기능",
        "swId": "SW-PCLM-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99220-MX100"
      }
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
    "baselineId": "BL-00148",
    "featureId": "FEAT-00131",
    "featureName": "배터리 급속충전 예열",
    "featureDescription": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "asil": "QM",
    "upgNo": "19F711A1",
    "upgVc": "F711A119013",
    "country": "US",
    "vehicleModel": "EV9",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000308",
        "functionName": "Battery Fast-charge Preconditioning App 기능",
        "swId": "SW-BPRE-APP",
        "swVersion": "0.2.0",
        "controllerPartNo": "37501-EV800"
      },
      {
        "functionId": "FUNC-000309",
        "functionName": "Battery Fast-charge Preconditioning Service 기능",
        "swId": "SW-BPRE-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "37501-EV800"
      }
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00149",
    "featureId": "FEAT-00132",
    "featureName": "예측 공조",
    "featureDescription": "일정·날씨·배터리 상태를 이용해 탑승 전 공조를 제안",
    "version": "0.3.0",
    "lifecycle": "PROPOSED",
    "owner": "Climate기획팀",
    "tags": [
      "cabin",
      "climate"
    ],
    "asil": "QM",
    "upgNo": "24F631A1",
    "upgVc": "F631A124011",
    "country": "US",
    "vehicleModel": "EV9",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000310",
        "functionName": "Predictive Climate Control App 기능",
        "swId": "SW-PCLM-APP",
        "swVersion": "0.3.0",
        "controllerPartNo": "99220-MX100"
      },
      {
        "functionId": "FUNC-000311",
        "functionName": "Predictive Climate Control Service 기능",
        "swId": "SW-PCLM-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99220-MX100"
      }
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
    "baselineId": "BL-00150",
    "featureId": "FEAT-00133",
    "featureName": "배터리 급속충전 예열",
    "featureDescription": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "asil": "QM",
    "upgNo": "19F711A1",
    "upgVc": "F711A119014",
    "country": "EU",
    "vehicleModel": "EV6",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000312",
        "functionName": "Battery Fast-charge Preconditioning App 기능",
        "swId": "SW-BPRE-APP",
        "swVersion": "0.2.0",
        "controllerPartNo": "37501-EV800"
      },
      {
        "functionId": "FUNC-000313",
        "functionName": "Battery Fast-charge Preconditioning Service 기능",
        "swId": "SW-BPRE-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "37501-EV800"
      }
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00151",
    "featureId": "FEAT-00134",
    "featureName": "예측 공조",
    "featureDescription": "일정·날씨·배터리 상태를 이용해 탑승 전 공조를 제안",
    "version": "0.3.0",
    "lifecycle": "PROPOSED",
    "owner": "Climate기획팀",
    "tags": [
      "cabin",
      "climate"
    ],
    "asil": "QM",
    "upgNo": "24F631A1",
    "upgVc": "F631A124012",
    "country": "EU",
    "vehicleModel": "EV6",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000314",
        "functionName": "Predictive Climate Control App 기능",
        "swId": "SW-PCLM-APP",
        "swVersion": "0.3.0",
        "controllerPartNo": "99220-MX100"
      },
      {
        "functionId": "FUNC-000315",
        "functionName": "Predictive Climate Control Service 기능",
        "swId": "SW-PCLM-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99220-MX100"
      }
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
    "baselineId": "BL-00152",
    "featureId": "FEAT-00135",
    "featureName": "예측 공조",
    "featureDescription": "일정·날씨·배터리 상태를 이용해 탑승 전 공조를 제안",
    "version": "0.3.0",
    "lifecycle": "PROPOSED",
    "owner": "Climate기획팀",
    "tags": [
      "cabin",
      "climate"
    ],
    "asil": "QM",
    "upgNo": "24F631A1",
    "upgVc": "F631A124013",
    "country": "EU",
    "vehicleModel": "EV9",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000316",
        "functionName": "Predictive Climate Control App 기능",
        "swId": "SW-PCLM-APP",
        "swVersion": "0.3.0",
        "controllerPartNo": "99220-MX100"
      },
      {
        "functionId": "FUNC-000317",
        "functionName": "Predictive Climate Control Service 기능",
        "swId": "SW-PCLM-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99220-MX100"
      }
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
    "baselineId": "BL-00153",
    "featureId": "FEAT-00136",
    "featureName": "후석 엔터테인먼트 Gen1",
    "featureDescription": "구형 후석 디스플레이에 로컬 미디어와 미러링 제공",
    "version": "2.5.0",
    "lifecycle": "DEPRECATED",
    "owner": "Infotainment상품팀",
    "tags": [
      "ivi",
      "rear-seat",
      "entertainment"
    ],
    "asil": "QM",
    "upgNo": "17F211A2",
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
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000319",
        "functionName": "Rear Seat Entertainment Gen1 Service 기능",
        "swId": "SW-RSE-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Flag"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00154",
    "featureId": "FEAT-00137",
    "featureName": "후석 엔터테인먼트 Gen1",
    "featureDescription": "구형 후석 디스플레이에 로컬 미디어와 미러링 제공",
    "version": "2.5.0",
    "lifecycle": "DEPRECATED",
    "owner": "Infotainment상품팀",
    "tags": [
      "ivi",
      "rear-seat",
      "entertainment"
    ],
    "asil": "QM",
    "upgNo": "17F211A2",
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
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000321",
        "functionName": "Rear Seat Entertainment Gen1 Service 기능",
        "swId": "SW-RSE-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Flag"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00155",
    "featureId": "FEAT-00138",
    "featureName": "운전자 모니터링 시스템",
    "featureDescription": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
    "owner": "Cabin안전기획팀",
    "tags": [
      "safety",
      "driver-monitoring"
    ],
    "asil": "C",
    "upgNo": "25F331A1",
    "upgVc": "F331A125006",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000322",
        "functionName": "Driver Monitoring System App 기능",
        "swId": "SW-DMS-APP",
        "swVersion": "2.0.0",
        "controllerPartNo": "95770-MX200"
      },
      {
        "functionId": "FUNC-000323",
        "functionName": "Driver Monitoring System Service 기능",
        "swId": "SW-DMS-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "95770-MX200"
      }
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
    "baselineId": "BL-00156",
    "featureId": "FEAT-00139",
    "featureName": "지능형 속도 제한 보조",
    "featureDescription": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "version": "1.2.0",
    "lifecycle": "VERIFIED",
    "owner": "Regulation기획팀",
    "tags": [
      "adas",
      "speed-assist"
    ],
    "asil": "C",
    "upgNo": "27F111A4",
    "upgVc": "F111A427006",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000324",
        "functionName": "Intelligent Speed Assistance App 기능",
        "swId": "SW-ISA-APP",
        "swVersion": "1.2.0",
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000325",
        "functionName": "Intelligent Speed Assistance Service 기능",
        "swId": "SW-ISA-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99211-MX800"
      }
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
    "baselineId": "BL-00157",
    "featureId": "FEAT-00140",
    "featureName": "자동 긴급 제동",
    "featureDescription": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "asil": "D",
    "upgNo": "13F111A4",
    "upgVc": "F111A413014",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000326",
        "functionName": "Autonomous Emergency Braking App 기능",
        "swId": "SW-AEB-APP",
        "swVersion": "6.0.0",
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000327",
        "functionName": "Autonomous Emergency Braking Service 기능",
        "swId": "SW-AEB-SVC",
        "swVersion": "6.1.0",
        "controllerPartNo": "99211-MX800"
      }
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
    "baselineId": "BL-00158",
    "featureId": "FEAT-00141",
    "featureName": "운전자 모니터링 시스템",
    "featureDescription": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
    "owner": "Cabin안전기획팀",
    "tags": [
      "safety",
      "driver-monitoring"
    ],
    "asil": "C",
    "upgNo": "25F331A1",
    "upgVc": "F331A125007",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000328",
        "functionName": "Driver Monitoring System App 기능",
        "swId": "SW-DMS-APP",
        "swVersion": "2.0.0",
        "controllerPartNo": "95770-MX200"
      },
      {
        "functionId": "FUNC-000329",
        "functionName": "Driver Monitoring System Service 기능",
        "swId": "SW-DMS-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "95770-MX200"
      }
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
    "baselineId": "BL-00159",
    "featureId": "FEAT-00142",
    "featureName": "지능형 속도 제한 보조",
    "featureDescription": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "version": "1.2.0",
    "lifecycle": "VERIFIED",
    "owner": "Regulation기획팀",
    "tags": [
      "adas",
      "speed-assist"
    ],
    "asil": "C",
    "upgNo": "27F111A4",
    "upgVc": "F111A427007",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000330",
        "functionName": "Intelligent Speed Assistance App 기능",
        "swId": "SW-ISA-APP",
        "swVersion": "1.2.0",
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000331",
        "functionName": "Intelligent Speed Assistance Service 기능",
        "swId": "SW-ISA-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99211-MX800"
      }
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
    "baselineId": "BL-00160",
    "featureId": "FEAT-00143",
    "featureName": "자동 긴급 제동",
    "featureDescription": "차량·보행자·자전거 충돌 위험을 판단해 자동 제동",
    "version": "6.0.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS안전기획팀",
    "tags": [
      "adas",
      "braking",
      "safety"
    ],
    "asil": "D",
    "upgNo": "13F111A4",
    "upgVc": "F111A413015",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000332",
        "functionName": "Autonomous Emergency Braking App 기능",
        "swId": "SW-AEB-APP",
        "swVersion": "6.0.0",
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000333",
        "functionName": "Autonomous Emergency Braking Service 기능",
        "swId": "SW-AEB-SVC",
        "swVersion": "6.1.0",
        "controllerPartNo": "99211-MX800"
      }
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
    "baselineId": "BL-00161",
    "featureId": "FEAT-00144",
    "featureName": "서라운드 뷰 모니터",
    "featureDescription": "차량 주변 360도 영상을 운전자에게 제공",
    "version": "3.2.0",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision"
    ],
    "asil": "QM",
    "upgNo": "15F211A1",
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
        "controllerPartNo": "96560-NX410"
      },
      {
        "functionId": "FUNC-000335",
        "functionName": "Camera ECU Firmware 기능",
        "swId": "SW-CAMERA-FW",
        "swVersion": "8.1.0",
        "controllerPartNo": "95790-NX300"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00162",
    "featureId": "FEAT-00144",
    "featureName": "서라운드 뷰 모니터",
    "featureDescription": "차량 주변 360도 영상을 운전자에게 제공",
    "version": "3.3.0",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision"
    ],
    "asil": "QM",
    "upgNo": "15F211A1",
    "upgVc": "F211A115002",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000336",
        "functionName": "Surround View App 기능",
        "swId": "SW-SVM-APP",
        "swVersion": "3.2.1",
        "controllerPartNo": "96560-NX410"
      },
      {
        "functionId": "FUNC-000337",
        "functionName": "Camera ECU Firmware 기능",
        "swId": "SW-CAMERA-FW",
        "swVersion": "8.1.0",
        "controllerPartNo": "95790-NX300"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00163",
    "featureId": "FEAT-00145",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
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
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000339",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00164",
    "featureId": "FEAT-00145",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212004",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000340",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000341",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00165",
    "featureId": "FEAT-00146",
    "featureName": "주차 충돌방지 보조",
    "featureDescription": "주차 중 장애물 충돌 위험 시 제동 지원",
    "version": "1.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "parking",
      "safety"
    ],
    "asil": "C",
    "upgNo": "12F111A1",
    "upgVc": "F111A112002",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Inspiration",
    "functions": [
      {
        "functionId": "FUNC-000342",
        "functionName": "Parking Collision App 기능",
        "swId": "SW-PCA-APP",
        "swVersion": "1.5.6",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000343",
        "functionName": "USS Service 기능",
        "swId": "SW-USS-SVC",
        "swVersion": "2.2.0",
        "controllerPartNo": "99211-NX400"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00166",
    "featureId": "FEAT-00146",
    "featureName": "주차 충돌방지 보조",
    "featureDescription": "주차 중 장애물 충돌 위험 시 제동 지원",
    "version": "1.6.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "parking",
      "safety"
    ],
    "asil": "C",
    "upgNo": "12F111A1",
    "upgVc": "F111A112002",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Inspiration",
    "functions": [
      {
        "functionId": "FUNC-000344",
        "functionName": "Parking Collision App 기능",
        "swId": "SW-PCA-APP",
        "swVersion": "1.5.6",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000345",
        "functionName": "USS Service 기능",
        "swId": "SW-USS-SVC",
        "swVersion": "2.2.0",
        "controllerPartNo": "99211-NX400"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00167",
    "featureId": "FEAT-00147",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212005",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Inspiration",
    "functions": [
      {
        "functionId": "FUNC-000346",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000347",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00168",
    "featureId": "FEAT-00147",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212005",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Inspiration",
    "functions": [
      {
        "functionId": "FUNC-000348",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000349",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00169",
    "featureId": "FEAT-00148",
    "featureName": "주차 충돌방지 보조",
    "featureDescription": "주차 중 장애물 충돌 위험 시 제동 지원",
    "version": "1.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "parking",
      "safety"
    ],
    "asil": "C",
    "upgNo": "12F111A1",
    "upgVc": "F111A112003",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000350",
        "functionName": "Parking Collision App 기능",
        "swId": "SW-PCA-APP",
        "swVersion": "1.5.6",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000351",
        "functionName": "USS Service 기능",
        "swId": "SW-USS-SVC",
        "swVersion": "2.2.0",
        "controllerPartNo": "99211-NX400"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00170",
    "featureId": "FEAT-00148",
    "featureName": "주차 충돌방지 보조",
    "featureDescription": "주차 중 장애물 충돌 위험 시 제동 지원",
    "version": "1.6.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "parking",
      "safety"
    ],
    "asil": "C",
    "upgNo": "12F111A1",
    "upgVc": "F111A112003",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000352",
        "functionName": "Parking Collision App 기능",
        "swId": "SW-PCA-APP",
        "swVersion": "1.5.6",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000353",
        "functionName": "USS Service 기능",
        "swId": "SW-USS-SVC",
        "swVersion": "2.2.0",
        "controllerPartNo": "99211-NX400"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00171",
    "featureId": "FEAT-00149",
    "featureName": "서라운드 뷰 모니터",
    "featureDescription": "차량 주변 360도 영상을 운전자에게 제공",
    "version": "3.2.0",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision"
    ],
    "asil": "QM",
    "upgNo": "15F211A1",
    "upgVc": "F211A115003",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000354",
        "functionName": "Surround View App 기능",
        "swId": "SW-SVM-APP",
        "swVersion": "3.2.1",
        "controllerPartNo": "96560-NX410"
      },
      {
        "functionId": "FUNC-000355",
        "functionName": "Camera ECU Firmware 기능",
        "swId": "SW-CAMERA-FW",
        "swVersion": "8.1.0",
        "controllerPartNo": "95790-NX300"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00172",
    "featureId": "FEAT-00149",
    "featureName": "서라운드 뷰 모니터",
    "featureDescription": "차량 주변 360도 영상을 운전자에게 제공",
    "version": "3.3.0",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision"
    ],
    "asil": "QM",
    "upgNo": "15F211A1",
    "upgVc": "F211A115003",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000356",
        "functionName": "Surround View App 기능",
        "swId": "SW-SVM-APP",
        "swVersion": "3.2.1",
        "controllerPartNo": "96560-NX410"
      },
      {
        "functionId": "FUNC-000357",
        "functionName": "Camera ECU Firmware 기능",
        "swId": "SW-CAMERA-FW",
        "swVersion": "8.1.0",
        "controllerPartNo": "95790-NX300"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00173",
    "featureId": "FEAT-00150",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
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
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000359",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00174",
    "featureId": "FEAT-00150",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212006",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000360",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000361",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00175",
    "featureId": "FEAT-00151",
    "featureName": "주차 충돌방지 보조",
    "featureDescription": "주차 중 장애물 충돌 위험 시 제동 지원",
    "version": "1.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "parking",
      "safety"
    ],
    "asil": "C",
    "upgNo": "12F111A1",
    "upgVc": "F111A112004",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000362",
        "functionName": "Parking Collision App 기능",
        "swId": "SW-PCA-APP",
        "swVersion": "1.5.6",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000363",
        "functionName": "USS Service 기능",
        "swId": "SW-USS-SVC",
        "swVersion": "2.2.0",
        "controllerPartNo": "99211-NX400"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00176",
    "featureId": "FEAT-00151",
    "featureName": "주차 충돌방지 보조",
    "featureDescription": "주차 중 장애물 충돌 위험 시 제동 지원",
    "version": "1.6.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "parking",
      "safety"
    ],
    "asil": "C",
    "upgNo": "12F111A1",
    "upgVc": "F111A112004",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000364",
        "functionName": "Parking Collision App 기능",
        "swId": "SW-PCA-APP",
        "swVersion": "1.5.6",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000365",
        "functionName": "USS Service 기능",
        "swId": "SW-USS-SVC",
        "swVersion": "2.2.0",
        "controllerPartNo": "99211-NX400"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00177",
    "featureId": "FEAT-00152",
    "featureName": "서라운드 뷰 모니터",
    "featureDescription": "차량 주변 360도 영상을 운전자에게 제공",
    "version": "3.2.0",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision"
    ],
    "asil": "QM",
    "upgNo": "15F211A1",
    "upgVc": "F211A115004",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000366",
        "functionName": "Surround View App 기능",
        "swId": "SW-SVM-APP",
        "swVersion": "3.2.1",
        "controllerPartNo": "96560-NX410"
      },
      {
        "functionId": "FUNC-000367",
        "functionName": "Camera ECU Firmware 기능",
        "swId": "SW-CAMERA-FW",
        "swVersion": "8.1.0",
        "controllerPartNo": "95790-NX300"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00178",
    "featureId": "FEAT-00152",
    "featureName": "서라운드 뷰 모니터",
    "featureDescription": "차량 주변 360도 영상을 운전자에게 제공",
    "version": "3.3.0",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision"
    ],
    "asil": "QM",
    "upgNo": "15F211A1",
    "upgVc": "F211A115004",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000368",
        "functionName": "Surround View App 기능",
        "swId": "SW-SVM-APP",
        "swVersion": "3.2.1",
        "controllerPartNo": "96560-NX410"
      },
      {
        "functionId": "FUNC-000369",
        "functionName": "Camera ECU Firmware 기능",
        "swId": "SW-CAMERA-FW",
        "swVersion": "8.1.0",
        "controllerPartNo": "95790-NX300"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00179",
    "featureId": "FEAT-00153",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212007",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000370",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000371",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00180",
    "featureId": "FEAT-00153",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212007",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000372",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000373",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00181",
    "featureId": "FEAT-00154",
    "featureName": "주차 충돌방지 보조",
    "featureDescription": "주차 중 장애물 충돌 위험 시 제동 지원",
    "version": "1.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "parking",
      "safety"
    ],
    "asil": "C",
    "upgNo": "12F111A1",
    "upgVc": "F111A112005",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000374",
        "functionName": "Parking Collision App 기능",
        "swId": "SW-PCA-APP",
        "swVersion": "1.5.6",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000375",
        "functionName": "USS Service 기능",
        "swId": "SW-USS-SVC",
        "swVersion": "2.2.0",
        "controllerPartNo": "99211-NX400"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00182",
    "featureId": "FEAT-00154",
    "featureName": "주차 충돌방지 보조",
    "featureDescription": "주차 중 장애물 충돌 위험 시 제동 지원",
    "version": "1.6.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "parking",
      "safety"
    ],
    "asil": "C",
    "upgNo": "12F111A1",
    "upgVc": "F111A112005",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000376",
        "functionName": "Parking Collision App 기능",
        "swId": "SW-PCA-APP",
        "swVersion": "1.5.6",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000377",
        "functionName": "USS Service 기능",
        "swId": "SW-USS-SVC",
        "swVersion": "2.2.0",
        "controllerPartNo": "99211-NX400"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00183",
    "featureId": "FEAT-00155",
    "featureName": "서라운드 뷰 모니터",
    "featureDescription": "차량 주변 360도 영상을 운전자에게 제공",
    "version": "3.2.0",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision"
    ],
    "asil": "QM",
    "upgNo": "15F211A1",
    "upgVc": "F211A115005",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000378",
        "functionName": "Surround View App 기능",
        "swId": "SW-SVM-APP",
        "swVersion": "3.2.1",
        "controllerPartNo": "96560-NX410"
      },
      {
        "functionId": "FUNC-000379",
        "functionName": "Camera ECU Firmware 기능",
        "swId": "SW-CAMERA-FW",
        "swVersion": "8.1.0",
        "controllerPartNo": "95790-NX300"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00184",
    "featureId": "FEAT-00155",
    "featureName": "서라운드 뷰 모니터",
    "featureDescription": "차량 주변 360도 영상을 운전자에게 제공",
    "version": "3.3.0",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision"
    ],
    "asil": "QM",
    "upgNo": "15F211A1",
    "upgVc": "F211A115005",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000380",
        "functionName": "Surround View App 기능",
        "swId": "SW-SVM-APP",
        "swVersion": "3.2.1",
        "controllerPartNo": "96560-NX410"
      },
      {
        "functionId": "FUNC-000381",
        "functionName": "Camera ECU Firmware 기능",
        "swId": "SW-CAMERA-FW",
        "swVersion": "8.1.0",
        "controllerPartNo": "95790-NX300"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00185",
    "featureId": "FEAT-00156",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212008",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000382",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000383",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00186",
    "featureId": "FEAT-00156",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212008",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000384",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000385",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00187",
    "featureId": "FEAT-00157",
    "featureName": "주차 충돌방지 보조",
    "featureDescription": "주차 중 장애물 충돌 위험 시 제동 지원",
    "version": "1.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "parking",
      "safety"
    ],
    "asil": "C",
    "upgNo": "12F111A1",
    "upgVc": "F111A112006",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000386",
        "functionName": "Parking Collision App 기능",
        "swId": "SW-PCA-APP",
        "swVersion": "1.5.6",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000387",
        "functionName": "USS Service 기능",
        "swId": "SW-USS-SVC",
        "swVersion": "2.2.0",
        "controllerPartNo": "99211-NX400"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00188",
    "featureId": "FEAT-00157",
    "featureName": "주차 충돌방지 보조",
    "featureDescription": "주차 중 장애물 충돌 위험 시 제동 지원",
    "version": "1.6.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "parking",
      "safety"
    ],
    "asil": "C",
    "upgNo": "12F111A1",
    "upgVc": "F111A112006",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000388",
        "functionName": "Parking Collision App 기능",
        "swId": "SW-PCA-APP",
        "swVersion": "1.5.6",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000389",
        "functionName": "USS Service 기능",
        "swId": "SW-USS-SVC",
        "swVersion": "2.2.0",
        "controllerPartNo": "99211-NX400"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00189",
    "featureId": "FEAT-00158",
    "featureName": "서라운드 뷰 모니터",
    "featureDescription": "차량 주변 360도 영상을 운전자에게 제공",
    "version": "3.2.0",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision"
    ],
    "asil": "QM",
    "upgNo": "15F211A1",
    "upgVc": "F211A115006",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000390",
        "functionName": "Surround View App 기능",
        "swId": "SW-SVM-APP",
        "swVersion": "3.2.1",
        "controllerPartNo": "96560-NX410"
      },
      {
        "functionId": "FUNC-000391",
        "functionName": "Camera ECU Firmware 기능",
        "swId": "SW-CAMERA-FW",
        "swVersion": "8.1.0",
        "controllerPartNo": "95790-NX300"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00190",
    "featureId": "FEAT-00158",
    "featureName": "서라운드 뷰 모니터",
    "featureDescription": "차량 주변 360도 영상을 운전자에게 제공",
    "version": "3.3.0",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision"
    ],
    "asil": "QM",
    "upgNo": "15F211A1",
    "upgVc": "F211A115006",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000392",
        "functionName": "Surround View App 기능",
        "swId": "SW-SVM-APP",
        "swVersion": "3.2.1",
        "controllerPartNo": "96560-NX410"
      },
      {
        "functionId": "FUNC-000393",
        "functionName": "Camera ECU Firmware 기능",
        "swId": "SW-CAMERA-FW",
        "swVersion": "8.1.0",
        "controllerPartNo": "95790-NX300"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00191",
    "featureId": "FEAT-00159",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212009",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000394",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000395",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00192",
    "featureId": "FEAT-00159",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212009",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000396",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000397",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00193",
    "featureId": "FEAT-00160",
    "featureName": "주차 충돌방지 보조",
    "featureDescription": "주차 중 장애물 충돌 위험 시 제동 지원",
    "version": "1.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "parking",
      "safety"
    ],
    "asil": "C",
    "upgNo": "12F111A1",
    "upgVc": "F111A112007",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000398",
        "functionName": "Parking Collision App 기능",
        "swId": "SW-PCA-APP",
        "swVersion": "1.5.6",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000399",
        "functionName": "USS Service 기능",
        "swId": "SW-USS-SVC",
        "swVersion": "2.2.0",
        "controllerPartNo": "99211-NX400"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00194",
    "featureId": "FEAT-00160",
    "featureName": "주차 충돌방지 보조",
    "featureDescription": "주차 중 장애물 충돌 위험 시 제동 지원",
    "version": "1.6.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "parking",
      "safety"
    ],
    "asil": "C",
    "upgNo": "12F111A1",
    "upgVc": "F111A112007",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000400",
        "functionName": "Parking Collision App 기능",
        "swId": "SW-PCA-APP",
        "swVersion": "1.5.6",
        "controllerPartNo": "99211-NX400"
      },
      {
        "functionId": "FUNC-000401",
        "functionName": "USS Service 기능",
        "swId": "SW-USS-SVC",
        "swVersion": "2.2.0",
        "controllerPartNo": "99211-NX400"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00195",
    "featureId": "FEAT-00161",
    "featureName": "서라운드 뷰 모니터",
    "featureDescription": "차량 주변 360도 영상을 운전자에게 제공",
    "version": "3.2.0",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision"
    ],
    "asil": "QM",
    "upgNo": "15F211A1",
    "upgVc": "F211A115007",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000402",
        "functionName": "Surround View App 기능",
        "swId": "SW-SVM-APP",
        "swVersion": "3.2.1",
        "controllerPartNo": "96560-NX410"
      },
      {
        "functionId": "FUNC-000403",
        "functionName": "Camera ECU Firmware 기능",
        "swId": "SW-CAMERA-FW",
        "swVersion": "8.1.0",
        "controllerPartNo": "95790-NX300"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00196",
    "featureId": "FEAT-00161",
    "featureName": "서라운드 뷰 모니터",
    "featureDescription": "차량 주변 360도 영상을 운전자에게 제공",
    "version": "3.3.0",
    "lifecycle": "VERIFIED",
    "owner": "UX기획팀",
    "tags": [
      "parking",
      "vision"
    ],
    "asil": "QM",
    "upgNo": "15F211A1",
    "upgVc": "F211A115007",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000404",
        "functionName": "Surround View App 기능",
        "swId": "SW-SVM-APP",
        "swVersion": "3.2.1",
        "controllerPartNo": "96560-NX410"
      },
      {
        "functionId": "FUNC-000405",
        "functionName": "Camera ECU Firmware 기능",
        "swId": "SW-CAMERA-FW",
        "swVersion": "8.1.0",
        "controllerPartNo": "95790-NX300"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00197",
    "featureId": "FEAT-00162",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212010",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000406",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000407",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00198",
    "featureId": "FEAT-00162",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212010",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000408",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000409",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00199",
    "featureId": "FEAT-00163",
    "featureName": "차로 유지 보조",
    "featureDescription": "차선 이탈을 감지해 조향을 보조",
    "version": "3.7.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "lane-assist"
    ],
    "asil": "C",
    "upgNo": "12F111A3",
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
        "controllerPartNo": "99211-NE500"
      },
      {
        "functionId": "FUNC-000411",
        "functionName": "ADAS Firmware 기능",
        "swId": "SW-ADAS-FW",
        "swVersion": "11.0.1",
        "controllerPartNo": "99211-NE500"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00200",
    "featureId": "FEAT-00163",
    "featureName": "차로 유지 보조",
    "featureDescription": "차선 이탈을 감지해 조향을 보조",
    "version": "3.8.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "lane-assist"
    ],
    "asil": "C",
    "upgNo": "12F111A3",
    "upgVc": "F111A312011",
    "country": "KR",
    "vehicleModel": "GN7",
    "trim": "Calligraphy",
    "functions": [
      {
        "functionId": "FUNC-000412",
        "functionName": "Lane Keeping App 기능",
        "swId": "SW-LKA-APP",
        "swVersion": "3.7.2",
        "controllerPartNo": "99211-NE500"
      },
      {
        "functionId": "FUNC-000413",
        "functionName": "ADAS Firmware 기능",
        "swId": "SW-ADAS-FW",
        "swVersion": "11.0.1",
        "controllerPartNo": "99211-NE500"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00201",
    "featureId": "FEAT-00164",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212011",
    "country": "US",
    "vehicleModel": "CE1",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000414",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000415",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00202",
    "featureId": "FEAT-00164",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212011",
    "country": "US",
    "vehicleModel": "CE1",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000416",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000417",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00203",
    "featureId": "FEAT-00165",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212012",
    "country": "CA",
    "vehicleModel": "CE1",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000418",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000419",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00204",
    "featureId": "FEAT-00165",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212012",
    "country": "CA",
    "vehicleModel": "CE1",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000420",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000421",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00205",
    "featureId": "FEAT-00166",
    "featureName": "운전자 모니터링 시스템",
    "featureDescription": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
    "owner": "Cabin안전기획팀",
    "tags": [
      "safety",
      "driver-monitoring"
    ],
    "asil": "C",
    "upgNo": "25F331A1",
    "upgVc": "F331A125008",
    "country": "KR",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000422",
        "functionName": "Driver Monitoring System App 기능",
        "swId": "SW-DMS-APP",
        "swVersion": "2.0.0",
        "controllerPartNo": "95770-MX200"
      },
      {
        "functionId": "FUNC-000423",
        "functionName": "Driver Monitoring System Service 기능",
        "swId": "SW-DMS-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "95770-MX200"
      }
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
    "baselineId": "BL-00206",
    "featureId": "FEAT-00167",
    "featureName": "운전자 모니터링 시스템",
    "featureDescription": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
    "owner": "Cabin안전기획팀",
    "tags": [
      "safety",
      "driver-monitoring"
    ],
    "asil": "C",
    "upgNo": "25F331A1",
    "upgVc": "F331A125009",
    "country": "US",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000424",
        "functionName": "Driver Monitoring System App 기능",
        "swId": "SW-DMS-APP",
        "swVersion": "2.0.0",
        "controllerPartNo": "95770-MX200"
      },
      {
        "functionId": "FUNC-000425",
        "functionName": "Driver Monitoring System Service 기능",
        "swId": "SW-DMS-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "95770-MX200"
      }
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
    "baselineId": "BL-00207",
    "featureId": "FEAT-00168",
    "featureName": "운전자 모니터링 시스템",
    "featureDescription": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
    "owner": "Cabin안전기획팀",
    "tags": [
      "safety",
      "driver-monitoring"
    ],
    "asil": "C",
    "upgNo": "25F331A1",
    "upgVc": "F331A125010",
    "country": "CA",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000426",
        "functionName": "Driver Monitoring System App 기능",
        "swId": "SW-DMS-APP",
        "swVersion": "2.0.0",
        "controllerPartNo": "95770-MX200"
      },
      {
        "functionId": "FUNC-000427",
        "functionName": "Driver Monitoring System Service 기능",
        "swId": "SW-DMS-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "95770-MX200"
      }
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
    "baselineId": "BL-00208",
    "featureId": "FEAT-00169",
    "featureName": "운전자 모니터링 시스템",
    "featureDescription": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
    "owner": "Cabin안전기획팀",
    "tags": [
      "safety",
      "driver-monitoring"
    ],
    "asil": "C",
    "upgNo": "25F331A1",
    "upgVc": "F331A125011",
    "country": "JP",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000428",
        "functionName": "Driver Monitoring System App 기능",
        "swId": "SW-DMS-APP",
        "swVersion": "2.0.0",
        "controllerPartNo": "95770-MX200"
      },
      {
        "functionId": "FUNC-000429",
        "functionName": "Driver Monitoring System Service 기능",
        "swId": "SW-DMS-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "95770-MX200"
      }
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
    "baselineId": "BL-00209",
    "featureId": "FEAT-00170",
    "featureName": "운전자 모니터링 시스템",
    "featureDescription": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
    "owner": "Cabin안전기획팀",
    "tags": [
      "safety",
      "driver-monitoring"
    ],
    "asil": "C",
    "upgNo": "25F331A1",
    "upgVc": "F331A125012",
    "country": "AU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000430",
        "functionName": "Driver Monitoring System App 기능",
        "swId": "SW-DMS-APP",
        "swVersion": "2.0.0",
        "controllerPartNo": "95770-MX200"
      },
      {
        "functionId": "FUNC-000431",
        "functionName": "Driver Monitoring System Service 기능",
        "swId": "SW-DMS-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "95770-MX200"
      }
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
    "baselineId": "BL-00210",
    "featureId": "FEAT-00171",
    "featureName": "운전자 모니터링 시스템",
    "featureDescription": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
    "owner": "Cabin안전기획팀",
    "tags": [
      "safety",
      "driver-monitoring"
    ],
    "asil": "C",
    "upgNo": "25F331A1",
    "upgVc": "F331A125013",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000432",
        "functionName": "Driver Monitoring System App 기능",
        "swId": "SW-DMS-APP",
        "swVersion": "2.0.0",
        "controllerPartNo": "95770-MX200"
      },
      {
        "functionId": "FUNC-000433",
        "functionName": "Driver Monitoring System Service 기능",
        "swId": "SW-DMS-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "95770-MX200"
      }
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
    "baselineId": "BL-00211",
    "featureId": "FEAT-00172",
    "featureName": "운전자 모니터링 시스템",
    "featureDescription": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
    "owner": "Cabin안전기획팀",
    "tags": [
      "safety",
      "driver-monitoring"
    ],
    "asil": "C",
    "upgNo": "25F331A1",
    "upgVc": "F331A125014",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000434",
        "functionName": "Driver Monitoring System App 기능",
        "swId": "SW-DMS-APP",
        "swVersion": "2.0.0",
        "controllerPartNo": "95770-MX200"
      },
      {
        "functionId": "FUNC-000435",
        "functionName": "Driver Monitoring System Service 기능",
        "swId": "SW-DMS-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "95770-MX200"
      }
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
    "baselineId": "BL-00212",
    "featureId": "FEAT-00173",
    "featureName": "운전자 모니터링 시스템",
    "featureDescription": "시선·눈감음·주의분산을 감지해 단계별 경고",
    "version": "2.0.0",
    "lifecycle": "VERIFIED",
    "owner": "Cabin안전기획팀",
    "tags": [
      "safety",
      "driver-monitoring"
    ],
    "asil": "C",
    "upgNo": "25F331A1",
    "upgVc": "F331A125015",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000436",
        "functionName": "Driver Monitoring System App 기능",
        "swId": "SW-DMS-APP",
        "swVersion": "2.0.0",
        "controllerPartNo": "95770-MX200"
      },
      {
        "functionId": "FUNC-000437",
        "functionName": "Driver Monitoring System Service 기능",
        "swId": "SW-DMS-SVC",
        "swVersion": "2.1.0",
        "controllerPartNo": "95770-MX200"
      }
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
    "baselineId": "BL-00213",
    "featureId": "FEAT-00174",
    "featureName": "배터리 급속충전 예열",
    "featureDescription": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "asil": "QM",
    "upgNo": "19F711A1",
    "upgVc": "F711A119015",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "SX(O)",
    "functions": [
      {
        "functionId": "FUNC-000438",
        "functionName": "Battery Fast-charge Preconditioning App 기능",
        "swId": "SW-BPRE-APP",
        "swVersion": "0.2.0",
        "controllerPartNo": "37501-EV800"
      },
      {
        "functionId": "FUNC-000439",
        "functionName": "Battery Fast-charge Preconditioning Service 기능",
        "swId": "SW-BPRE-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "37501-EV800"
      }
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00214",
    "featureId": "FEAT-00175",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgNo": "15F211A2",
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
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000441",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00215",
    "featureId": "FEAT-00176",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgNo": "15F211A2",
    "upgVc": "F211A215016",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000442",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000443",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00216",
    "featureId": "FEAT-00177",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgNo": "15F211A2",
    "upgVc": "F211A215017",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000444",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000445",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00217",
    "featureId": "FEAT-00178",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgNo": "15F211A2",
    "upgVc": "F211A215018",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000446",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000447",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00218",
    "featureId": "FEAT-00179",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgNo": "15F211A2",
    "upgVc": "F211A215019",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000448",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000449",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00219",
    "featureId": "FEAT-00180",
    "featureName": "배터리 급속충전 예열",
    "featureDescription": "충전소 도착 전 배터리 온도를 최적화해 급속충전 성능 확보",
    "version": "0.2.0",
    "lifecycle": "PROPOSED",
    "owner": "EV Energy기획팀",
    "tags": [
      "energy",
      "battery",
      "climate"
    ],
    "asil": "QM",
    "upgNo": "19F711A1",
    "upgVc": "F711A119016",
    "country": "CA",
    "vehicleModel": "EV5",
    "trim": "AWD",
    "functions": [
      {
        "functionId": "FUNC-000450",
        "functionName": "Battery Fast-charge Preconditioning App 기능",
        "swId": "SW-BPRE-APP",
        "swVersion": "0.2.0",
        "controllerPartNo": "37501-EV800"
      },
      {
        "functionId": "FUNC-000451",
        "functionName": "Battery Fast-charge Preconditioning Service 기능",
        "swId": "SW-BPRE-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "37501-EV800"
      }
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00220",
    "featureId": "FEAT-00181",
    "featureName": "전자식 차동 제한 제어",
    "featureDescription": "노면과 주행 모드에 따라 좌우 구동 토크를 배분",
    "version": "1.1.0",
    "lifecycle": "APPROVED",
    "owner": "Driving성능팀",
    "tags": [
      "chassis",
      "handling"
    ],
    "asil": "B",
    "upgNo": "21F511A2",
    "upgVc": "F511A221003",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000452",
        "functionName": "Electronic Limited Slip Differential App 기능",
        "swId": "SW-ELSD-APP",
        "swVersion": "1.1.0",
        "controllerPartNo": "39110-EV900"
      },
      {
        "functionId": "FUNC-000453",
        "functionName": "Electronic Limited Slip Differential Service 기능",
        "swId": "SW-ELSD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "39110-EV900"
      }
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00221",
    "featureId": "FEAT-00182",
    "featureName": "전자식 차동 제한 제어",
    "featureDescription": "노면과 주행 모드에 따라 좌우 구동 토크를 배분",
    "version": "1.1.0",
    "lifecycle": "APPROVED",
    "owner": "Driving성능팀",
    "tags": [
      "chassis",
      "handling"
    ],
    "asil": "B",
    "upgNo": "21F511A2",
    "upgVc": "F511A221004",
    "country": "EU",
    "vehicleModel": "NX4 PE",
    "trim": "Ultimate",
    "functions": [
      {
        "functionId": "FUNC-000454",
        "functionName": "Electronic Limited Slip Differential App 기능",
        "swId": "SW-ELSD-APP",
        "swVersion": "1.1.0",
        "controllerPartNo": "39110-EV900"
      },
      {
        "functionId": "FUNC-000455",
        "functionName": "Electronic Limited Slip Differential Service 기능",
        "swId": "SW-ELSD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "39110-EV900"
      }
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00222",
    "featureId": "FEAT-00183",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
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
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000457",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00223",
    "featureId": "FEAT-00183",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212013",
    "country": "US",
    "vehicleModel": "NX4 PE",
    "trim": "Limited",
    "functions": [
      {
        "functionId": "FUNC-000458",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000459",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00224",
    "featureId": "FEAT-00184",
    "featureName": "전자식 차동 제한 제어",
    "featureDescription": "노면과 주행 모드에 따라 좌우 구동 토크를 배분",
    "version": "1.1.0",
    "lifecycle": "APPROVED",
    "owner": "Driving성능팀",
    "tags": [
      "chassis",
      "handling"
    ],
    "asil": "B",
    "upgNo": "21F511A2",
    "upgVc": "F511A221005",
    "country": "US",
    "vehicleModel": "NX4 PE",
    "trim": "Limited",
    "functions": [
      {
        "functionId": "FUNC-000460",
        "functionName": "Electronic Limited Slip Differential App 기능",
        "swId": "SW-ELSD-APP",
        "swVersion": "1.1.0",
        "controllerPartNo": "39110-EV900"
      },
      {
        "functionId": "FUNC-000461",
        "functionName": "Electronic Limited Slip Differential Service 기능",
        "swId": "SW-ELSD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "39110-EV900"
      }
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00225",
    "featureId": "FEAT-00185",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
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
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000463",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00226",
    "featureId": "FEAT-00185",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212014",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Highlander",
    "functions": [
      {
        "functionId": "FUNC-000464",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000465",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00227",
    "featureId": "FEAT-00186",
    "featureName": "전자식 차동 제한 제어",
    "featureDescription": "노면과 주행 모드에 따라 좌우 구동 토크를 배분",
    "version": "1.1.0",
    "lifecycle": "APPROVED",
    "owner": "Driving성능팀",
    "tags": [
      "chassis",
      "handling"
    ],
    "asil": "B",
    "upgNo": "21F511A2",
    "upgVc": "F511A221006",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Highlander",
    "functions": [
      {
        "functionId": "FUNC-000466",
        "functionName": "Electronic Limited Slip Differential App 기능",
        "swId": "SW-ELSD-APP",
        "swVersion": "1.1.0",
        "controllerPartNo": "39110-EV900"
      },
      {
        "functionId": "FUNC-000467",
        "functionName": "Electronic Limited Slip Differential Service 기능",
        "swId": "SW-ELSD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "39110-EV900"
      }
    ],
    "controlPoints": [
      "Flag",
      "Parameter"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00228",
    "featureId": "FEAT-00187",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212015",
    "country": "KR",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000468",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000469",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00229",
    "featureId": "FEAT-00187",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212015",
    "country": "KR",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000470",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000471",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00230",
    "featureId": "FEAT-00188",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212016",
    "country": "US",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000472",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000473",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00231",
    "featureId": "FEAT-00188",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212016",
    "country": "US",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000474",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000475",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00232",
    "featureId": "FEAT-00189",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212017",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000476",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000477",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00233",
    "featureId": "FEAT-00189",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212017",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000478",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000479",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00234",
    "featureId": "FEAT-00190",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgNo": "15F211A2",
    "upgVc": "F211A215020",
    "country": "KR",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000480",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000481",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00235",
    "featureId": "FEAT-00191",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgNo": "15F211A2",
    "upgVc": "F211A215021",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000482",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000483",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00236",
    "featureId": "FEAT-00192",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212018",
    "country": "KR",
    "vehicleModel": "NE PE",
    "trim": "Prestige",
    "functions": [
      {
        "functionId": "FUNC-000484",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000485",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00237",
    "featureId": "FEAT-00192",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212018",
    "country": "KR",
    "vehicleModel": "NE PE",
    "trim": "Prestige",
    "functions": [
      {
        "functionId": "FUNC-000486",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000487",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00238",
    "featureId": "FEAT-00193",
    "featureName": "지능형 속도 제한 보조",
    "featureDescription": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "version": "1.2.0",
    "lifecycle": "VERIFIED",
    "owner": "Regulation기획팀",
    "tags": [
      "adas",
      "speed-assist"
    ],
    "asil": "C",
    "upgNo": "27F111A4",
    "upgVc": "F111A427008",
    "country": "KR",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000488",
        "functionName": "Intelligent Speed Assistance App 기능",
        "swId": "SW-ISA-APP",
        "swVersion": "1.2.0",
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000489",
        "functionName": "Intelligent Speed Assistance Service 기능",
        "swId": "SW-ISA-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99211-MX800"
      }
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
    "baselineId": "BL-00239",
    "featureId": "FEAT-00194",
    "featureName": "지능형 속도 제한 보조",
    "featureDescription": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "version": "1.2.0",
    "lifecycle": "VERIFIED",
    "owner": "Regulation기획팀",
    "tags": [
      "adas",
      "speed-assist"
    ],
    "asil": "C",
    "upgNo": "27F111A4",
    "upgVc": "F111A427009",
    "country": "US",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000490",
        "functionName": "Intelligent Speed Assistance App 기능",
        "swId": "SW-ISA-APP",
        "swVersion": "1.2.0",
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000491",
        "functionName": "Intelligent Speed Assistance Service 기능",
        "swId": "SW-ISA-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99211-MX800"
      }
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
    "baselineId": "BL-00240",
    "featureId": "FEAT-00195",
    "featureName": "지능형 속도 제한 보조",
    "featureDescription": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "version": "1.2.0",
    "lifecycle": "VERIFIED",
    "owner": "Regulation기획팀",
    "tags": [
      "adas",
      "speed-assist"
    ],
    "asil": "C",
    "upgNo": "27F111A4",
    "upgVc": "F111A427010",
    "country": "CA",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000492",
        "functionName": "Intelligent Speed Assistance App 기능",
        "swId": "SW-ISA-APP",
        "swVersion": "1.2.0",
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000493",
        "functionName": "Intelligent Speed Assistance Service 기능",
        "swId": "SW-ISA-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99211-MX800"
      }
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
    "baselineId": "BL-00241",
    "featureId": "FEAT-00196",
    "featureName": "지능형 속도 제한 보조",
    "featureDescription": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "version": "1.2.0",
    "lifecycle": "VERIFIED",
    "owner": "Regulation기획팀",
    "tags": [
      "adas",
      "speed-assist"
    ],
    "asil": "C",
    "upgNo": "27F111A4",
    "upgVc": "F111A427011",
    "country": "JP",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000494",
        "functionName": "Intelligent Speed Assistance App 기능",
        "swId": "SW-ISA-APP",
        "swVersion": "1.2.0",
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000495",
        "functionName": "Intelligent Speed Assistance Service 기능",
        "swId": "SW-ISA-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99211-MX800"
      }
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
    "baselineId": "BL-00242",
    "featureId": "FEAT-00197",
    "featureName": "지능형 속도 제한 보조",
    "featureDescription": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "version": "1.2.0",
    "lifecycle": "VERIFIED",
    "owner": "Regulation기획팀",
    "tags": [
      "adas",
      "speed-assist"
    ],
    "asil": "C",
    "upgNo": "27F111A4",
    "upgVc": "F111A427012",
    "country": "AU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000496",
        "functionName": "Intelligent Speed Assistance App 기능",
        "swId": "SW-ISA-APP",
        "swVersion": "1.2.0",
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000497",
        "functionName": "Intelligent Speed Assistance Service 기능",
        "swId": "SW-ISA-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99211-MX800"
      }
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
    "baselineId": "BL-00243",
    "featureId": "FEAT-00198",
    "featureName": "지능형 속도 제한 보조",
    "featureDescription": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "version": "1.2.0",
    "lifecycle": "VERIFIED",
    "owner": "Regulation기획팀",
    "tags": [
      "adas",
      "speed-assist"
    ],
    "asil": "C",
    "upgNo": "27F111A4",
    "upgVc": "F111A427013",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000498",
        "functionName": "Intelligent Speed Assistance App 기능",
        "swId": "SW-ISA-APP",
        "swVersion": "1.2.0",
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000499",
        "functionName": "Intelligent Speed Assistance Service 기능",
        "swId": "SW-ISA-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99211-MX800"
      }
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
    "baselineId": "BL-00244",
    "featureId": "FEAT-00199",
    "featureName": "지능형 속도 제한 보조",
    "featureDescription": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "version": "1.2.0",
    "lifecycle": "VERIFIED",
    "owner": "Regulation기획팀",
    "tags": [
      "adas",
      "speed-assist"
    ],
    "asil": "C",
    "upgNo": "27F111A4",
    "upgVc": "F111A427014",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000500",
        "functionName": "Intelligent Speed Assistance App 기능",
        "swId": "SW-ISA-APP",
        "swVersion": "1.2.0",
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000501",
        "functionName": "Intelligent Speed Assistance Service 기능",
        "swId": "SW-ISA-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99211-MX800"
      }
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
    "baselineId": "BL-00245",
    "featureId": "FEAT-00200",
    "featureName": "지능형 속도 제한 보조",
    "featureDescription": "표지판과 지도 속도 제한을 융합해 경고·제어",
    "version": "1.2.0",
    "lifecycle": "VERIFIED",
    "owner": "Regulation기획팀",
    "tags": [
      "adas",
      "speed-assist"
    ],
    "asil": "C",
    "upgNo": "27F111A4",
    "upgVc": "F111A427015",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000502",
        "functionName": "Intelligent Speed Assistance App 기능",
        "swId": "SW-ISA-APP",
        "swVersion": "1.2.0",
        "controllerPartNo": "99211-MX800"
      },
      {
        "functionId": "FUNC-000503",
        "functionName": "Intelligent Speed Assistance Service 기능",
        "swId": "SW-ISA-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "99211-MX800"
      }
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
    "baselineId": "BL-00246",
    "featureId": "FEAT-00201",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212019",
    "country": "US",
    "vehicleModel": "CT2",
    "trim": "Limited",
    "functions": [
      {
        "functionId": "FUNC-000504",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000505",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00247",
    "featureId": "FEAT-00201",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212019",
    "country": "US",
    "vehicleModel": "CT2",
    "trim": "Limited",
    "functions": [
      {
        "functionId": "FUNC-000506",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000507",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00248",
    "featureId": "FEAT-00202",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212020",
    "country": "CA",
    "vehicleModel": "CT2",
    "trim": "Limited",
    "functions": [
      {
        "functionId": "FUNC-000508",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000509",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00249",
    "featureId": "FEAT-00202",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212020",
    "country": "CA",
    "vehicleModel": "CT2",
    "trim": "Limited",
    "functions": [
      {
        "functionId": "FUNC-000510",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000511",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00250",
    "featureId": "FEAT-00203",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212021",
    "country": "JP",
    "vehicleModel": "GN8",
    "trim": "Executive",
    "functions": [
      {
        "functionId": "FUNC-000512",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000513",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00251",
    "featureId": "FEAT-00203",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212021",
    "country": "JP",
    "vehicleModel": "GN8",
    "trim": "Executive",
    "functions": [
      {
        "functionId": "FUNC-000514",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000515",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00252",
    "featureId": "FEAT-00204",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212022",
    "country": "CA",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000516",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000517",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00253",
    "featureId": "FEAT-00204",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212022",
    "country": "CA",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000518",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000519",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00254",
    "featureId": "FEAT-00205",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212023",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000520",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000521",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00255",
    "featureId": "FEAT-00205",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212023",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000522",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000523",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00256",
    "featureId": "FEAT-00206",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212024",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000524",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000525",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00257",
    "featureId": "FEAT-00206",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212024",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000526",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000527",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00258",
    "featureId": "FEAT-00207",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212025",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000528",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000529",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00259",
    "featureId": "FEAT-00207",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212025",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000530",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000531",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00260",
    "featureId": "FEAT-00208",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212026",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000532",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000533",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00261",
    "featureId": "FEAT-00208",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212026",
    "country": "EU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000534",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000535",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00262",
    "featureId": "FEAT-00209",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212027",
    "country": "JP",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000536",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000537",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00263",
    "featureId": "FEAT-00209",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212027",
    "country": "JP",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000538",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000539",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00264",
    "featureId": "FEAT-00210",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212028",
    "country": "AU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000540",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000541",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00265",
    "featureId": "FEAT-00210",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212028",
    "country": "AU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000542",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000543",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00266",
    "featureId": "FEAT-00211",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212029",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000544",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000545",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00267",
    "featureId": "FEAT-00211",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212029",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000546",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000547",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00268",
    "featureId": "FEAT-00212",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212030",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000548",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000549",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00269",
    "featureId": "FEAT-00212",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212030",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000550",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000551",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00270",
    "featureId": "FEAT-00213",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212031",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000552",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000553",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00271",
    "featureId": "FEAT-00213",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212031",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000554",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000555",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00272",
    "featureId": "FEAT-00214",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212032",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Long Range",
    "functions": [
      {
        "functionId": "FUNC-000556",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000557",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00273",
    "featureId": "FEAT-00214",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212032",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Long Range",
    "functions": [
      {
        "functionId": "FUNC-000558",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000559",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00274",
    "featureId": "FEAT-00215",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212033",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Long Range",
    "functions": [
      {
        "functionId": "FUNC-000560",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000561",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00275",
    "featureId": "FEAT-00215",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212033",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Long Range",
    "functions": [
      {
        "functionId": "FUNC-000562",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000563",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00276",
    "featureId": "FEAT-00216",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212034",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000564",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000565",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00277",
    "featureId": "FEAT-00216",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212034",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000566",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000567",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00278",
    "featureId": "FEAT-00217",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212035",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000568",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000569",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00279",
    "featureId": "FEAT-00217",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212035",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000570",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000571",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00280",
    "featureId": "FEAT-00218",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212036",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000572",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000573",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00281",
    "featureId": "FEAT-00218",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212036",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000574",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000575",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00282",
    "featureId": "FEAT-00219",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212037",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000576",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000577",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00283",
    "featureId": "FEAT-00219",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212037",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000578",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000579",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00284",
    "featureId": "FEAT-00220",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212038",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000580",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000581",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00285",
    "featureId": "FEAT-00220",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212038",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000582",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000583",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00286",
    "featureId": "FEAT-00221",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212039",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000584",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000585",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00287",
    "featureId": "FEAT-00221",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212039",
    "country": "ME",
    "vehicleModel": "EV5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000586",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000587",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00288",
    "featureId": "FEAT-00222",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212040",
    "country": "US",
    "vehicleModel": "CT2",
    "trim": "Executive",
    "functions": [
      {
        "functionId": "FUNC-000588",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000589",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00289",
    "featureId": "FEAT-00222",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212040",
    "country": "US",
    "vehicleModel": "CT2",
    "trim": "Executive",
    "functions": [
      {
        "functionId": "FUNC-000590",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000591",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00290",
    "featureId": "FEAT-00223",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212041",
    "country": "US",
    "vehicleModel": "GN8",
    "trim": "Limited",
    "functions": [
      {
        "functionId": "FUNC-000592",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000593",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00291",
    "featureId": "FEAT-00223",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212041",
    "country": "US",
    "vehicleModel": "GN8",
    "trim": "Limited",
    "functions": [
      {
        "functionId": "FUNC-000594",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000595",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00292",
    "featureId": "FEAT-00224",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212042",
    "country": "US",
    "vehicleModel": "GN8",
    "trim": "Executive",
    "functions": [
      {
        "functionId": "FUNC-000596",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000597",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00293",
    "featureId": "FEAT-00224",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212042",
    "country": "US",
    "vehicleModel": "GN8",
    "trim": "Executive",
    "functions": [
      {
        "functionId": "FUNC-000598",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000599",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00294",
    "featureId": "FEAT-00225",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212043",
    "country": "CA",
    "vehicleModel": "CT2",
    "trim": "Executive",
    "functions": [
      {
        "functionId": "FUNC-000600",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000601",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00295",
    "featureId": "FEAT-00225",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212043",
    "country": "CA",
    "vehicleModel": "CT2",
    "trim": "Executive",
    "functions": [
      {
        "functionId": "FUNC-000602",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000603",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00296",
    "featureId": "FEAT-00226",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212044",
    "country": "CA",
    "vehicleModel": "GN8",
    "trim": "Limited",
    "functions": [
      {
        "functionId": "FUNC-000604",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000605",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00297",
    "featureId": "FEAT-00226",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212044",
    "country": "CA",
    "vehicleModel": "GN8",
    "trim": "Limited",
    "functions": [
      {
        "functionId": "FUNC-000606",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000607",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00298",
    "featureId": "FEAT-00227",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212045",
    "country": "CA",
    "vehicleModel": "GN8",
    "trim": "Executive",
    "functions": [
      {
        "functionId": "FUNC-000608",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000609",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00299",
    "featureId": "FEAT-00227",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212045",
    "country": "CA",
    "vehicleModel": "GN8",
    "trim": "Executive",
    "functions": [
      {
        "functionId": "FUNC-000610",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000611",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00300",
    "featureId": "FEAT-00228",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212046",
    "country": "JP",
    "vehicleModel": "CT2",
    "trim": "Limited",
    "functions": [
      {
        "functionId": "FUNC-000612",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000613",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00301",
    "featureId": "FEAT-00228",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212046",
    "country": "JP",
    "vehicleModel": "CT2",
    "trim": "Limited",
    "functions": [
      {
        "functionId": "FUNC-000614",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000615",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00302",
    "featureId": "FEAT-00229",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212047",
    "country": "JP",
    "vehicleModel": "CT2",
    "trim": "Executive",
    "functions": [
      {
        "functionId": "FUNC-000616",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000617",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00303",
    "featureId": "FEAT-00229",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212047",
    "country": "JP",
    "vehicleModel": "CT2",
    "trim": "Executive",
    "functions": [
      {
        "functionId": "FUNC-000618",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000619",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00304",
    "featureId": "FEAT-00230",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212048",
    "country": "JP",
    "vehicleModel": "GN8",
    "trim": "Limited",
    "functions": [
      {
        "functionId": "FUNC-000620",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000621",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00305",
    "featureId": "FEAT-00230",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212048",
    "country": "JP",
    "vehicleModel": "GN8",
    "trim": "Limited",
    "functions": [
      {
        "functionId": "FUNC-000622",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000623",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00306",
    "featureId": "FEAT-00231",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212049",
    "country": "US",
    "vehicleModel": "CE1",
    "trim": "Limited",
    "functions": [
      {
        "functionId": "FUNC-000624",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000625",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00307",
    "featureId": "FEAT-00231",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212049",
    "country": "US",
    "vehicleModel": "CE1",
    "trim": "Limited",
    "functions": [
      {
        "functionId": "FUNC-000626",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000627",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00308",
    "featureId": "FEAT-00232",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212050",
    "country": "CA",
    "vehicleModel": "CE1",
    "trim": "Limited",
    "functions": [
      {
        "functionId": "FUNC-000628",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000629",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00309",
    "featureId": "FEAT-00232",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212050",
    "country": "CA",
    "vehicleModel": "CE1",
    "trim": "Limited",
    "functions": [
      {
        "functionId": "FUNC-000630",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000631",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00310",
    "featureId": "FEAT-00233",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212051",
    "country": "KR",
    "vehicleModel": "EV9",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000632",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000633",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00311",
    "featureId": "FEAT-00233",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212051",
    "country": "KR",
    "vehicleModel": "EV9",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000634",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000635",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00312",
    "featureId": "FEAT-00234",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212052",
    "country": "EU",
    "vehicleModel": "EV9",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000636",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000637",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00313",
    "featureId": "FEAT-00234",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212052",
    "country": "EU",
    "vehicleModel": "EV9",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000638",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000639",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00314",
    "featureId": "FEAT-00235",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212053",
    "country": "KR",
    "vehicleModel": "EV6",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000640",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000641",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00315",
    "featureId": "FEAT-00235",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212053",
    "country": "KR",
    "vehicleModel": "EV6",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000642",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000643",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00316",
    "featureId": "FEAT-00236",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212054",
    "country": "US",
    "vehicleModel": "EV6",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000644",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000645",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00317",
    "featureId": "FEAT-00236",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212054",
    "country": "US",
    "vehicleModel": "EV6",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000646",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000647",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00318",
    "featureId": "FEAT-00237",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212055",
    "country": "US",
    "vehicleModel": "EV9",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000648",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000649",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00319",
    "featureId": "FEAT-00237",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212055",
    "country": "US",
    "vehicleModel": "EV9",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000650",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000651",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00320",
    "featureId": "FEAT-00238",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212056",
    "country": "EU",
    "vehicleModel": "EV6",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000652",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000653",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00321",
    "featureId": "FEAT-00238",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212056",
    "country": "EU",
    "vehicleModel": "EV6",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000654",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000655",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00322",
    "featureId": "FEAT-00239",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgNo": "15F211A2",
    "upgVc": "F211A215022",
    "country": "KR",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000656",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000657",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00323",
    "featureId": "FEAT-00240",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgNo": "15F211A2",
    "upgVc": "F211A215023",
    "country": "US",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000658",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000659",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00324",
    "featureId": "FEAT-00241",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgNo": "15F211A2",
    "upgVc": "F211A215024",
    "country": "CA",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000660",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000661",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00325",
    "featureId": "FEAT-00242",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgNo": "15F211A2",
    "upgVc": "F211A215025",
    "country": "JP",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000662",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000663",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00326",
    "featureId": "FEAT-00243",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgNo": "15F211A2",
    "upgVc": "F211A215026",
    "country": "AU",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000664",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000665",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00327",
    "featureId": "FEAT-00244",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgNo": "15F211A2",
    "upgVc": "F211A215027",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000666",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000667",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00328",
    "featureId": "FEAT-00245",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgNo": "15F211A2",
    "upgVc": "F211A215028",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000668",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000669",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00329",
    "featureId": "FEAT-00246",
    "featureName": "증강현실 HUD 내비게이션",
    "featureDescription": "전방 영상과 지도 정보를 정합해 HUD에 안내 표시",
    "version": "1.0.0",
    "lifecycle": "DEVELOPING",
    "owner": "UX기획팀",
    "tags": [
      "ivi",
      "navigation",
      "ar"
    ],
    "asil": "QM",
    "upgNo": "15F211A2",
    "upgVc": "F211A215029",
    "country": "ME",
    "vehicleModel": "MX5",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000670",
        "functionName": "AR HUD Navigation App 기능",
        "swId": "SW-ARHUD-APP",
        "swVersion": "1.0.0",
        "controllerPartNo": "96560-MX700"
      },
      {
        "functionId": "FUNC-000671",
        "functionName": "AR HUD Navigation Service 기능",
        "swId": "SW-ARHUD-SVC",
        "swVersion": "1.1.0",
        "controllerPartNo": "96560-MX700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00330",
    "featureId": "FEAT-00247",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212057",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "SX(O)",
    "functions": [
      {
        "functionId": "FUNC-000672",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000673",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00331",
    "featureId": "FEAT-00247",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212057",
    "country": "ME",
    "vehicleModel": "SU2i",
    "trim": "SX(O)",
    "functions": [
      {
        "functionId": "FUNC-000674",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000675",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00332",
    "featureId": "FEAT-00248",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212058",
    "country": "CA",
    "vehicleModel": "EV5",
    "trim": "AWD",
    "functions": [
      {
        "functionId": "FUNC-000676",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000677",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00333",
    "featureId": "FEAT-00248",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212058",
    "country": "CA",
    "vehicleModel": "EV5",
    "trim": "AWD",
    "functions": [
      {
        "functionId": "FUNC-000678",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000679",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00334",
    "featureId": "FEAT-00249",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.4.2",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212059",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000680",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000681",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  },
  {
    "baselineId": "BL-00335",
    "featureId": "FEAT-00249",
    "featureName": "스마트 크루즈 컨트롤",
    "featureDescription": "선행 차량과의 설정 거리 및 속도 유지",
    "version": "5.5.0",
    "lifecycle": "RELEASED",
    "owner": "ADAS기획팀",
    "tags": [
      "adas",
      "cruise-control"
    ],
    "asil": "C",
    "upgNo": "12F111A2",
    "upgVc": "F111A212059",
    "country": "AU",
    "vehicleModel": "NX4 PE",
    "trim": "Premium",
    "functions": [
      {
        "functionId": "FUNC-000682",
        "functionName": "Cruise Control App 기능",
        "swId": "SW-SCC-APP",
        "swVersion": "5.4.4",
        "controllerPartNo": "99211-GN700"
      },
      {
        "functionId": "FUNC-000683",
        "functionName": "Radar Object Service 기능",
        "swId": "SW-RADAR-SVC",
        "swVersion": "4.2.0",
        "controllerPartNo": "99211-GN700"
      }
    ],
    "controlPoints": [
      "Flag",
      "Signal"
    ],
    "relations": []
  }
] as BomItem[]
