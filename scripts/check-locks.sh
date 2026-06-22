#!/bin/bash
# ============================================================
# check-locks.sh — ロック対象セクションの変更検知スクリプト
#
# 用途:
#   src/app/page.tsx 内の LOCK:XXX:START 〜 LOCK:XXX:END で囲まれた
#   ロック区間の SHA-256 ハッシュを計算し、scripts/locks.sha256 と照合する。
#   不一致なら exit 1 を返し、CIや手動チェックでブロックできる。
#
# 使い方:
#   bash scripts/check-locks.sh           # 検証
#   bash scripts/check-locks.sh --update  # 現在のハッシュを記録（承認時のみ）
# ============================================================
set -e
cd "$(dirname "$0")/.."

FILE="src/app/page.tsx"
HEADER="src/components/Header.tsx"
SUMS="scripts/locks.sha256"
UPDATE_MODE="${1:-}"

# ロック区間を抽出する関数
extract() {
  local start="$1"
  local end="$2"
  awk "/$start/,/$end/" "$FILE"
}

# 各区間のハッシュ計算
HASH_HERO=$(extract "LOCK:HERO:START" "LOCK:HERO:END" | shasum -a 256 | awk '{print $1}')
HASH_PROBLEM=$(extract "LOCK:PROBLEM:START" "LOCK:PROBLEM:END" | shasum -a 256 | awk '{print $1}')
HASH_PROMISE=$(extract "LOCK:PROMISE:START" "LOCK:PROMISE:END" | shasum -a 256 | awk '{print $1}')
HASH_HEADER=$(shasum -a 256 "$HEADER" | awk '{print $1}')

# Promise セクションが使う helper functions のハッシュ
HASH_HELPERS=$(awk '/^function (PromiseNode|PromiseArrow|PromiseFooterItem|PromiseIcon|LaurelLeaf)/,/^}/' "$FILE" | shasum -a 256 | awk '{print $1}')

if [[ "$UPDATE_MODE" == "--update" ]]; then
  cat > "$SUMS" <<EOF
# 自動生成: scripts/check-locks.sh --update により更新
HERO=$HASH_HERO
PROBLEM=$HASH_PROBLEM
PROMISE=$HASH_PROMISE
HEADER=$HASH_HEADER
HELPERS=$HASH_HELPERS
EOF
  echo "✓ ロックハッシュを更新しました: $SUMS"
  exit 0
fi

# 検証モード
if [[ ! -f "$SUMS" ]]; then
  echo "⚠ $SUMS が存在しません。初回は --update で生成してください"
  exit 2
fi

# 期待値読み込みヘルパー（macOS bash 3.x は連想配列非対応のため grep ベース）
get_expected() {
  local key="$1"
  grep "^${key}=" "$SUMS" | head -1 | cut -d= -f2-
}

# 比較
fail=0
check() {
  local name="$1" current="$2"
  local expected
  expected=$(get_expected "$name")
  if [[ "$expected" == "$current" ]]; then
    echo "  ✓ $name OK"
  else
    echo "  ✗ $name CHANGED!"
    echo "    expected: $expected"
    echo "    current:  $current"
    fail=1
  fi
}

echo "🔒 ロック対象セクションの検証..."
check HERO "$HASH_HERO"
check PROBLEM "$HASH_PROBLEM"
check PROMISE "$HASH_PROMISE"
check HEADER "$HASH_HEADER"
check HELPERS "$HASH_HELPERS"

if [[ $fail -eq 1 ]]; then
  echo ""
  echo "❌ ロック対象に変更が検出されました。"
  echo "   ユーザーから明示的な許可があった場合のみ:"
  echo "     bash scripts/check-locks.sh --update"
  echo "   で新しいハッシュを承認してください。"
  exit 1
fi

echo "✓ すべてのロック対象は意図通りです"
