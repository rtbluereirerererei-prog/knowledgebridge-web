import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "EC商品マスターの作り方｜モール横断運営を支える商品情報一元管理の実践ガイド",
  description:
    "EC商品マスター（PIM）の設計方法を実務レベルで解説。SKU採番ルール、属性設計、楽天・Amazon・Yahoo!・Qoo10向け出力フォーマット、商品情報の一元管理で属人化と運用ミスを防ぐ手順を紹介します。",
  keywords: [
    "EC 商品マスター",
    "PIM EC",
    "商品情報 一元管理",
    "SKU 管理",
    "商品情報管理 EC",
    "モール横断 商品登録",
  ],
  openGraph: {
    title:
      "EC商品マスターの作り方｜モール横断運営を支える商品情報一元管理の実践ガイド",
    description:
      "商品マスターの属性設計、SKU採番、モール別変換ルールまで。属人化を防ぎAI活用と自動化の土台となる商品情報管理の実装手順を解説。",
    type: "article",
    publishedTime: "2026-04-12",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "EC商品マスターの作り方｜モール横断運営を支える商品情報一元管理の実践ガイド",
  datePublished: "2026-04-12",
  dateModified: "2026-04-12",
  author: {
    "@type": "Organization",
    name: "ナレッジブリッジ",
    url: "https://knowledge-bridge.co.jp",
  },
  publisher: {
    "@type": "Organization",
    name: "ナレッジブリッジ",
  },
  description:
    "EC商品マスター（PIM）の設計方法を実務レベルで解説。SKU採番ルール、属性設計、モール別出力、属人化防止まで、商品情報一元管理の実装手順を紹介します。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/ec-product-master-guide",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "EC商品マスターとは何ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "EC商品マスターとは、商品の基本情報・属性・画像・価格・在庫などを社内で一元管理する仕組みのことです。ExcelやGoogleスプレッドシートでも構築できますが、商品数が増えるとPIM（商品情報管理ツール）の導入が現実的になります。",
      },
    },
    {
      "@type": "Question",
      name: "商品マスターを作るメリットは何ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "モール横断での登録ミスや表記ゆれを防ぎ、商品数が増えても運用工数が線形で増えない状態をつくれます。また、AI活用・自動化・新メンバーの立ち上げにも大きく効きます。",
      },
    },
    {
      "@type": "Question",
      name: "Excelの商品管理から卒業すべきタイミングは？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "SKUが1,000点を超える、複数モールに同時展開している、担当者が2名以上いる、のいずれかに該当するタイミングが目安です。表計算ツールは同時編集と属性バリエーションの管理に弱いため、PIMへの移行を検討しましょう。",
      },
    },
  ],
};

export default function ArticlePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero */}
      <section className="pt-36 pb-16 bg-navy-900 text-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="flex items-center gap-3 text-sm">
            <span className="bg-accent/20 text-accent font-medium px-3 py-0.5 rounded-full text-xs">
              商品情報管理・PIM
            </span>
            <time dateTime="2026-04-12" className="text-gray-400">
              2026.04.12
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            EC商品マスターの作り方｜
            <br className="hidden md:inline" />
            モール横断運営を支える商品情報一元管理の実践ガイド
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            「モールごとに商品情報が微妙に違う」「SKUが担当者ごとにバラバラで、どれが最新かわからない」「Excelの商品台帳が壊れそうで怖い」——EC運営の現場で、商品情報まわりの悩みは尽きません。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            これらはすべて、<strong className="text-navy-900">商品マスターという「単一の正（Single Source of Truth）」が存在しない</strong>ことが原因です。本記事では、EC商品マスター（PIM：Product Information Management）の設計手順を、SKU採番・属性設計・モール別変換ルール・運用体制まで、実務レベルで解説します。商品マスターが整えば、標準化・自動化・AI活用のすべてが加速します。
          </p>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#what-is" className="hover:text-accent transition-colors">1. EC商品マスターとは何か？PIMとの違い</a></li>
              <li><a href="#problems" className="hover:text-accent transition-colors">2. 商品マスターがないEC運営で起きる5つの問題</a></li>
              <li><a href="#sku" className="hover:text-accent transition-colors">3. 【実例】失敗しないSKU採番ルールの作り方</a></li>
              <li><a href="#attributes" className="hover:text-accent transition-colors">4. 属性設計の考え方｜コア属性とモール依存属性</a></li>
              <li><a href="#mall" className="hover:text-accent transition-colors">5. 楽天・Amazon・Yahoo!・Qoo10への変換ルール設計</a></li>
              <li><a href="#tool" className="hover:text-accent transition-colors">6. ツール選び｜ExcelかPIMか、移行の判断基準</a></li>
              <li><a href="#ops" className="hover:text-accent transition-colors">7. 商品マスターを壊さない運用体制</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">8. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="what-is" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. EC商品マスターとは何か？PIMとの違い
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              EC商品マスターとは、<strong className="text-navy-900">「商品の基本情報・属性・画像・価格・在庫を、社内で一元管理するデータベース」</strong>のことです。モール側のRMSやセラーセントラルではなく、<strong className="text-navy-900">自社側が「正」として持っているデータ</strong>であることがポイントです。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              よくPIM（Product Information Management）という言葉と混同されますが、関係はシンプルです。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">概念</th>
                    <th className="px-4 py-3 text-left font-medium">意味</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["商品マスター", "自社側で一元管理する商品情報データそのもの"],
                    ["PIM", "商品マスターを管理するためのツール・仕組みの総称"],
                    ["RMS / セラーセントラル", "モール側の管理画面（出力先であって、正ではない）"],
                  ].map((row) => (
                    <tr key={row[0]} className="border-t border-gray-200">
                      {row.map((cell, i) => (
                        <td key={i} className="px-4 py-3 text-gray-700">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="text-lg font-bold text-navy-900 mb-4">商品マスターが果たす3つの役割</h3>

            {[
              {
                num: "1",
                title: "単一の正（Single Source of Truth）",
                body: "商品情報の「どれが正しいか」で迷わなくなります。楽天の商品名・Amazonの商品名・社内台帳の商品名が食い違ったときに、常に参照すべき原本が存在する状態を作ります。",
              },
              {
                num: "2",
                title: "モール横断の配信元",
                body: "マスターの情報を各モール仕様に変換して配信します。「マスター1件を直せば、全モール同時に直る」という理想状態を目指します。",
              },
              {
                num: "3",
                title: "自動化・AI活用の土台",
                body: "商品説明文の自動生成、在庫同期、広告出稿データ連携など、自動化とAI活用はすべて「構造化された商品マスター」の存在を前提にしています。",
              },
            ].map((item) => (
              <div key={item.num} className="mb-8">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-accent text-white text-sm font-bold w-7 h-7 rounded-full flex items-center justify-center shrink-0">{item.num}</span>
                  <h4 className="text-base font-bold text-navy-900">{item.title}</h4>
                </div>
                <p className="text-gray-700 leading-relaxed ml-10">{item.body}</p>
              </div>
            ))}

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                商品マスターが存在しない状態では、<strong className="text-navy-900">どれだけSOPや自動化を頑張っても「入力元がバラバラ」なので品質が安定しません</strong>。標準化・自動化・AI活用は、商品マスターの整備なしには成立しないのです。
              </p>
            </div>
          </section>

          {/* Section 2 */}
          <section id="problems" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. 商品マスターがないEC運営で起きる5つの問題
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              商品マスターが未整備のEC事業者でほぼ必ず起きている、典型的な問題を整理します。自社にいくつ当てはまるか、チェックしてみてください。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">症状</th>
                    <th className="px-4 py-3 text-left font-medium">発生する損失</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["モール間で商品名・スペックが微妙に違う", "ブランドの一貫性が崩れ、CVRと信頼を落とす"],
                    ["SKUが担当者ごとにバラバラ", "在庫・売上の集計が合わず、意思決定が遅れる"],
                    ["商品画像が複数バージョン存在", "どれが最新か不明、差し替え漏れで古い画像が残る"],
                    ["価格変更が各モールに手作業で反映される", "更新漏れによる販売機会損失・利益毀損"],
                    ["新メンバーが商品情報を探せない", "オンボーディングが長期化、質問コストが膨らむ"],
                  ].map((row) => (
                    <tr key={row[0]} className="border-t border-gray-200">
                      {row.map((cell, i) => (
                        <td key={i} className="px-4 py-3 text-gray-700">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-gray-700 leading-relaxed">
              これらはすべて、<strong className="text-navy-900">「どのデータを正とするかの合意がない」</strong>ことから派生しています。ツール導入の前に、まずは「何を原本にするか」を決めるところから始めましょう。<Link href="/blog/ec-personalization-problem" className="text-accent font-medium underline">EC運営が担当者依存になる原因</Link>の多くは、実は商品情報の管理方法に根があります。
            </p>
          </section>

          {/* Section 3 */}
          <section id="sku" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. 【実例】失敗しないSKU採番ルールの作り方
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              SKU（Stock Keeping Unit）は商品マスターの背骨です。ここが崩れると、他のすべての属性が信頼できなくなります。採番ルールは、以下の4原則で設計しましょう。
            </p>

            {[
              {
                num: "1",
                title: "意味を持たせすぎない",
                body: "「カテゴリ＋色＋サイズ」のように意味を詰め込みすぎると、商品仕様が変わった際にSKUまで作り直す羽目になります。意味は最小限（カテゴリ＋連番）に留め、詳細は属性項目側で持つのが鉄則です。",
              },
              {
                num: "2",
                title: "桁数を固定する",
                body: "後からソート・集計する際に、可変長のSKUは必ず事故の元になります。例：「ABC-0001」のように前ゼロ埋めで桁数を固定しましょう。",
              },
              {
                num: "3",
                title: "モール別SKUと社内SKUを分ける",
                body: "楽天の商品管理番号、Amazonの出品者SKU、Yahoo!のコード——それぞれ制約が異なります。社内SKUを「原本」とし、モールSKUはマッピングで紐付ける構造にします。",
              },
              {
                num: "4",
                title: "廃番SKUを再利用しない",
                body: "過去データとの紐付けが壊れ、返品・問い合わせ対応で必ず混乱します。一度使ったSKUは、どれだけ古くても二度と使わないのが原則です。",
              },
            ].map((item) => (
              <div key={item.num} className="mb-8">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-accent text-white text-sm font-bold w-7 h-7 rounded-full flex items-center justify-center shrink-0">{item.num}</span>
                  <h4 className="text-base font-bold text-navy-900">{item.title}</h4>
                </div>
                <p className="text-gray-700 leading-relaxed ml-10">{item.body}</p>
              </div>
            ))}

            <div className="bg-gray-900 text-gray-100 rounded-xl p-6 mb-6 text-sm leading-relaxed font-mono overflow-x-auto">
              <p className="text-gray-400 mb-2"># SKU採番ルール例</p>
              <p>社内SKU：[ブランド3桁]-[カテゴリ2桁]-[連番4桁]</p>
              <p>例：KBR-AP-0001（KBRブランド／アパレル／1番）</p>
              <p>→ 楽天商品管理番号、Amazon SKUはマッピング表で紐付け</p>
            </div>

            <p className="text-gray-700 leading-relaxed">
              採番ルールは<Link href="/blog/ec-standardization-guide" className="text-accent font-medium underline">EC運用ルールの標準化</Link>の中核です。最初に決めたルールを途中で変えると必ず破綻するので、小さく始めて早めに合意形成しましょう。
            </p>
          </section>

          {/* Section 4 */}
          <section id="attributes" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. 属性設計の考え方｜コア属性とモール依存属性
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              商品マスターの属性は、<strong className="text-navy-900">「コア属性」「モール依存属性」「運用属性」</strong>の3層で設計します。この切り分けができていないと、Excelが早晩カオス化します。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">層</th>
                    <th className="px-4 py-3 text-left font-medium">役割</th>
                    <th className="px-4 py-3 text-left font-medium">例</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["コア属性", "商品そのものの本質情報。全モール共通で使う。", "商品名、ブランド、素材、サイズ、色、原産国、JAN"],
                    ["モール依存属性", "特定モールの仕様に合わせた項目。", "楽天ジャンルID、Amazonブラウズノード、検索キーワード"],
                    ["運用属性", "社内運用のための情報。公開はされない。", "仕入先、原価、最低販売価格、担当者、ステータス"],
                  ].map((row) => (
                    <tr key={row[0]} className="border-t border-gray-200">
                      {row.map((cell, i) => (
                        <td key={i} className="px-4 py-3 text-gray-700">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="text-lg font-bold text-navy-900 mb-4">属性設計の3つのコツ</h3>

            {[
              {
                num: "1",
                title: "コア属性は「増やしすぎない」",
                body: "全商品共通で埋める必要がある項目だけをコアに置きます。一部商品しか使わない属性をコアに入れると、空欄が増えてデータ品質が落ちます。",
              },
              {
                num: "2",
                title: "選択肢は必ずマスタ化する",
                body: "色・サイズ・素材などの値は、自由入力ではなくリストから選ばせる設計にします。「ネイビー」「navy」「紺」のような表記ゆれを根本から防げます。",
              },
              {
                num: "3",
                title: "画像はファイル名に意味を持たせる",
                body: "「SKU_連番.jpg」の形式で統一し、「main」「sub1」「sub2」のような固定タグを付けます。AI生成画像やバナー差し替えの自動化がしやすくなります。",
              },
            ].map((item) => (
              <div key={item.num} className="mb-8">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-accent text-white text-sm font-bold w-7 h-7 rounded-full flex items-center justify-center shrink-0">{item.num}</span>
                  <h4 className="text-base font-bold text-navy-900">{item.title}</h4>
                </div>
                <p className="text-gray-700 leading-relaxed ml-10">{item.body}</p>
              </div>
            ))}
          </section>

          {/* Section 5 */}
          <section id="mall" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. 楽天・Amazon・Yahoo!・Qoo10への変換ルール設計
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              商品マスターが整っても、モールの仕様は統一されていません。<strong className="text-navy-900">マスター1件から各モールの仕様に機械的に変換できる「変換ルール」</strong>を定義することが、横断運営の最後の鍵になります。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">モール</th>
                    <th className="px-4 py-3 text-left font-medium">商品名の特徴</th>
                    <th className="px-4 py-3 text-left font-medium">変換ルール例</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["楽天市場", "127文字まで、キーワード羅列型が有効", "[ブランド]＋[商品名]＋[用途]＋[特徴1-3]＋[サイズ]"],
                    ["Amazon", "ブランド→商品名→規格→色の厳格な順序", "[ブランド] [商品名] [色] [サイズ] [型番]"],
                    ["Yahoo!ショッピング", "75文字前後、検索キーワード重視", "[商品名]＋[用途]＋[特徴]＋[ブランド]"],
                    ["Qoo10", "メインタイトルとサブタイトルを分けて最適化", "メイン：コア訴求／サブ：検索キーワード"],
                  ].map((row) => (
                    <tr key={row[0]} className="border-t border-gray-200">
                      {row.map((cell, i) => (
                        <td key={i} className="px-4 py-3 text-gray-700">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              変換ルールをテンプレ化しておくと、新商品の展開スピードが桁違いに変わります。<strong className="text-navy-900">「マスター入力 → 変換ロジックで各モール用CSV出力 → 一括アップ」</strong>の流れまで作れれば、1商品あたりの登録工数は半分以下になります。
            </p>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                変換ルール自体のロジック言語化は、<Link href="/blog/ec-ai-utilization-guide" className="text-accent font-medium underline">生成AIの活用</Link>と非常に相性が良い領域です。ChatGPTに「マスター項目→楽天商品名生成」のプロンプトを組めば、モール別タイトルを一括で生成できます。
              </p>
            </div>
          </section>

          {/* Section 6 */}
          <section id="tool" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. ツール選び｜ExcelかPIMか、移行の判断基準
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              「いきなりPIMを入れるべきか、まずはExcelで作るべきか」——これはよくある悩みです。結論は<strong className="text-navy-900">「商品数・モール数・担当者数で判断する」</strong>です。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">状況</th>
                    <th className="px-4 py-3 text-left font-medium">推奨ツール</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["SKU 500点未満 / 1モール / 1名運用", "Excel・Googleスプレッドシートで十分"],
                    ["SKU 500〜2,000点 / 2モール / 2〜3名", "スプレッドシート＋AppSheet、Notionデータベース"],
                    ["SKU 2,000点超 / 3モール以上 / 4名以上", "PIM（Hunzaku、コマースロボ、Aladdin EC等）を本格導入"],
                    ["越境EC・多言語展開あり", "多言語対応PIM（akeneo、Salsify等）"],
                  ].map((row) => (
                    <tr key={row[0]} className="border-t border-gray-200">
                      {row.map((cell, i) => (
                        <td key={i} className="px-4 py-3 text-gray-700">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              <strong className="text-navy-900">ツールを入れる前に、必ず「紙の設計図」を作ること</strong>。属性定義とSKU採番ルールが曖昧なままPIMを導入しても、ツール上でカオスが再現されるだけです。
            </p>

            <p className="text-gray-700 leading-relaxed">
              業務の全体像と接続先が整理できていない場合は、先に<Link href="/blog/ec-workflow-mapping" className="text-accent font-medium underline">EC業務整理のやり方</Link>でタスクマップを書くのがおすすめです。
            </p>
          </section>

          {/* Section 7 */}
          <section id="ops" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. 商品マスターを壊さない運用体制
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              商品マスターは「作ること」より「壊さないこと」が難しい資産です。以下の5つのルールで運用を守ります。
            </p>

            {[
              {
                num: "1",
                title: "マスターのオーナーを1名決める",
                body: "「商品マスターの最終責任者」を明確にします。複数人が自由に書き換えられる状態は、必ずデータ破損に繋がります。",
              },
              {
                num: "2",
                title: "変更は「申請→承認→反映」にする",
                body: "コア属性の変更は、必ず申請フォーム経由で行い、オーナーが承認した上で反映します。小さな手間に見えて、データ品質を劇的に改善します。",
              },
              {
                num: "3",
                title: "変更履歴を必ず残す",
                body: "「誰が」「いつ」「何を」「なぜ」変更したかをログに残します。クレーム調査や、価格ミスの原因特定で必ず効いてきます。",
              },
              {
                num: "4",
                title: "四半期ごとに属性定義を見直す",
                body: "モールの仕様変更、商品ラインナップの変化、越境対応など、環境は変わり続けます。定期レビューを行わないと、マスターは徐々に現実と乖離します。",
              },
              {
                num: "5",
                title: "モール側を正にしない",
                body: "楽天RMS・Amazonセラーセントラルの値を直接書き換える運用は厳禁です。必ず社内マスターを先に更新し、そこからモールへ配信する流れを守ります。",
              },
            ].map((item) => (
              <div key={item.num} className="mb-8">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-accent text-white text-sm font-bold w-7 h-7 rounded-full flex items-center justify-center shrink-0">{item.num}</span>
                  <h4 className="text-base font-bold text-navy-900">{item.title}</h4>
                </div>
                <p className="text-gray-700 leading-relaxed ml-10">{item.body}</p>
              </div>
            ))}

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                商品マスターの運用ルールは、<Link href="/blog/ec-handover-guide" className="text-accent font-medium underline">EC担当者の引き継ぎ</Link>の前提条件でもあります。マスターが整っていれば、担当者が変わっても品質は落ちません。整っていなければ、どんな引き継ぎ資料を作っても成果は下がります。
              </p>
            </div>
          </section>

          {/* Section 8 */}
          <section id="summary" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              8. まとめ
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              EC商品マスターは、標準化・自動化・AI活用のすべてを支える<strong className="text-navy-900">「土台のデータ資産」</strong>です。SKU採番、属性設計、モール変換ルール、運用体制。この4つを丁寧に設計するだけで、商品数が倍になっても工数は倍にならない運用が現実になります。ツールの導入は、設計ができてから。順番を守ることが最大の近道です。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "商品マスターの本質",
                    value: "自社側で持つ「単一の正（Single Source of Truth）」",
                  },
                  {
                    label: "SKU採番",
                    value: "意味を持たせすぎず、桁数固定、廃番は再利用しない",
                  },
                  {
                    label: "属性設計",
                    value: "コア／モール依存／運用の3層で切り分ける",
                  },
                  {
                    label: "モール変換",
                    value: "マスター→各モール仕様への変換ルールをテンプレ化",
                  },
                  {
                    label: "ツール選定",
                    value: "SKU数・モール数・人数で段階的に移行",
                  },
                  {
                    label: "運用体制",
                    value: "オーナー設置・申請承認・変更ログ・四半期レビュー",
                  },
                ].map((item) => (
                  <div key={item.label} className="bg-white rounded-lg p-4 border border-gray-100">
                    <p className="text-xs text-accent font-bold mb-1">{item.label}</p>
                    <p className="text-sm text-gray-700">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Related */}
          <section className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              関連記事
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  slug: "ec-standardization-guide",
                  title: "EC運用ルールを標準化するには？属人化を防ぐ仕組みの作り方",
                },
                {
                  slug: "ec-automation-guide",
                  title: "EC自動化は何から始めるべき？失敗しない進め方を解説",
                },
                {
                  slug: "ec-ai-utilization-guide",
                  title: "EC運営でAIを活用する方法｜ChatGPT・NotebookLMの実践ガイド",
                },
                {
                  slug: "ec-workflow-mapping",
                  title: "EC業務整理のやり方｜忙しいのに改善できない状態を見える化する方法",
                },
              ].map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="block border border-gray-200 rounded-lg p-5 hover:border-accent/50 hover:shadow-sm transition-all"
                >
                  <p className="text-sm font-bold text-navy-900 leading-relaxed">{r.title}</p>
                </Link>
              ))}
            </div>
          </section>

          {/* CTA */}
          <CTASection />

          {/* Back */}
          <div className="mt-12 text-center">
            <Link
              href="/blog"
              className="text-sm text-gray-500 hover:text-accent transition-colors"
            >
              ← コラム一覧に戻る
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
