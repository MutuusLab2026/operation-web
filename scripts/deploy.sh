#!/bin/bash
# GPU 서버에서 실행하는 배포 스크립트. 압축 해제 → 의존성 설치 → 빌드 → 기존 서버 종료 → 백그라운드 실행을 한 번에 한다.
# 사용: ~/mutuus-code/ 에 operation-web.tar.gz 와 이 파일(deploy.sh)을 올려 두고 `bash deploy.sh`
# 이 파일은 압축 파일 밖(~/mutuus-code/)에 두어야 한다. (압축을 풀 때 덮어써지지 않게)
set -e

BASE="$HOME/mutuus-code"
APP="$BASE/operation-web"
PORT=3001
PID_FILE="$APP/preview.pid"
# 세션이 바뀌어 프록시 주소가 변경되면 다음처럼 덮어쓸 수 있다.
# VITE_ALLOWED_HOST=app-xxxx.proxy1.ainexus.ktcloud.com bash deploy.sh
VITE_ALLOWED_HOST="${VITE_ALLOWED_HOST:-app-ae667f68.proxy1.ainexus.ktcloud.com}"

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
if [ -f "$PID_FILE" ]; then
  OLD_PID="$(cat "$PID_FILE")"
  kill "$OLD_PID" 2>/dev/null || true
  rm -f "$PID_FILE"
fi
# PID 파일이 없거나 자식 Vite 프로세스만 남은 경우에도 3001의 Vite만 종료한다.
# dev/preview 어느 방식으로 실행됐든 포트가 같은 프로세스만 대상으로 한다.
pkill -f "node .*vite.*--port ${PORT}" 2>/dev/null || true
sleep 1

echo "[5/5] 백그라운드 실행 (포트 ${PORT}, 허용 호스트: ${VITE_ALLOWED_HOST}, 로그: $APP/preview.log)"
nohup env \
  __VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS="$VITE_ALLOWED_HOST" \
  npm run preview -- --host 0.0.0.0 --port ${PORT} --strictPort > preview.log 2>&1 &
SERVER_PID=$!
echo "$SERVER_PID" > "$PID_FILE"
sleep 3

if ! kill -0 "$SERVER_PID" 2>/dev/null; then
  echo "오류: 새 preview 서버가 시작되지 않았습니다."
  tail -n 20 preview.log
  exit 1
fi

if ! curl -fsS -o /dev/null "http://127.0.0.1:${PORT}/"; then
  echo "오류: 포트 ${PORT}의 HTTP 상태 확인에 실패했습니다."
  tail -n 20 preview.log
  exit 1
fi

tail -n 8 preview.log
echo "완료. 브라우저에서 강력 새로고침(Ctrl+Shift+R) 하세요."
