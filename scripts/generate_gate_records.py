"""Topology_Gate Record 시트에서 src/mocks/gateRecordDataset.ts를 만든다.

사용: python scripts/generate_gate_records.py "<데이터셋.xlsx 경로>"

openpyxl 없이 표준 라이브러리로 xlsx를 읽는다. Gate Record의 원본 값을 그대로
fixture로 만들고, 데이터 정합성 검사를 통과하지 못하면 파일을 쓰지 않는다.
"""
import json
import re
import sys
import zipfile
import xml.etree.ElementTree as ET
from collections import Counter, defaultdict
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'src' / 'mocks' / 'gateRecordDataset.ts'
NS = '{http://schemas.openxmlformats.org/spreadsheetml/2006/main}'
REL_NS = '{http://schemas.openxmlformats.org/officeDocument/2006/relationships}'

GATE_NAMES = {
    'G1': 'Feature Gate',
    'G2': 'Requirement Gate',
    'G3': 'Variant Gate',
    'G4': 'Control Gate',
    'G5': 'Verification Gate',
    'G6': 'Supplier Gate',
    'G7': 'Safety/Security Gate',
    'G8': 'OTA Gate',
    'G9': 'Operations Gate',
}
GATE_LIFECYCLE = {
    'G1': 'PROPOSED', 'G2': 'PROPOSED', 'G3': 'PROPOSED',
    'G4': 'DEVELOPING', 'G5': 'DEVELOPING', 'G6': 'DEVELOPING', 'G7': 'DEVELOPING',
    'G8': 'VERIFIED', 'G9': 'VERIFIED',
}
EVIDENCE_SUFFIX = {
    'G1': 'FEATURE-DEFINE', 'G2': 'REQ-TRACE', 'G3': 'VARIANT-CHECK',
    'G4': 'CONTROL-MAP', 'G5': 'TEST-RESULT', 'G6': 'SUPPLIER-ACCEPT',
    'G7': 'SAFETY-SECURITY', 'G8': 'OTA-READINESS', 'G9': 'OPS-READINESS',
}


def col_number(ref):
    match = re.match(r'([A-Z]+)', ref)
    value = 0
    for char in match.group(1):
        value = value * 26 + ord(char) - 64
    return value


def read_shared_strings(z):
    try:
        root = ET.fromstring(z.read('xl/sharedStrings.xml'))
    except KeyError:
        return []
    return [
        ''.join(node.text or '' for node in item.iter(NS + 't'))
        for item in root.findall(NS + 'si')
    ]


def sheet_paths(z):
    workbook = ET.fromstring(z.read('xl/workbook.xml'))
    rels = ET.fromstring(z.read('xl/_rels/workbook.xml.rels'))
    rel_map = {rel.get('Id'): rel.get('Target') for rel in rels}
    result = {}
    for sheet in workbook.find(NS + 'sheets'):
        target = rel_map[sheet.get(REL_NS + 'id')].lstrip('/')
        if not target.startswith('xl/'):
            target = 'xl/' + target
        result[sheet.get('name')] = target
    return result


def read_rows(z, shared, path):
    root = ET.fromstring(z.read(path))
    for row in root.findall('.//' + NS + 'sheetData/' + NS + 'row'):
        values = {}
        for cell in row.findall(NS + 'c'):
            kind = cell.get('t')
            raw = cell.find(NS + 'v')
            if kind == 's' and raw is not None:
                value = shared[int(raw.text)]
            elif kind == 'inlineStr':
                value = ''.join(node.text or '' for node in cell.iter(NS + 't'))
            else:
                value = raw.text if raw is not None else ''
            values[col_number(cell.get('r'))] = value
        yield values


def find_table(rows, marker):
    for row in rows:
        if marker in row.values():
            return row
    raise RuntimeError(f'헤더를 찾지 못했습니다: {marker}')


def read_table(z, shared, path, marker):
    rows = list(read_rows(z, shared, path))
    header = find_table(rows, marker)
    columns = {value: index for index, value in header.items() if value}
    header_row = rows.index(header)
    result = []
    for row in rows[header_row + 1:]:
        if not row.get(1):
            continue
        result.append({key: row.get(index, '') for key, index in columns.items()})
    return result


def text(value):
    return '' if value is None else str(value).strip()


EVIDENCE_REF = re.compile(r'(Evidence_G[1-9])!([A-Z]+\d+)(?::([A-Z]+\d+))?')


def read_evidence_rows(z, shared, paths):
    """Evidence_G1~G9의 셀 값을 Gate Record의 판정 근거로 풀어 쓰기 위해 읽는다."""
    evidence = {}
    for gate_id in GATE_NAMES:
        sheet = f'Evidence_{gate_id}'
        if sheet in paths:
            evidence[sheet] = list(read_rows(z, shared, paths[sheet]))
    return evidence


def resolve_basis(raw, evidence):
    """`Evidence_G3!J11:K11` 같은 셀 참조를 실제 판정 사유 문장으로 바꾼다."""
    match = EVIDENCE_REF.search(text(raw))
    if not match:
        return text(raw)
    sheet = match.group(1)
    rows = evidence.get(sheet)
    if not rows:
        return text(raw)

    values = []
    for ref in (match.group(2), match.group(3)):
        if not ref:
            continue
        cell = re.fullmatch(r'([A-Z]+)(\d+)', ref)
        if not cell:
            continue
        row = rows[int(cell.group(2)) - 1] if int(cell.group(2)) - 1 < len(rows) else {}
        value = text(row.get(col_number(cell.group(1))))
        if value:
            values.append(value)

    if not values:
        return text(raw)
    if len(values) == 1:
        return values[0]
    status, reason = values[0], values[1]
    return reason if reason.startswith(status) else f'{status} — {reason}'


def split_values(value):
    return [item.strip() for item in text(value).splitlines() if item.strip()]


def value_ids(value):
    return [item.split('|')[0].strip() for item in split_values(value)]


def join_values(items, limit=3):
    if not items:
        return '-'
    if len(items) <= limit:
        return '·'.join(items)
    return f"{'·'.join(items[:limit])} 외 {len(items) - limit}건"


def scope_text(row):
    parts = [text(row.get('국가')), text(row.get('차종')), text(row.get('트림'))]
    return ' · '.join(part for part in parts if part) or '-'


def requirement_ids(value):
    return [item.strip() for item in text(value).replace(',', '\n').splitlines() if item.strip()]


REQUIRED_FIELDS = [
    ('Feature 명칭', '명칭'),
    ('Feature 설명', '설명'),
    ('Requirement ID', 'Requirement'),
    ('국가', '국가'),
    ('차종', '차종'),
    ('트림', '트림'),
    ('Owner', 'Owner'),
    ('ASIL', 'ASIL'),
]


def basis_items(gate_id, status, row, missing, evidence_ref, duplicate_count):
    """기준 항목별로 그 기준을 충족한 실제 증거 값을 1:1로 붙인다."""
    feature_id = text(row.get('Feature ID'))
    version = text(row.get('Feature 버전'))
    owner = text(row.get('Owner')) or '-'
    asil = text(row.get('ASIL')) or '-'
    scope = scope_text(row)
    upg_vc = text(row.get('UPG-VC')) or '-'
    requirements = requirement_ids(row.get('Requirement ID'))
    control_points = split_values(row.get('Control Point'))
    functions = value_ids(row.get('Function'))
    sw_ids = split_values(row.get('SW ID'))
    sw_versions = split_values(row.get('SW 버전'))
    sw_pairs = [f'{sw_id} {sw_versions[i]}'.strip() if i < len(sw_versions) else sw_id for i, sw_id in enumerate(sw_ids)]
    passed = status == 'PASS'

    def evidence(ref_values=None, kind='ref'):
        """PASS면 실제 증빙 값을, 검토 중이면 미충족 증빙을 붙인다."""
        if passed or not missing:
            return {'values': ref_values or [evidence_ref], 'kind': kind}
        return {'warning': missing}

    if gate_id == 'G1':
        present = [short for field, short in REQUIRED_FIELDS if text(row.get(field)) not in ('', '-', '미입력')]
        absent = [short for field, short in REQUIRED_FIELDS if short not in present]
        items = [
            {
                'criterion': 'Feature ID + Version 유일',
                'value': f'{feature_id} · {version}',
                'pass': f'중복 {duplicate_count}건',
            },
            {'criterion': 'Owner 지정', 'value': owner, 'pass': '지정 완료'},
            {
                'criterion': '필수 속성 입력 완료',
                'value': '·'.join(present) or '-',
                **({'pass': f'{len(present)}/{len(REQUIRED_FIELDS)}건'} if not absent else {'warning': '누락: ' + '·'.join(absent)}),
            },
        ]
    elif gate_id == 'G2':
        items = [{
            'criterion': '유효한 상위 요구사항 최소 1건 연결',
            'values': requirements,
            'kind': 'requirement',
            'pass': f'{len(requirements)}건 연결',
        }]
    elif gate_id == 'G3':
        items = [{
            'criterion': '대상 차량 사양이 적용 가능한 사양 범위에 포함',
            'values': [scope, f'UPG-VC {upg_vc}'],
            'kind': 'chip',
            **({'pass': '범위 포함'} if passed else {'warning': missing}),
        }]
    elif gate_id == 'G4':
        items = [{
            'criterion': '모든 Control Point에 안전 기본값과 차단·복구 수단 준비',
            'values': control_points,
            'kind': 'chip',
            **({'pass': f'{len(control_points)}종 설정 완료'} if passed else {'warning': missing}),
        }]
    elif gate_id == 'G5':
        items = [
            {'criterion': '시험 증거 최소 1건', **evidence(), **({'pass': '확인'} if passed else {})},
            {'criterion': '필수 Test Case 누락 없음', **evidence(), **({'pass': '확인'} if passed else {})},
            {'criterion': 'HW/SW 형상 일치', 'values': functions + sw_pairs, 'kind': 'chip', 'pass': '일치'},
        ]
    elif gate_id == 'G6':
        items = [
            {'criterion': 'SBOM 제출', **evidence(), **({'pass': '제출'} if passed else {})},
            {
                'criterion': 'Function ID 매핑 100%',
                'values': functions,
                'kind': 'chip',
                'pass': f'{len(functions)}/{len(functions)}건',
            },
        ]
    elif gate_id == 'G7':
        items = [
            {'criterion': '등급별 필수 검증 완료', **evidence([f'ASIL {asil}', evidence_ref], 'chip'), **({'pass': '완료'} if passed else {})},
            {'criterion': '안전·보안 검토 근거', **evidence(), **({'pass': '확인'} if passed else {})},
        ]
    elif gate_id == 'G8':
        items = [
            {'criterion': '대상 적합', 'value': scope, 'pass': '적합'},
            {'criterion': '무결성·복구 확인', **evidence(), **({'pass': '확인'} if passed else {})},
        ]
    elif gate_id == 'G9':
        items = [{'criterion': '감사 기록 완결성과 운영 대응 준비', **evidence(), **({'pass': '준비 완료'} if passed else {})}]
    else:
        items = [{'criterion': 'Gate 판정 기준 충족', 'value': f'{feature_id} {version}'}]
    return items


def flatten_basis(items):
    parts = []
    for item in items:
        value = item.get('value') or '·'.join(item.get('values') or []) or item.get('warning', '')
        extras = ' '.join(part for part in [item.get('pass'), '미충족: ' + item['warning'] if item.get('warning') else ''] if part)
        parts.append(f"{item['criterion']}: {value}{' (' + extras + ')' if extras else ''}")
    return ' / '.join(parts)


def parse_kst(value):
    return datetime.strptime(text(value).replace(' KST', ''), '%Y-%m-%d %H:%M')


def validate(gates, registry):
    errors = []
    warnings = []
    by_id = Counter(gate['Gate Record ID'] for gate in gates)
    errors.extend(('중복 Gate Record ID', key) for key, count in by_id.items() if count > 1)

    required = ['Gate Record ID', 'Feature ID', 'Feature Version', 'Gate', 'Gate 명칭', '입력 검사 결과',
                '판정 근거', 'Evidence Ref', '판정자 역할', '판정시각 (KST)', '판정 상태',
                'Gate 단계 Lifecycle', '현재 Feature Lifecycle']
    for gate in gates:
        for field in required:
            if not text(gate.get(field)):
                errors.append(('필수 값 누락', gate.get('Gate Record ID'), field))
        gate_id = text(gate['Gate'])
        if GATE_NAMES.get(gate_id) != text(gate['Gate 명칭']):
            errors.append(('Gate 명칭 불일치', gate['Gate Record ID'], gate_id, gate['Gate 명칭']))
        if GATE_LIFECYCLE.get(gate_id) != text(gate['Gate 단계 Lifecycle']):
            errors.append(('Gate 단계 Lifecycle 불일치', gate['Gate Record ID'], gate_id, gate['Gate 단계 Lifecycle']))
        if text(gate['판정 상태']) == 'PASS' and text(gate['입력 검사 결과']) != 'PASS':
            errors.append(('판정 상태/입력 검사 불일치', gate['Gate Record ID']))
        if text(gate['판정 상태']) == '검토 중' and text(gate['입력 검사 결과']) != 'CONDITIONAL':
            errors.append(('판정 상태/입력 검사 불일치', gate['Gate Record ID']))
        if not text(gate['Evidence Ref']).endswith(EVIDENCE_SUFFIX.get(gate_id, '')):
            errors.append(('Evidence Ref 접미사 불일치', gate['Gate Record ID'], gate['Evidence Ref']))
        match = re.fullmatch(r'SIM-(G[1-9])-(\d{6})', text(gate['Gate Record ID']))
        if not match or match.group(1) != gate_id:
            errors.append(('Gate Record ID 형식 불일치', gate['Gate Record ID']))

    by_version = defaultdict(list)
    for gate in gates:
        by_version[(text(gate['Feature ID']), text(gate['Feature Version']))].append(gate)
    for key, records in by_version.items():
        records.sort(key=lambda item: int(text(item['Gate'])[1:]))
        order = [text(item['Gate']) for item in records]
        expected = [f'G{number}' for number in range(1, len(records) + 1)]
        if order != expected:
            errors.append(('Gate 순서/누락', key, order))
        lifecycles = {text(item['현재 Feature Lifecycle']) for item in records}
        if len(lifecycles) != 1:
            errors.append(('Feature Lifecycle 불일치', key, sorted(lifecycles)))
        dates = [parse_kst(item['판정시각 (KST)']) for item in records]
        if dates != sorted(dates):
            errors.append(('판정시각 역순', key, order))
        if key not in registry:
            errors.append(('Registry에 없는 Feature Version', key))
        elif registry[key] != text(records[0]['현재 Feature Lifecycle']):
            errors.append(('Registry/Gate Lifecycle 불일치', key, registry[key], records[0]['현재 Feature Lifecycle']))

    for key, lifecycle in registry.items():
        if key in by_version:
            continue
        if lifecycle == 'PROPOSED':
            warnings.append(('PROPOSED·Gate 미판정(정상)', key))
        else:
            errors.append(('Gate Record 누락', key, lifecycle))
    return errors, warnings


def main(path):
    with zipfile.ZipFile(path) as z:
        shared = read_shared_strings(z)
        paths = sheet_paths(z)
        if 'Topology_Gate Record' not in paths:
            raise RuntimeError('Topology_Gate Record 시트가 없습니다.')
        gates = read_table(z, shared, paths['Topology_Gate Record'], 'Gate Record ID')
        registry_rows = read_table(z, shared, paths['Feature Registry'], 'Feature ID')
        evidence = read_evidence_rows(z, shared, paths)
        registry = {
            (text(row['Feature ID']), text(row['Feature 버전'])): text(row['Lifecycle 상태'])
            for row in registry_rows
        }
        registry_full = {
            (text(row['Feature ID']), text(row['Feature 버전'])): row
            for row in registry_rows
        }
        duplicate_counts = Counter((text(row['Feature ID']), text(row['Feature 버전'])) for row in registry_rows)
        missing_evidence = {}
        for gate_id, sheet_rows in evidence.items():
            for row in sheet_rows:
                record_id = text(row.get(2))
                if record_id:
                    missing_evidence[record_id] = text(row.get(12))

    errors, warnings = validate(gates, registry)
    resolved_items = {
        text(gate['Gate Record ID']): basis_items(
            text(gate['Gate']),
            text(gate['판정 상태']),
            registry_full.get((text(gate['Feature ID']), text(gate['Feature Version'])), {}),
            missing_evidence.get(text(gate['Gate Record ID']), ''),
            text(gate['Evidence Ref']),
            duplicate_counts.get((text(gate['Feature ID']), text(gate['Feature Version'])), 1) - 1,
        )
        for gate in gates
    }
    resolved_basis = {
        key: flatten_basis(items) for key, items in resolved_items.items()
    }
    unresolved = [text(gate['Gate Record ID']) for gate in gates if EVIDENCE_REF.search(resolve_basis(gate['판정 근거'], evidence))]
    errors.extend(('Evidence 셀 참조 미해석', key) for key in unresolved)
    print(f'Gate Record {len(gates)}건 / Feature Version {len({(text(g["Feature ID"]), text(g["Feature Version"])) for g in gates})}건')
    print('Gate별 건수:', dict(sorted(Counter(text(g['Gate']) for g in gates).items())))
    print('판정 상태:', dict(Counter(text(g['판정 상태']) for g in gates)))
    print(f'검증 오류 {len(errors)}건, 허용 경고 {len(warnings)}건')
    for error in errors:
        print('ERROR', error)
    for warning in warnings:
        print('WARN', warning)
    if errors:
        raise SystemExit('데이터 정합성 오류가 있어 fixture를 쓰지 않았습니다.')

    rows = [{
        'id': text(g['Gate Record ID']),
        'featureId': text(g['Feature ID']),
        'version': text(g['Feature Version']),
        'country': text(g['Country'] if 'Country' in g else g['국가']),
        'gateId': text(g['Gate']),
        'gateName': text(g['Gate 명칭']),
        'inputResult': text(g['입력 검사 결과']),
        'result': text(g['판정 상태']),
        'basis': resolved_basis[text(g['Gate Record ID'])],
        'basisItems': resolved_items[text(g['Gate Record ID'])],
        'evidenceRef': text(g['Evidence Ref']),
        'judgeRole': text(g['판정자 역할']),
        'judgedAt': text(g['판정시각 (KST)']),
        'gateLifecycle': text(g['Gate 단계 Lifecycle']),
        'featureLifecycle': text(g['현재 Feature Lifecycle']),
        'transitionNote': text(g['판정 결과 반영·전이 조건']),
    } for g in gates]
    rows.sort(key=lambda item: (item['featureId'], item['version'], int(item['gateId'][1:])))

    source = Path(path).name
    output = (
        f"// Source: {source} / Topology_Gate Record (scripts/generate_gate_records.py로 생성)\n"
        "export type GateBasisItem = {\n"
        "  criterion: string\n  value?: string\n  values?: string[]\n"
        "  kind?: 'text' | 'chip' | 'requirement' | 'ref'\n"
        "  pass?: string\n  warning?: string\n"
        "}\n\n"
        "export type GateRecord = {\n"
        "  id: string\n  featureId: string\n  version: string\n  country: string\n"
        "  gateId: string\n  gateName: string\n  inputResult: string\n  result: string\n"
        "  basis: string\n  basisItems?: GateBasisItem[]\n  evidenceRef: string\n  judgeRole: string\n  judgedAt: string\n"
        "  gateLifecycle: string\n  featureLifecycle: string\n  transitionNote: string\n"
        "}\n\n"
        f"export const gateRecordRows: GateRecord[] = {json.dumps(rows, ensure_ascii=False, indent=2)}\n"
    )
    OUT.write_text(output, encoding='utf-8')
    print(f'작성: {OUT}')


if __name__ == '__main__':
    if len(sys.argv) != 2:
        raise SystemExit('사용: python scripts/generate_gate_records.py "<데이터셋.xlsx 경로>"')
    main(sys.argv[1])
