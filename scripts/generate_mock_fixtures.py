"""Feature_Catalog_BOM_DATASET xlsx에서 Mock fixture(src/mocks)를 만든다.

사용: python scripts/generate_mock_fixtures.py "<데이터셋.xlsx 경로>"

- BOM_Item        -> src/mocks/bomFixtures.ts
- Feature_Catalog -> src/mocks/catalogFixtures.ts (구성 Feature는 구성 Baseline ID로 BOM_Item에서 조회)
- Feature Registry의 모든 Feature Version -> src/mocks/registryDataset.ts
- SW_Master의 `목적`은 Function의 SW ID + SW Version + 제어기 P/No.로 조회

Demo 시연에서 운영자가 직접 등록하는 Feature와 상품은 예시 데이터에서 뺀다.
"""
import json
import sys
from collections import defaultdict
from pathlib import Path

import openpyxl

# 시연 중 직접 등록하므로 예시에서 제외한다. (전방 안전거리 3단계 Feature, Beginner Care Pass 1회 체험 상품)
EXCLUDED_FEATURE_IDS = {'FEAT-00022'}
EXCLUDED_CATALOG_IDS = {'CAT-00019'}

ROOT = Path(__file__).resolve().parent.parent
MOCKS = ROOT / 'src' / 'mocks'


def table(ws, header_row):
    header = list(next(ws.iter_rows(min_row=header_row, max_row=header_row, values_only=True)))
    rows = []
    for row in ws.iter_rows(min_row=header_row + 1, values_only=True):
        if row[0] is None:
            continue
        rows.append({(key or '').replace('\n', ' ').strip(): value for key, value in zip(header, row)})
    return rows


def lines(value):
    if value is None:
        return []
    # `미입력`은 해당 단계에서 아직 입력하지 않았다는 뜻이라 값이 없는 것으로 본다.
    return [part.strip() for part in str(value).split('\n') if part.strip() and part.strip() != '미입력']


def date_text(value):
    return value.strftime('%Y-%m-%d') if hasattr(value, 'strftime') else str(value)


def main(path):
    wb = openpyxl.load_workbook(path, data_only=True)
    registry = table(wb['Feature Registry'], 4)
    bom = table(wb['BOM_Item'], 4)
    catalog_rows = table(wb['Feature_Catalog'], 4)
    topology = table(wb['Topology_의존관계'], 4)
    sw_master = table(wb['(참고용)SW_Master'], 4)

    purposes = {(row['SW ID'], str(row['SW Version']), row['제어기 P/No.']): row['목적'] for row in sw_master}

    relations = defaultdict(list)
    for row in topology:
        relations[(row['원천 Feature ID'], str(row['원천 Version']))].append(
            {'type': row['관계 유형'], 'targetFeatureId': row['대상 Feature ID']}
        )

    def functions_of(row):
        names = lines(row['Function'])
        sw_ids, sw_versions, part_nos = lines(row['SW ID']), lines(row['SW 버전']), lines(row['제어기 P/No'])
        result = []
        if not (len(names) == len(sw_ids) == len(sw_versions) == len(part_nos)):
            return result  # 미입력 단계(PROPOSED 등)
        for name, sw_id, sw_version, part_no in zip(names, sw_ids, sw_versions, part_nos):
            function_id, function_name = [part.strip() for part in name.split('|', 1)]
            result.append({
                'functionId': function_id,
                'functionName': function_name,
                'swId': sw_id,
                'swVersion': sw_version,
                'controllerPartNo': part_no,
                'purpose': purposes.get((sw_id, sw_version, part_no), ''),
            })
        return result

    # ---- BOM_Item ----
    bom_items = []
    for row in bom:
        if row['Feature ID'] in EXCLUDED_FEATURE_IDS:
            continue
        version = str(row['버전'])
        bom_items.append({
            'baselineId': row['Baseline ID'],
            'featureId': row['Feature ID'],
            'featureName': row['Feature 명칭'],
            'featureDescription': row['Feature 설명'],
            'requirementId': row['Requirement ID'],
            'version': version,
            'lifecycle': row['Lifecycle 상태'],
            'owner': row['Owner'],
            'tags': [tag.strip() for tag in str(row['Feature Tag']).split(',')],
            'asil': row['ASIL'],
            'upgVc': row['UPG-VC'],
            'country': row['국가'],
            'vehicleModel': row['차종'],
            'trim': row['트림'],
            'functions': functions_of(row),
            'controlPoints': lines(row['Control Point']),
            'relations': relations[(row['Feature ID'], version)],
        })
    bom_by_baseline = {item['baselineId']: item for item in bom_items}

    def feature_of(item):
        return {
            'id': item['featureId'],
            'name': item['featureName'],
            'description': item['featureDescription'],
            'country': item['country'],
            'vehicleModel': item['vehicleModel'],
            'trim': item['trim'],
            'version': item['version'],
            'lifecycle': item['lifecycle'],
            'owner': item['owner'],
            'tags': item['tags'],
            'controlPoints': item['controlPoints'],
            'relations': item['relations'],
        }

    # Catalog 구성에 쓰는 Feature 선택 목록: Feature ID별 최신 Version
    def version_key(item):
        return tuple(int(part) for part in item['version'].split('.'))

    latest = {}
    for item in bom_items:
        current = latest.get(item['featureId'])
        if current is None or version_key(item) > version_key(current):
            latest[item['featureId']] = item
    available = [feature_of(item) for item in sorted(latest.values(), key=lambda value: value['featureId'])]

    # ---- Feature_Catalog ----
    catalogs = []
    for row in catalog_rows:
        if row['Catalog ID'] in EXCLUDED_CATALOG_IDS:
            continue
        features = [feature_of(bom_by_baseline[bl]) for bl in lines(row['구성 Baseline ID']) if bl in bom_by_baseline]
        catalogs.append({
            'id': row['Catalog ID'],
            'name': row['상품명'],
            'description': row['상품 설명'],
            'country': row['국가'],
            'vehicleModel': row['차종'],
            'trim': row['트림'],
            'version': str(row['Catalog 버전']),
            'tags': [tag.strip() for tag in str(row['상품 Tag']).split(',')],
            'salesType': row['판매 유형'],
            'owner': row['Owner'],
            'lifecycle': row['Lifecycle 상태'],
            'catalogType': row['Catalog Type'],
            'validFrom': date_text(row['유효 시작일']),
            'validTo': date_text(row['유효 종료일']),
            'features': features,
        })

    # ---- Registry (모든 Feature Version) ----
    # 시연 중 직접 등록하는 Feature는 제외한다. Lifecycle과 BOM Baseline ID는 데이터셋 값 그대로이다.
    registry_rows = []
    for row in registry:
        if row['Feature ID'] in EXCLUDED_FEATURE_IDS:
            continue
        version = str(row['Feature 버전'])
        registry_rows.append({
            'featureId': row['Feature ID'],
            'name': row['Feature 명칭'],
            'description': row['Feature 설명'],
            'requirementId': row['Requirement ID'],
            'country': row['국가'],
            'vehicleModel': row['차종'],
            'trim': row['트림'],
            'version': version,
            'baselineId': str(row['BOM Baseline ID']),
            'lifecycle': row['Lifecycle 상태'],
            'owner': row['Owner'],
            'tags': [tag.strip() for tag in str(row['Feature Tag']).split(',')],
            'asil': row['ASIL'],
            'upgVc': row['UPG-VC'],
            'functions': functions_of(row),
            'controlPoints': lines(row['Control Point']),
            'relations': relations[(row['Feature ID'], version)],
        })
    dataset_feature_ids = sorted({row['Feature ID'] for row in registry})

    def dump(value):
        return json.dumps(value, ensure_ascii=False, indent=2)

    source = Path(path).name
    (MOCKS / 'bomFixtures.ts').write_text(
        "import type { BomItem } from '../domain/bom'\n\n"
        f"// Source: {source} / BOM_Item (scripts/generate_mock_fixtures.py로 생성)\n"
        "// Demo에서 직접 등록하는 Feature(전방 안전거리 3단계)는 예시에서 제외했다.\n"
        f"export const bomItems: BomItem[] = {dump(bom_items)}\n",
        encoding='utf-8',
    )
    (MOCKS / 'catalogFixtures.ts').write_text(
        "import { NEW_CATALOG_LIFECYCLE, NEW_CATALOG_VERSION, type Catalog, type Feature } from '../domain/catalog'\n\n"
        f"// Source: {source} / Feature_Catalog, BOM_Item (scripts/generate_mock_fixtures.py로 생성)\n"
        "// 구성 Feature는 구성 Baseline ID로 BOM_Item에서 조회했다.\n"
        "// Demo에서 직접 등록하는 상품(Beginner Care Pass 1회 체험)과 Feature(전방 안전거리 3단계)는 예시에서 제외했다.\n"
        f"export const availableFeatures: Feature[] = {dump(available)}\n\n"
        f"export const initialCatalogs: Catalog[] = {dump(catalogs)}\n\n"
        "export const createEmptyCatalog = (): Catalog => ({\n"
        "  id: '-',\n  name: '',\n  description: '',\n  country: '',\n  vehicleModel: '',\n  trim: '',\n"
        "  version: NEW_CATALOG_VERSION,\n  tags: [],\n  salesType: '',\n  owner: '',\n"
        "  lifecycle: NEW_CATALOG_LIFECYCLE,\n  catalogType: '',\n  validFrom: '',\n  validTo: '',\n  features: [],\n})\n",
        encoding='utf-8',
    )
    (MOCKS / 'registryDataset.ts').write_text(
        f"// Source: {source} / Feature Registry의 모든 Feature Version (scripts/generate_mock_fixtures.py로 생성)\n"
        "export type RegistryDatasetRow = {\n  featureId: string\n  name: string\n  description: string\n  requirementId: string\n"
        "  country: string\n  vehicleModel: string\n  trim: string\n  version: string\n  owner: string\n  tags: string[]\n"
        "  asil: string\n  upgVc: string\n  baselineId: string\n  lifecycle: string\n  functions: { functionId: string; functionName: string; swId: string; swVersion: string; controllerPartNo: string; purpose: string }[]\n  controlPoints: string[]\n  relations: { type: 'REQUIRES' | 'EXCLUDES'; targetFeatureId: string }[]\n}\n\n"
        f"export const registryDatasetRows: RegistryDatasetRow[] = {dump(registry_rows)}\n\n"
        "// 데이터셋의 모든 Feature ID. 시연 중 새 Feature의 ID를 다음 번호로 부여할 때 쓴다.\n"
        f"export const datasetFeatureIds: string[] = {dump(dataset_feature_ids)}\n",
        encoding='utf-8',
    )
    print(f'BOM {len(bom_items)}건, Catalog {len(catalogs)}건, 선택 가능 Feature {len(available)}건, Registry {len(registry_rows)}건')


if __name__ == '__main__':
    main(sys.argv[1])
