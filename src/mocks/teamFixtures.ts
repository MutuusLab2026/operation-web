// Source: Feature_Catalog_BOM_DATASET_v0.82.xlsx
// 임시 팀 마스터: 별도 팀 원천이 없어 `Feature 속성`·`BOM_Item`·`Feature_Catalog` 시트의 Owner 값을 중복 없이 모았습니다.
// 공백만 다른 표기(예: `ADAS 상품기획팀`)는 가장 많이 쓰인 표기 하나로 합쳤습니다.
// SW_Master·ECU_Master의 Owner는 SW/제어기 개발 조직이라 Catalog·Feature Owner 후보에서 제외했습니다.
// 실제 조직 마스터가 확정되면 이 파일만 교체합니다.
export const teamNames: string[] = [
  "ADAS기획팀",
  "ADAS상품기획팀",
  "ADAS안전기획팀",
  "Cabin안전기획팀",
  "Climate기획팀",
  "Connected Safety팀",
  "Digital Experience팀",
  "Digital Key기획팀",
  "Driving성능팀",
  "EV Energy기획팀",
  "EV기획팀",
  "EV상품팀",
  "IVI상품기획팀",
  "Infotainment상품팀",
  "Legacy Service팀",
  "Legacy상품관리팀",
  "Parking기획팀",
  "Regulation기획팀",
  "UX기획팀",
  "Vehicle Dynamics팀",
  "선행상품기획팀",
  "주차상품기획팀",
  "차량제어상품기획팀",
  "커넥티드상품팀",
]
