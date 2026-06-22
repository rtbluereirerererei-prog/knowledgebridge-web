import type { Metadata } from "next";
import BlogList, { type Article } from "./BlogList";

export const metadata: Metadata = {
  title: "コラム",
  description:
    "EC運営の属人化解消、業務標準化、AI活用に関する実践的なコラムをお届けします。",
};

const articles: Article[] = [
  {
    slug: "rakuten-food-ec",
    title:
      "楽天で食品を売る方法｜差別化しにくい食品ECで売れない原因と売り方の勘所",
    description:
      "食品ECならではの難しさ（差別化・賞味期限/在庫・送料や温度帯・ギフト需要）を踏まえ、売れる商品ページの作り方、のし・季節イベントの活かし方、消耗品のリピート設計、広告・SEOの勘所までを実務目線で解説します。",
    date: "2026-05-18",
    category: "売上・分析改善",
    mall: "楽天",
  },
  {
    slug: "rakuten-vs-own-ec",
    title:
      "楽天と自社ECの違い・どちらに注力すべきか｜集客と顧客リストで考える選び方",
    description:
      "楽天（モール）と自社ECは「集客」と「顧客リスト」が根本的に違います。集客・手数料の考え方・顧客データ・リピート・運用負荷の観点で比較し、自社に合う選び方と「楽天で集客→自社ECでリピート」の併用も解説します。",
    date: "2026-05-17",
    category: "戦略・多モール",
    mall: "楽天",
  },
  {
    slug: "rakuten-vs-yahoo",
    title:
      "楽天とYahoo!ショッピングの違い・どちらに注力すべきか｜向き不向きで選ぶ判断軸",
    description:
      "楽天とYahoo!ショッピングは集客と経済圏の性格が違います。出店の考え方・集客・ポイント経済圏・価格競争・ブランディングの観点で比較し、自社の商材・体制に合うモールの選び方を判断軸で解説します。",
    date: "2026-05-16",
    category: "戦略・多モール",
    mall: "楽天",
  },
  {
    slug: "rakuten-agency-switch",
    title:
      "楽天運営代行を乗り換えるべきか｜見極めるサインと失敗しない移行手順",
    description:
      "今の運営代行を乗り換えるべきか迷ったときの判断基準（成果が出ない・ノウハウが残らない・連絡が遅い・値上げ）と、契約やデータ・権限の確認、失敗しない移行手順、我慢して続けるコストまでを解説します。",
    date: "2026-05-15",
    category: "代行・外注",
    mall: "楽天",
  },
  {
    slug: "rakuten-success-cases",
    title:
      "楽天の売上改善・成功事例まとめ｜集客・広告・CVR・リピートで何を変えたか",
    description:
      "楽天運営で成果につながった改善事例を、集客・SEO／広告／商品ページ・CVR／リピート・CRM／AI内製化のテーマ別にまとめました（社名非公開）。自店の次の一手を見つけるためのヒント集です。",
    date: "2026-05-14",
    category: "売上・分析改善",
    mall: "楽天",
  },
  {
    slug: "rakuten-consul-roi",
    title:
      "楽天コンサルは元が取れるのか｜費用対効果(ROI)の見方と向く・向かないケース",
    description:
      "楽天コンサル・運営代行の費用は元が取れるのか。ROIを何で・いつ回収するかの考え方、元が取れるケースと取れないケース、失敗しない依頼の仕方、AI内製化で費用が資産に変わる「卒業」の考え方を解説します。",
    date: "2026-05-13",
    category: "代行・外注",
    mall: "楽天",
  },
  {
    slug: "rakuten-line-crm",
    title:
      "楽天運営でLINEを活用してリピートを増やす方法｜友だち獲得から配信設計まで",
    description:
      "楽天店舗でLINEをリピート施策に使う考え方を解説。友だちを増やす導線、配信や1対1対応の活かし方、メルマガとの使い分けまで。楽天の規約・仕様の制約は最新ガイドラインで確認する前提で整理します。",
    date: "2026-05-12",
    category: "CRM・リピート",
    mall: "楽天",
  },
  {
    slug: "rakuten-mail-marketing",
    title:
      "楽天メルマガで売上を作る方法｜効かない理由と、開封される件名・配信設計",
    description:
      "楽天メルマガが効かない理由と、誰に・いつ・何を送るかの配信設計、開封される件名の作り方、ステップ配信化までを具体手順で解説。そのまま使える件名テンプレ付きです。",
    date: "2026-05-11",
    category: "CRM・リピート",
    mall: "楽天",
  },
  {
    slug: "rakuten-pricing-strategy",
    title:
      "楽天の値付け・価格戦略｜安易な値下げをせず転換率を上げる「実質値引き」の設計",
    description:
      "楽天での値付けの考え方を解説。利益を削る値下げの罠、ポイント・クーポン・同梱・送料で総額の納得感を作る「実質値引き」、価格と転換率の関係、競合価格の見方、値上げの考え方までを扱います。",
    date: "2026-05-10",
    category: "売上・分析改善",
    mall: "楽天",
  },
  {
    slug: "rakuten-ai-rms-analysis",
    title:
      "AIで楽天RMSのデータ分析・レポートを自動化する方法｜日々の小さな改善を積み上げる",
    description:
      "楽天RMSのデータ分析・レポート作成をAIと自動化で効率化する方法を解説。データを自動で取得・可視化する仕組みの考え方、AIに分析させる手順、日々の小さな変化に気づいて改善を積み上げる運用までを紹介します。",
    date: "2026-05-09",
    category: "AI内製化",
    mall: "楽天",
  },
  {
    slug: "rakuten-ai-ad-automation",
    title:
      "AIで楽天の広告運用を効率化する方法｜分析・除外語・コピーをAIと人で回す手順",
    description:
      "楽天広告（RPP等）の運用をAIで効率化する方法を解説。レポート分析・除外キーワード抽出・広告コピー案・予算配分の示唆をAIに任せ、人が判断・検証する役割分担と手順を具体的に紹介します。",
    date: "2026-05-08",
    category: "AI内製化",
    mall: "楽天",
  },
  {
    slug: "rakuten-ai-product-page",
    title:
      "AIで楽天の商品ページ・説明文を作る方法｜量産しても平凡にならない手順",
    description:
      "AIで商品説明・特徴・FAQ・キャッチを作る具体手順を解説。前提情報の渡し方、人による事実確認と独自性の足し方、誇大や数値の創作を防ぐチェックまで、量産しても品質を保つ型を紹介します。",
    date: "2026-05-07",
    category: "AI内製化",
    mall: "楽天",
  },
  {
    slug: "rakuten-cart-abandonment",
    title:
      "楽天のかご落ち対策｜購入直前の離脱を減らす確認ポイントと見直し手順",
    description:
      "買い物かごから決済直前で離脱する「かご落ち」の主な要因（送料・配送日・支払い方法・会員登録・最後の不安）を、確認ポイントと対策の対で解説。かご〜決済の見直し手順とチェックリスト付きです。",
    date: "2026-05-06",
    category: "商品ページ・CVR",
    mall: "楽天",
  },
  {
    slug: "rakuten-ranking-drop",
    title:
      "楽天で検索順位が下がった原因の特定と復旧手順｜まず確認することと切り分け方",
    description:
      "楽天内検索で順位が下がった主な原因（転換率低下・在庫切れ・レビュー悪化・競合台頭・仕様変動など）を切り分けるフローと、原因別の復旧の打ち手、やってはいけない対応を解説します。",
    date: "2026-05-05",
    category: "集客・SEO",
    mall: "楽天",
  },
  {
    slug: "rakuten-agency-cost-guide",
    title:
      "楽天運営代行・コンサルの費用相場と費用対効果の見方｜見積もり前のチェックリスト",
    description:
      "運営代行・コンサルの費用が何で決まるか、月額固定・成果報酬・スポット・伴走型の料金体系の考え方と、含まれる/含まれない範囲、安さの落とし穴、費用対効果の見方を解説します。",
    date: "2026-05-04",
    category: "代行・外注",
    mall: "楽天",
  },
  {
    slug: "rakuten-no-staff",
    title:
      "楽天運用を任せる人がいない時の打ち手｜採用・外注・AI内製化の選び方",
    description:
      "楽天運用の人材が採用・育成しにくい理由と、採用・外注・AI内製化の3択の比較、役割分解とSOPによる育成、少人数で回す設計まで、自社に合う体制の選び方を解説します。",
    date: "2026-05-03",
    category: "組織・体制",
    mall: "楽天",
  },
  {
    slug: "rakuten-competitor-analysis",
    title:
      "楽天の競合分析のやり方｜勝てる差を見つける6つの観点と比較シートの作り方",
    description:
      "競合の真似ではなく「勝てる差」を見つけるための楽天競合分析の手順を解説。誰を競合とみなすか、商品名KW・価格・ページ・レビュー等の6観点、比較シートと打ち手化フレーム、観察チェックリスト付き。",
    date: "2026-05-02",
    category: "売上・分析改善",
    mall: "楽天",
  },
  {
    slug: "rakuten-rms-kpi-guide",
    title:
      "楽天RMSで見るべきKPIと数字の見方｜日次・週次の最小ダッシュボードの作り方",
    description:
      "楽天RMSで日常的に見るべきKPIと、数字を判断に変える見方を解説。日次3つ・週次5つの最小セット、前週比・異常値・ボトルネックの捉え方、今日作れるダッシュボードの最小構成を紹介します。",
    date: "2026-05-01",
    category: "売上・分析改善",
    mall: "楽天",
  },
  {
    slug: "rakuten-vs-amazon",
    title:
      "楽天とAmazonの違いと、自社はどちらに注力すべきか｜向き不向きで選ぶ判断軸",
    description:
      "楽天とAmazonは集客の仕組みが根本的に違います。出店形態・集客・ブランディング・価格競争・リピートの観点で比較し、自社の商材・体制に合うモールの選び方を判断軸で解説します。",
    date: "2026-04-30",
    category: "戦略・多モール",
    mall: "楽天",
  },
  {
    slug: "rakuten-agency-marunage-failure",
    title:
      "楽天運営代行に丸投げして失敗する5つのパターンと回避法｜発注前チェックリスト付き",
    description:
      "運営代行に丸投げして失敗する典型パターン（成果定義が曖昧・レポートが作業報告・ノウハウが残らない等）を、見分けるサインと回避アクションの対で解説。発注前チェックリスト付きです。",
    date: "2026-04-29",
    category: "代行・外注",
    mall: "楽天",
  },
  {
    slug: "rakuten-event-strategy",
    title:
      "楽天スーパーSALE・お買い物マラソン攻略｜事前準備チェックリストと依存しない設計",
    description:
      "楽天イベントで売上を作る事前準備・クーポン/ポイント設計・当日運用・イベント後の落ち込み対策を時系列の手順で解説。イベント依存から抜けるための平常時の底上げまで扱います。",
    date: "2026-04-27",
    category: "広告・販促",
    mall: "楽天",
  },
  {
    slug: "rakuten-review-strategy",
    title:
      "楽天レビューを増やす方法と低評価への対応｜依頼の仕組みとコピペ返信テンプレ",
    description:
      "レビューが転換と検索に効く理由と、規約の範囲でレビューを増やす仕組みの作り方・依頼文テンプレ・低評価への返信手順を具体的に解説。今日からできるチェックリスト付きです。",
    date: "2026-04-26",
    category: "CRM・リピート",
    mall: "楽天",
  },
  {
    slug: "rakuten-product-page-guide",
    title:
      "売れる楽天商品ページの作り方｜ファーストビューから訴求の順番までの実践テンプレ",
    description:
      "売れる商品ページの全体構成を、ファーストビューの作り方・訴求の順番・スマホ最適化・価格や送料の見せ方・レビュー活用までテンプレと手順で解説。今日直せるチェックリスト付き。",
    date: "2026-04-25",
    category: "商品ページ・CVR",
    mall: "楽天",
  },
  {
    slug: "rakuten-seo-guide",
    title:
      "楽天SEOの上げ方｜検索で上位に出すための商品名・タグ設計と転換率の整え方",
    description:
      "楽天内検索で上位に出すための実践手順を、商品名のキーワード設計・ジャンル/タグ/属性の最適化・転換率の底上げまで操作レベルで解説。今日からできるチェックリスト付きです。",
    date: "2026-04-24",
    category: "集客・SEO",
    mall: "楽天",
  },
  {
    slug: "rakuten-sasage-outsourcing",
    title:
      "楽天のささげ業務は外注すべき？｜自社対応と外注の判断基準・失敗しない進め方",
    description:
      "ささげ業務（撮影・採寸・原稿）の質が検索と転換に効く理由と、自社対応と外注のメリット・デメリット、商品点数や更新頻度から外注を判断する基準・失敗を防ぐ進め方を解説します。",
    date: "2026-04-23",
    category: "商品ページ・CVR",
    mall: "楽天",
  },
  {
    slug: "rakuten-repeat-ltv-crm",
    title:
      "楽天のリピート率・LTVを上げるCRM設計｜新規依存から抜け出す顧客育成の型",
    description:
      "新規獲得だけでは利益が残りにくい理由と、リピート率・LTVを高めるCRM設計（同梱・フォロー・メルマガ/LINE・レビュー依頼）の型を解説。どこから着手するかの優先順位も整理します。",
    date: "2026-04-22",
    category: "CRM・リピート",
    mall: "楽天",
  },
  {
    slug: "rakuten-traffic-no-sales",
    title:
      "楽天でアクセスはあるのに売れない原因と解消法｜転換率を上げる見直しポイント",
    description:
      "アクセスはあるのに売れない＝転換率の問題です。商品ページ・価格や送料の見せ方・レビュー・ささげの4観点で原因を切り分け、どこから直すかの優先順位を実務目線で解説します。",
    date: "2026-04-21",
    category: "商品ページ・CVR",
    mall: "楽天",
  },
  {
    slug: "rakuten-rpp-roas-improvement",
    title:
      "楽天RPP広告の費用対効果を上げる方法｜ROASが合わない原因と改善手順",
    description:
      "楽天RPP広告のROASが合わない典型原因と、入札・予算配分、除外/指定キーワードの整理、ページ側(CVR)改善までの実践手順を解説。広告だけで頭打ちになる構造的な理由も整理します。",
    date: "2026-04-20",
    category: "広告・販促",
    mall: "楽天",
  },
  {
    slug: "rakuten-sales-improvement-guide",
    title:
      "楽天の売上を上げる方法｜集客×転換×客単価×リピートで詰まりを特定する総合ガイド",
    description:
      "楽天の売上は「アクセス×転換率×客単価×リピート」で決まります。4つのレバーごとの要点と、自店のボトルネックの見つけ方・着手の優先順位を体系的に解説する総合ガイドです。",
    date: "2026-04-19",
    category: "売上・分析改善",
    mall: "楽天",
  },
  {
    slug: "rakuten-sales-not-growing-causes",
    title:
      "楽天で売上が上がらない原因と打ち手｜アクセス×転換×リピートで詰まりを特定",
    description:
      "楽天で売上が伸び悩む構造的な原因を、集客・転換・リピートの3観点で切り分け。どこがボトルネックかの見つけ方と、優先順位の付け方を実務目線で解説します。",
    date: "2026-04-18",
    category: "売上・分析改善",
    mall: "楽天",
  },
  {
    slug: "rakuten-outsourcing-knowledge-retention",
    title:
      "楽天運営を外注してもノウハウが残らない理由と、その解き方｜外注卒業の設計",
    description:
      "丸投げ代行で施策の判断基準が社外に蓄積される構造と、値上げや担当交代に弱くなるリスク、ノウハウが社内に残る関係の見極め方、外注を卒業前提で使う設計を解説します。",
    date: "2026-04-17",
    category: "代行・外注",
    mall: "楽天",
  },
  {
    slug: "rakuten-ec-agency-comparison",
    title:
      "EC運営代行・楽天コンサルの選び方｜タイプ別の特徴と失敗しない見極め方",
    description:
      "総合代行型・特化型・作業代行型・コンサル伴走型の違いと料金体系の見方、ノウハウが社内に残るかで選ぶ選定チェックリストを解説。丸投げが向く会社と自走支援が向く会社の違いも正直に整理します。",
    date: "2026-04-16",
    category: "代行・外注",
    mall: "楽天",
  },
  {
    slug: "rakuten-sales-drop-causes",
    title:
      "楽天で売上が急に下がった原因の特定手順｜まず見る順番と切り分けチェックフロー",
    description:
      "楽天市場で売上が急に下がった原因を特定する手順を解説。流入×転換率×客単価×リピートへの分解、まず見る順番のチェックフロー、よくある急落原因のカテゴリ別整理、自分で切り分けるHowToまで実務目線でまとめます。",
    date: "2026-04-15",
    category: "売上・分析改善",
    mall: "楽天",
  },
  {
    slug: "rakuten-ai-insourcing",
    title:
      "楽天運営のAI内製化とは｜商品ページ・広告・レポートを人とAIのハイブリッドで型にする方法",
    description:
      "楽天運営のAI内製化を実践目線で解説。商品ページ・RPP広告・RMS分析・レビュー対応・月次レポートのどこをAIに任せ、どこを人が握るか。丸投げ外注・AI量産との違い、進め方ステップ、よくある失敗まで、型を社内に残すハイブリッド内製化の考え方をまとめます。",
    date: "2026-04-14",
    category: "AI内製化",
    mall: "楽天",
  },
  {
    slug: "ec-ad-operations-guide",
    title:
      "EC広告運用の型を作る｜RPP・TDA・スポンサー広告で成果を出すKPI設計と週次改善",
    description:
      "楽天RPP・TDA、Amazonスポンサープロダクト、Yahoo!ストアマッチなどEC広告の媒体別特徴と、ROAS改善につなげるKPI設計・週次PDCA・予算配分・クリエイティブ運用の型を実務レベルで解説します。",
    date: "2026-04-13",
    category: "広告・販促",
    mall: "全モール共通",
  },
  {
    slug: "ec-product-master-guide",
    title:
      "EC商品マスターの作り方｜モール横断運営を支える商品情報一元管理の実践ガイド",
    description:
      "EC商品マスター（PIM）の設計方法を実務レベルで解説。SKU採番ルール、属性設計、楽天・Amazon・Yahoo!・Qoo10向け出力フォーマット、商品情報の一元管理で属人化と運用ミスを防ぐ手順を紹介します。",
    date: "2026-04-12",
    category: "商品ページ・CVR",
    mall: "全モール共通",
  },
  {
    slug: "ec-ai-utilization-guide",
    title:
      "EC運営でAIを活用する方法｜ChatGPT・NotebookLMの実践ガイド",
    description:
      "EC運営のAI活用を実務レベルで解説。商品ページ量産、広告分析、レビュー返信、ナレッジ検索までChatGPT・Gemini・NotebookLMの具体的な使い方と、失敗しない運用ルールを紹介します。",
    date: "2026-04-11",
    category: "AI内製化",
    mall: "全モール共通",
  },
  {
    slug: "ec-standardization-guide",
    title:
      "EC運用ルールを標準化するには？属人化を防ぐ仕組みの作り方",
    description:
      "EC運営の標準化を実践レベルで解説。商品登録の命名規則、広告運用の判断基準、セール準備チェックリストなど、SOP・プレイブックの具体的な作り方と定着のコツを紹介します。",
    date: "2026-04-10",
    category: "組織・体制",
    mall: "全モール共通",
  },
  {
    slug: "ec-workflow-mapping",
    title:
      "EC業務整理のやり方｜忙しいのに改善できない状態を見える化する方法",
    description:
      "EC運営が忙しいのに改善できない原因を構造的に解説。業務棚卸しの5ステップ、ECRS分析、タスクマップの作り方まで、自動化・標準化の前提となる業務整理の実践方法を紹介します。",
    date: "2026-04-09",
    category: "組織・体制",
    mall: "全モール共通",
  },
  {
    slug: "ec-automation-guide",
    title:
      "EC自動化は何から始めるべき？失敗しない進め方を解説",
    description:
      "EC自動化で失敗する原因と、業務棚卸し・標準化・ツール選定まで含めた段階的な進め方を解説。商品登録・在庫管理・広告運用・販促設定など領域別の自動化手法と、月商規模別のツール選定ガイドも紹介。",
    date: "2026-04-08",
    category: "組織・体制",
    mall: "全モール共通",
  },
  {
    slug: "ec-handover-guide",
    title:
      "EC担当者の引き継ぎで成果が落ちる原因とは？失敗しない実践6ステップ",
    description:
      "EC担当者の引き継ぎが失敗する原因と、戦略・KPI・広告・イベント運用まで網羅した実践6ステップを解説。楽天・Amazon・Yahoo!ショッピング・Qoo10の横断引き継ぎ方法も紹介。",
    date: "2026-04-07",
    category: "組織・体制",
    mall: "全モール共通",
  },
  {
    slug: "ec-personalization-problem",
    title:
      "EC運営が担当者依存になる原因とは？属人化を解消する実践ステップ",
    description:
      "EC運営の現場で起きやすい属人化の原因を3つに整理し、SOP・プレイブック・RACI・NotebookLMを活用した実践的な解消ステップを解説します。",
    date: "2026-04-06",
    category: "組織・体制",
    mall: "全モール共通",
  },
];

// 公開日順（新しい順）
const sortedArticles = [...articles].sort((a, b) =>
  b.date.localeCompare(a.date)
);

export default function BlogPage() {
  return (
    <>
      <section className="pt-36 pb-16 bg-navy-900 text-white">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-sm font-bold tracking-widest text-accent uppercase">
            Column
          </p>
          <h1 className="mt-4 text-2xl md:text-3xl font-bold">コラム</h1>
          <p className="mt-4 text-gray-400">
            EC運営の属人化解消・業務標準化・AI活用に関する実践知をお届けします。
          </p>
        </div>
      </section>

      <BlogList articles={sortedArticles} />
    </>
  );
}
