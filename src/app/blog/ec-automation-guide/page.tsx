import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "EC自動化は何から始めるべき？失敗しない進め方を解説",
  description:
    "EC自動化で失敗する原因と、業務棚卸し・標準化・ツール選定まで含めた段階的な進め方を解説。商品登録・在庫管理・広告運用・販促設定など領域別の自動化手法と、月商規模別のツール選定ガイドも紹介。",
  openGraph: {
    title: "EC自動化は何から始めるべき？失敗しない進め方を解説",
    description:
      "EC自動化で失敗する原因と、業務棚卸しから段階的に進める実践ステップを解説。",
    type: "article",
    publishedTime: "2026-04-08",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "EC自動化は何から始めるべき？失敗しない進め方を解説",
  datePublished: "2026-04-08",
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
    "EC自動化で失敗する原因と、業務棚卸し・標準化・ツール選定まで含めた段階的な進め方を解説。商品登録・在庫管理・広告運用・販促設定など領域別の自動化手法と、月商規模別のツール選定ガイドも紹介。",
};

export default function ArticlePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="pt-36 pb-16 bg-navy-900 text-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="flex items-center gap-3 text-sm">
            <span className="bg-accent/20 text-accent font-medium px-3 py-0.5 rounded-full text-xs">
              自動化・効率化
            </span>
            <time dateTime="2026-04-08" className="text-gray-400">
              2026.04.08
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            EC自動化は何から始めるべき？
            <br className="hidden md:inline" />
            失敗しない進め方を解説
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#why-fail" className="hover:text-accent transition-colors">1. EC自動化が失敗する会社の共通点</a></li>
              <li><a href="#before-automation" className="hover:text-accent transition-colors">2. 自動化の前にやるべき「業務の標準化」</a></li>
              <li><a href="#areas" className="hover:text-accent transition-colors">3. EC自動化が効く7つの業務領域</a></li>
              <li><a href="#tools" className="hover:text-accent transition-colors">4. EC自動化ツールの全体像と選び方</a></li>
              <li><a href="#steps" className="hover:text-accent transition-colors">5. 失敗しないEC自動化の5ステップ</a></li>
              <li><a href="#priority" className="hover:text-accent transition-colors">6. どこから自動化すべき？優先順位の決め方</a></li>
              <li><a href="#roi" className="hover:text-accent transition-colors">7. 月商規模別・自動化投資の考え方</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">8. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="why-fail" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. EC自動化が失敗する会社の共通点
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              EC自動化に取り組む企業は年々増えていますが、<strong className="text-navy-900">ツールを導入したのに成果が出ない、むしろ業務が複雑になった</strong>という声は少なくありません。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              失敗する会社には、共通するパターンがあります。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">よくある失敗パターン</h3>

            {[
              {
                title: "「ツールありき」で導入してしまう",
                body: "「RPA が流行っているから」「他社が使っているから」という理由でツールを先に選び、自社の業務フローを理解しないまま導入するケースです。既存の業務と合わず、かえって作業が増えるという結果になりがちです。",
              },
              {
                title: "業務が属人化したまま自動化しようとする",
                body: "「誰が・何を・どの手順でやっているか」が整理されていない状態でツールを入れても、自動化すべき対象が曖昧なままです。結果として、ツールが使いこなせない、あるいは間違った業務を自動化してしまいます。",
              },
              {
                title: "一度にすべてを自動化しようとする",
                body: "全業務を同時に自動化しようとすると、導入の複雑さが増し、現場が混乱します。どれも中途半端になり、結局どの業務も手作業に戻るというパターンです。",
              },
              {
                title: "導入後のメンテナンスを想定していない",
                body: "RPAはモールの仕様変更やUI変更で動かなくなることがあります。定期的なチェック・保守体制がないと、自動化が止まったまま気づかず、かえって業務が滞るリスクがあります。",
              },
              {
                title: "「人が判断する部分」まで自動化してしまう",
                body: "完全自動化を目指しすぎて、例外処理やイレギュラー対応まで自動化しようとするケースです。判断が必要な業務と、ルールどおりに回せる業務の線引きをしないまま進めると、品質低下やトラブルの原因になります。",
              },
            ].map((item) => (
              <div key={item.title} className="mb-6">
                <h4 className="text-base font-bold text-navy-900 mb-2 flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  {item.title}
                </h4>
                <p className="text-gray-700 leading-relaxed ml-[1.125rem]">{item.body}</p>
              </div>
            ))}

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                共通しているのは、<strong className="text-navy-900">自動化を「ツール導入」ではなく「業務改革」として捉えていない</strong>という点です。ツールは手段であり、まず業務を見える化・標準化してから自動化に進む、という順番を守ることが成功の前提条件です。
              </p>
            </div>
          </section>

          {/* Section 2 */}
          <section id="before-automation" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. 自動化の前にやるべき「業務の標準化」
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              EC自動化で最も重要な原則は、<strong className="text-navy-900">「標準化してから自動化する」</strong>という順番です。業務フローが整理されていない状態でツールを導入しても、属人化された手順がそのまま自動化されるだけで、本質的な改善にはなりません。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">標準化の3ステップ</h3>

            {[
              {
                num: "1",
                title: "業務の棚卸し",
                body: "すべてのEC業務を洗い出し、「誰が」「何を」「どのくらいの頻度で」「どれくらいの時間をかけて」行っているかを可視化します。この段階で、属人化している業務や無駄な重複作業が見えてきます。",
              },
              {
                num: "2",
                title: "ECRSの原則で見直す",
                body: "Eliminate（排除）→ Combine（結合）→ Rearrange（入替）→ Simplify（簡素化）の順番で業務を整理します。この段階でツールなしでも効率化できる部分が見つかることが多く、自動化すべき業務が明確になります。",
              },
              {
                num: "3",
                title: "手順書・SOPを作成する",
                body: "標準化した業務のうち、定型的なものから手順書（SOP）を作成します。手順が言語化されていれば、ツール選定もスムーズになり、導入後の運用も安定します。",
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

            <div className="bg-gray-50 rounded-xl p-6 mt-8">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">標準化が先、自動化はあと。</strong>この順番を守るだけで、自動化の成功確率は大きく上がります。逆に言えば、標準化をスキップしたまま自動化に着手するのは、設計図なしで家を建てるようなものです。
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section id="areas" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. EC自動化が効く7つの業務領域
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              EC運営のなかで、自動化による効果が特に大きい業務領域を7つに整理します。それぞれの課題と自動化手法を具体的に見ていきましょう。
            </p>

            {/* 3-1 商品登録 */}
            <h3 className="text-lg font-bold text-navy-900 mb-4">3-1. 商品登録・商品情報の更新</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              楽天・Amazon・Yahoo!ショッピング・Qoo10など複数モールに出店している場合、各モールごとにフォーマットが異なるため、同じ商品の登録・更新だけでも膨大な時間がかかります。
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              <strong className="text-navy-900">自動化の効果は大きく</strong>、ある事業者では商品登録の工数が<strong className="text-navy-900">月40時間から5時間に短縮（87.5%削減）</strong>された事例もあります。
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "一元管理ツールで1箇所入力→複数モールへ一括登録・反映",
                "RPAで1つのモールに登録した情報を他モールへ自動転記",
                "AIで商品説明文・SEO用テキストを自動生成し、制作工数を40%削減",
                "CSV一括登録ツールで大量SKUを高速処理",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* 3-2 在庫管理 */}
            <h3 className="text-lg font-bold text-navy-900 mb-4">3-2. 在庫管理・在庫連動</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              複数モールで在庫を管理すると、売り越し（在庫がないのに注文が入る）が発生しやすくなります。手動更新ではタイムラグが生じ、<strong className="text-navy-900">機会損失やクレームの原因</strong>になります。
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "一元管理ツールで5分間隔の在庫自動連携（24時間365日）",
                "「全店舗一律」「割合で振り分け」「数量で振り分け」など条件設定が可能",
                "AI需要予測で過去の販売データから適正在庫量を自動算出",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* 3-3 価格調整 */}
            <h3 className="text-lg font-bold text-navy-900 mb-4">3-3. 価格調整・プライシング</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              特にAmazonではカートボックス獲得のために競合価格への追従が必要です。楽天でもセール時の価格変更は商品数が多いほど作業負荷が高くなります。
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              ある事業者では、価格変更作業が<strong className="text-navy-900">5人×1週間（160時間）から24時間に短縮（85%削減）</strong>されています。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">ツール名</th>
                    <th className="px-4 py-3 text-left font-medium">月額目安</th>
                    <th className="px-4 py-3 text-left font-medium">改定間隔</th>
                    <th className="px-4 py-3 text-left font-medium">対応モール</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["プライスター", "5,280円", "5分", "Amazon"],
                    ["マカド", "4,980円", "5分", "Amazon"],
                    ["Amazon自動設定", "無料", "2分", "Amazon"],
                    ["Crossma", "14,800円", "10〜20分", "Amazon→楽天・Yahoo連動"],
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

            {/* 3-4 広告運用 */}
            <h3 className="text-lg font-bold text-navy-900 mb-4">3-4. 広告運用の自動化</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Google広告、Meta広告、楽天RPP広告などの入札調整・予算配分・レポート確認を毎日手動で行うのは、大きな工数がかかります。
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              広告運用自動化ツール「Shirofune」の事例では、<strong className="text-navy-900">日次の広告管理時間が8時間から30分に削減（約94%削減）</strong>、ROAS400%改善という報告もあります。
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "入札調整・予算配分をルールベースで自動最適化",
                "複数媒体の広告レポートを自動集約",
                "成果の悪いキーワード・クリエイティブの自動停止",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* 3-5 レポート・分析 */}
            <h3 className="text-lg font-bold text-navy-900 mb-4">3-5. レポート・データ分析</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              各モールの管理画面からデータをダウンロードしてExcelで集計する作業は、時間がかかるうえにミスも発生しやすい典型的な手作業です。
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "RPAで日次・週次の売上データを自動集計・レポート化",
                "一元管理ツールのレポート機能でモール横断のダッシュボードを自動生成",
                "Googleスプレッドシート＋GASで各モールAPIからデータを自動取得（低コスト）",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* 3-6 販促・セール設定 */}
            <h3 className="text-lg font-bold text-navy-900 mb-4">3-6. 販促・セール設定</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              楽天スーパーSALE、お買い物マラソン、Amazonタイムセール、Qoo10メガ割など、イベントごとのクーポン発行・価格変更・バナー設定は大きな負荷になります。
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "自動タイムセールツールでセール開始・終了を自動反映",
                "CSV一括編集でSALE価格の自動計算と販売期間の自動設定",
                "Shopify Flowでノーコードの販促ワークフローを自動化",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* 3-7 SNS・メルマガ */}
            <h3 className="text-lg font-bold text-navy-900 mb-4">3-7. メルマガ・LINE・SNS配信</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              メルマガやLINE配信を手動で毎回作成・送信するのは工数がかかります。MA（マーケティングオートメーション）ツールを使えば、<strong className="text-navy-900">顧客の行動データ・購買履歴にもとづいた自動配信</strong>が可能です。
            </p>
            <ul className="space-y-3 mb-6">
              {[
                "購買後のフォローメール・レビュー依頼を自動送信",
                "セグメント別にパーソナライズした配信を自動化",
                "LINE公式アカウントとの連携で開封率を3〜6倍に向上",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">注意点：</strong>MAツールの導入費用は月額数万円〜数十万円と幅があり、月商数千万円規模以上の事業者に適しています。それ以下の規模では、まず新規顧客獲得への投資を優先すべきケースが多いです。
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section id="tools" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. EC自動化ツールの全体像と選び方
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              EC自動化に使われるツールは大きく4つのカテゴリに分かれます。<strong className="text-navy-900">まず一元管理ツールでカバーできる範囲を把握し、それで足りない部分にRPAやAIを組み合わせる</strong>のが基本です。
            </p>

            {/* 4-1 一元管理 */}
            <h3 className="text-lg font-bold text-navy-900 mb-4">4-1. EC一元管理ツール</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              複数モールの商品登録・在庫連動・レポートを1つの管理画面で操作できるツールです。EC自動化の第一歩として最も導入されています。
            </p>
            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">ツール</th>
                    <th className="px-4 py-3 text-left font-medium">月額目安</th>
                    <th className="px-4 py-3 text-left font-medium">特徴</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["ネクストエンジン", "14,250円〜（従量課金）", "対応モール50以上、5分間隔在庫連動"],
                    ["CROSS MALL", "要問合せ", "在庫連動・商品一括登録に強い"],
                    ["GoQSystem", "15,000円〜（定額制）", "最短1分間隔連携、受注数で料金変わらない"],
                    ["Crossma", "14,800円", "Amazon→他モール連動特化、2クリック出品"],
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
            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">料金の注意点：</strong>ネクストエンジンは従量課金のため、月間受注数が増えるほど費用が上がります（月500件で約14,250円、月3,000件で約78,000円）。GoQSystemは定額制で受注数に関わらず一定です。事業規模に合わせて選びましょう。
              </p>
            </div>

            {/* 4-2 RPA */}
            <h3 className="text-lg font-bold text-navy-900 mb-4">4-2. RPAツール</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              画面操作の自動化ツールです。一元管理ツールでカバーできない定型作業（競合価格スクレイピング、レポート自動集計など）に効果を発揮します。
            </p>
            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">ツール</th>
                    <th className="px-4 py-3 text-left font-medium">特徴</th>
                    <th className="px-4 py-3 text-left font-medium">向いているケース</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["WinActor", "純国産（NTT系）、ドラッグ&ドロップで作成可能", "日本語サポート重視、初心者"],
                    ["RoboTANGO", "直感的UI、EC特化シナリオ豊富", "EC業務特化、中小EC事業者"],
                    ["UiPath", "無料ライセンスあり、カスタマイズ性が高い", "プログラミング経験者"],
                    ["Power Automate", "Microsoft製、Office365連携に強い", "Microsoft環境の企業"],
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

            {/* 4-3 AI */}
            <h3 className="text-lg font-bold text-navy-900 mb-4">4-3. AIツール</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              商品説明文の生成、画像編集、キーワード分析など、<strong className="text-navy-900">これまで人しかできなかった「判断を伴う作業」</strong>の一部を効率化できるのがAIツールの特徴です。
            </p>
            <ul className="space-y-3 mb-6">
              {[
                "ChatGPT / Claude：商品説明文・SEOテキスト生成、施策アイデア出し",
                "Canva AI / Adobe Firefly：バナー制作、商品画像の背景除去・編集",
                "NotebookLM：社内ナレッジの蓄積・検索・活用",
                "Shirofune：広告運用のAI最適化",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-8">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">AI活用の注意点：</strong>AIが生成した文章や情報には誤り（ハルシネーション）が含まれることがあります。必ず人間の目で確認してから公開・運用してください。また、顧客データや機密情報の取り扱いには十分注意が必要です。
              </p>
            </div>

            {/* 4-4 MA */}
            <h3 className="text-lg font-bold text-navy-900 mb-4">4-4. マーケティングオートメーション（MA）</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              顧客の行動データにもとづき、メール・LINE・SMSなどを自動配信するツールです。LTV向上やリピート施策の自動化に効果がありますが、導入コストが高いため事業規模との適合が重要です。
            </p>
            <ul className="space-y-3 mb-6">
              {[
                "アクションリンク：EC通販特化型CRM/MA、メール・LINE・SMS横断配信",
                "Klaviyo：メールセグメント配信・パーソナライズに強い",
                "Omnisend：オムニチャネルメッセージ自動化",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Section 5 */}
          <section id="steps" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. 失敗しないEC自動化の5ステップ
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              EC自動化を成功させるには、<strong className="text-navy-900">「小さく始めて、段階的に広げる」</strong>アプローチが鉄則です。以下の5ステップで進めましょう。
            </p>

            {[
              {
                num: "1",
                title: "業務の棚卸し ─ 現状を可視化する",
                body: "まず、すべてのEC業務を一覧にします。「誰が」「何を」「どの頻度で」「何時間かけて」行っているかを洗い出すことで、自動化の候補が明確になります。",
                detail: "「やっていること」だけでなく「やるべきなのにできていないこと」（分析、改善、テストなど）も書き出しておくと、自動化後に時間を割くべき業務が見えてきます。",
              },
              {
                num: "2",
                title: "業務の標準化 ─ 手順を整理・言語化する",
                body: "棚卸しした業務のうち、定型的なものから手順書（SOP）を作成します。ECRSの原則で「そもそもこの作業は必要か？」から見直し、不要な業務は排除し、残った業務の手順を統一します。",
                detail: "この段階で「ツールなしでも効率化できる部分」が見つかることが多いです。手順書が整っていれば、ツール導入時の設定もスムーズになります。",
              },
              {
                num: "3",
                title: "自動化対象の優先順位づけ",
                body: "「インパクト」「実行の容易さ」「発生頻度」「属人化度」の4軸で各業務を評価し、最初に自動化する業務を1つ選びます。",
                detail: "おすすめは在庫連動か商品登録の一括化です。効果が見えやすく導入ハードルが低いため、社内の自動化推進への理解も得やすくなります。",
              },
              {
                num: "4",
                title: "小さく1つの業務から導入する",
                body: "選んだ1つの業務に絞ってツールを導入し、効果を測定します。自動化前後の作業時間・エラー率・コストを比較し、成功事例を社内で共有しましょう。",
                detail: "「小さく始める」ことで、導入のリスクを最小限に抑えつつ、社内の自動化への抵抗感を減らすことができます。",
              },
              {
                num: "5",
                title: "効果測定と段階的拡大",
                body: "効果が確認できたら、次の業務へ横展開していきます。",
                detail: "段階的な拡大モデルとして、第1段階：定型業務の自動化（商品登録・在庫管理・レポート）、第2段階：マーケティング業務の自動化（メルマガ・広告運用・価格調整）、第3段階：分析・予測の自動化（需要予測・売上予測・顧客分析）という順番が推奨されます。",
              },
            ].map((item) => (
              <div key={item.num} className="mb-10">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-accent text-white text-sm font-bold w-7 h-7 rounded-full flex items-center justify-center shrink-0">{item.num}</span>
                  <h3 className="text-base font-bold text-navy-900">{item.title}</h3>
                </div>
                <p className="text-gray-700 leading-relaxed ml-10 mb-2">{item.body}</p>
                <p className="text-gray-700 leading-relaxed ml-10">{item.detail}</p>
              </div>
            ))}
          </section>

          {/* Section 6 */}
          <section id="priority" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. どこから自動化すべき？優先順位の決め方
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              <strong className="text-navy-900">「変動の少ない業務から自動化を始める」</strong>のが鉄則です。業務プロセスが頻繁に変わるものはRPA等の再設定が必要になるため、まずは手順が安定している業務から着手しましょう。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">自動化しやすい業務の5つの特徴</h3>
            <ul className="space-y-3 mb-8">
              {[
                "毎日・毎週発生するルーティン作業",
                "ルールが明確で、判断が不要",
                "作業量が多く、時間がかかっている",
                "ミスが発生しやすい（手入力、転記作業）",
                "手順が安定しており、変動が少ない",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="text-lg font-bold text-navy-900 mb-4">業務別の優先度マップ</h3>
            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">優先度</th>
                    <th className="px-4 py-3 text-left font-medium">業務</th>
                    <th className="px-4 py-3 text-left font-medium">理由</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["高", "在庫連動", "売り越し防止＝直接的な損失回避。ツール導入が比較的容易"],
                    ["高", "商品登録・更新の一括化", "作業時間の大幅削減が見込める（月40時間→5時間の事例あり）"],
                    ["中〜高", "レポート・データ集計", "毎日の定型作業。RPAで比較的簡単に自動化可能"],
                    ["中", "価格調整", "特にAmazon出品者は競争力維持に必須"],
                    ["中", "セール・販促設定", "イベント前の工数削減。繰り返し設定で効果大"],
                    ["中", "広告運用", "大幅効率化可能だが、一定の広告予算が前提"],
                    ["低〜中", "メルマガ・LINE配信", "MA導入は月商規模による。小規模なら手動でも可"],
                  ].map((row) => (
                    <tr key={row[1]} className="border-t border-gray-200">
                      {row.map((cell, i) => (
                        <td key={i} className="px-4 py-3 text-gray-700">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">最初の1つは「在庫連動」か「商品登録の一括化」がおすすめです。</strong>どちらも効果が見えやすく、一元管理ツールの導入だけで実現できるため、自動化の成功体験を得やすい領域です。
              </p>
            </div>
          </section>

          {/* Section 7 */}
          <section id="roi" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. 月商規模別・自動化投資の考え方
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              EC自動化への投資は、<strong className="text-navy-900">月商規模によって最適なアプローチが大きく異なります</strong>。規模に合わないツールを選ぶと、費用対効果が悪化するだけでなく、運用負荷が増える原因にもなります。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">月商規模</th>
                    <th className="px-4 py-3 text-left font-medium">推奨アクション</th>
                    <th className="px-4 py-3 text-left font-medium">投資の目安</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["1,000万円以上", "自動化投資の優先度：高。一元管理＋RPA＋広告自動化の組み合わせ", "月額5〜15万円"],
                    ["300万〜1,000万円", "自動化の最適タイミング。まず一元管理ツールから", "月額1.5〜5万円"],
                    ["300万円未満", "無料ツール・AI活用から段階的に。ツールコストが利益を圧迫しないよう注意", "月額0〜1.5万円"],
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

            <h3 className="text-lg font-bold text-navy-900 mb-4">自動化で得られる効果の目安</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              実際の導入事例から、以下のような効果が報告されています。
            </p>
            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">業務</th>
                    <th className="px-4 py-3 text-left font-medium">Before</th>
                    <th className="px-4 py-3 text-left font-medium">After</th>
                    <th className="px-4 py-3 text-left font-medium">削減率</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["商品登録", "月40時間", "月5時間", "87.5%"],
                    ["価格変更", "160時間（5人×1週間）", "24時間", "85%"],
                    ["広告運用管理", "日次8時間", "日次30分", "94%"],
                    ["広告運用全体", "─", "─", "月間最大92%削減"],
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

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">自動化で浮いた時間をどう使うかが、本当の勝負どころです。</strong>削減した工数を分析・改善・新規施策のテストに充てることで、自動化は単なるコスト削減ではなく、売上拡大のための投資になります。
              </p>
            </div>
          </section>

          {/* Section 8: まとめ */}
          <section id="summary" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              8. まとめ
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              EC自動化は、ツールの導入がゴールではありません。<strong className="text-navy-900">業務の棚卸し → 標準化 → 小さく自動化 → 段階的拡大</strong>という順番で進めることが、失敗しない唯一の方法です。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "自動化の前提",
                    value: "「標準化してから自動化する」の順番を守る",
                  },
                  {
                    label: "最初に取り組む領域",
                    value: "在庫連動か商品登録の一括化がおすすめ",
                  },
                  {
                    label: "ツール選定の基本",
                    value: "一元管理ツール→RPA→AI→MAの順番で検討する",
                  },
                  {
                    label: "進め方",
                    value: "小さく1つから始めて、効果測定しながら段階的に拡大",
                  },
                  {
                    label: "注意すべき線引き",
                    value: "「自動化する部分」と「人が判断する部分」を事前に設計する",
                  },
                  {
                    label: "自動化の本質",
                    value: "浮いた時間を分析・改善に充て、売上拡大につなげる",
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
