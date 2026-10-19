#!/bin/bash
# GPU 서버에서 실행하는 배포 스크립트. 압축 해제 → 의존성 설치 → 빌드 → 기존 서버 종료 → 백그라운드 실행을 한 번에 한다.
# 사용: ~/mutuus-code/ 에 operation-web.tar.gz 와 이 파일(deploy.sh)을 올려 두고 `bash deploy.sh`
# 이 파일은 압축 파일 밖(~/mutuus-code/)에 두어야 한다. (압축을 풀 때 덮어써지지 않게)
set -e

BASE="$HOME/mutuus-code"
APP="$BASE/operation-web"
PORT=18080

cd "$BASE"
if [ ! -f operation-web.tar.gz ]; then
  echo "operation-web.tar.gz 가 $BASE 에 없습니다. 먼저 업로드하세요."
  exit 1
fi

echo "[1/5] 압축 해제 (이전 src를 지운 뒤 덮어씁니다. node_modules는 그대로 둡니다)"
rm -rf "$APP/src"
tar -xzf operation-web.tar.gz

cd "$APP"
echo "[2/5] 의존성 설치"
npm install --no-audit --no-fund

echo "[3/5] 빌드"
npm run build

echo "[4/5] 기존 서버 종료"
fuser -k ${PORT}/tcp 2>/dev/null || pkill -f "vite preview" 2>/dev/null || true
sleep 1

echo "[5/5] 백그라운드 실행 (포트 ${PORT}, 로그: $APP/preview.log)"
nohup npm run preview -- --host 0.0.0.0 --port ${PORT} --strictPort > preview.log 2>&1 &
sleep 3
tail -n 8 preview.log
echo "완료. 브라우저에서 강력 새로고침(Ctrl+Shift+R) 하세요."
