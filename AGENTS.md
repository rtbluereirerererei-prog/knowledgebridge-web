<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

<!-- BEGIN:locked-sections -->
# 🔒 LOCKED SECTIONS — DO NOT MODIFY

ユーザー指定により、以下は **承認なしに編集禁止** です。
別セクションの修正依頼を受けた場合でも、ロック対象には触らない。

## src/components/Header.tsx
- 全体（ロゴ・ナビゲーション・「プラン残り 7枠」ピル・「無料相談を申し込む」CTA）

## src/app/page.tsx
- **§01 HERO** セクション全体（`<section id="top">` 〜 対応する `</section>` まで）
- **§02 PROBLEM** セクション全体（`<section id="problem">` 〜 対応する `</section>` まで）
- **§03 PROMISE** セクション全体（`<section id="promise">` 〜 対応する `</section>` まで）
- Promise セクションが使用するヘルパー関数：
  - `PromiseNode` / `PromiseArrow` / `PromiseFooterItem` / `PromiseIcon` / `LaurelLeaf`
- Hero / Problem / Promise の `const` データ（`problemCards` など）

## 関連スタイル
- `src/app/globals.css` の `--color-brand-*` トークン
- `src/app/layout.tsx` の Header 配置

## 例外（ロック対象を編集してよい唯一の条件）
ユーザーが **明示的に** 「Header をいじって」「Hero を直して」「Problem を変えて」
「Promise を変更して」などと、対象セクション名を **明確に指定して** 修正を依頼した場合のみ。

## 変更確認の手順
別セクションの修正後は `bash scripts/check-locks.sh` を実行し、
ロック対象に意図しない変更が入っていないかを SHA-256 ハッシュで検証する。
<!-- END:locked-sections -->
