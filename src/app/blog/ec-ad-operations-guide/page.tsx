import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "EC広告運用の型を作る｜RPP・TDA・スポンサー広告で成果を出すKPI設計と週次改善",
  description:
    "楽天RPP・TDA、Amazonスポンサープロダクト、Yahoo!ストアマッチなどEC広告の媒体別特徴と、ROAS改善につなげるKPI設計・週次PDCA・予算配分・クリエイティブ運用の型を実務レベルで解説します。",
  keywords: [
    "EC 広告運用",
    "楽天RPP 運用",
    "楽天TDA",
    "Amazon スポンサープロダクト",
    "ROAS 改善",
    "EC 週次レポート",
  ],
  openGraph: {
    title:
      "EC広告運用の型を作る｜RPP・TDA・スポンサー広告で成果を出すKPI設計と週次改善",
    description:
      "楽天RPP・TDA、Amazonスポンサー広告のKPI設計、週次PDCA、予算配分、クリエイティブ運用まで。EC広告運用を属人化させない型を解説。",
    type: "article",
    publishedTime: "2026-04-13",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "EC広告運用の型を作る｜RPP・TDA・スポンサー広告で成果を出すKPI設計と週次改善",
  datePublished: "2026-04-13",
  dateModified: "2026-04-13",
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
    "EC広告運用を属人化させない型化の方法を解説。楽天RPP・TDA、Amazonスポンサー広告のKPI設計、週次レポートフォーマット、改善サイクルを紹介。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/ec-ad-operations-guide",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "EC広告で最初に追うべきKPIは何ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ROASだけを追うのは危険です。広告経由売上・CVR・CPC・消化率・新規比率の5指標をセットで見ることで、「ROASは良いのに全体売上が伸びない」「短期CVは取れているがブランドが痩せる」といった落とし穴を避けられます。",
      },
    },
    {
      "@type": "Question",
      name: "楽天RPPとTDAはどう使い分けるべきですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "RPPは検索連動で「顕在層の刈り取り」、TDAはバナーで「潜在層の認知・指名流入」の役割が基本です。売れ筋はRPPを厚く、新商品・セール告知・ブランドリフト目的ならTDAを組み合わせるのが定石です。",
      },
    },
    {
      "@type": "Question",
      name: "広告運用の週次レポートには何を載せるべきですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "主要KPIの前週比・先月同週比、キャンペーン別ROAS、売れ筋SKUへの寄与度、予算消化ペース、次週のアクションの5ブロックが基本構成です。数字の羅列ではなく「何を直したか」「次に何をするか」まで含めるのがポイントです。",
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
              広告運用・ROAS改善
            </span>
            <time dateTime="2026-04-13" className="text-gray-400">
              2026.04.13
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            EC広告運用の型を作る｜
            <br className="hidden md:inline" />
            RPP・TDA・スポンサー広告で成果を出すKPI設計と週次改善
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            「広告担当が変わったら、ROASが急に落ちた」「毎週レポートを作っているのに、改善アクションに繋がらない」「RPPとTDAをなんとなく回しているが、役割分担が曖昧」——EC広告運用の現場で、ほぼ全ての事業者が通る悩みです。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            本記事では、楽天RPP・TDA、Amazonスポンサー広告、Yahoo!ストアマッチなどを横断的に運用するための<strong className="text-navy-900">「属人化しない広告運用の型」</strong>を、KPI設計・週次PDCA・予算配分・クリエイティブ運用・AI活用の5軸で解説します。そのまま使える週次レポートの項目構成も紹介します。
          </p>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#why" className="hover:text-accent transition-colors">1. EC広告運用が属人化する3つの根本原因</a></li>
              <li><a href="#media" className="hover:text-accent transition-colors">2. 媒体別の特徴と使い分け｜RPP・TDA・SP・SB・SD</a></li>
              <li><a href="#kpi" className="hover:text-accent transition-colors">3. KPI設計｜ROASだけ追うと必ず失敗する理由</a></li>
              <li><a href="#weekly" className="hover:text-accent transition-colors">4. 【テンプレ】週次レポートと週次PDCAの回し方</a></li>
              <li><a href="#budget" className="hover:text-accent transition-colors">5. 予算配分と入札ルールの型化</a></li>
              <li><a href="#creative" className="hover:text-accent transition-colors">6. クリエイティブ運用｜量と質を両立させる仕組み</a></li>
              <li><a href="#ai" className="hover:text-accent transition-colors">7. AI・自動化で広告運用を加速する方法</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">8. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="why" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. EC広告運用が属人化する3つの根本原因
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              EC広告運用は、モールの中でも特に<strong className="text-navy-900">「ベテラン頼み」になりやすい領域</strong>です。なぜ属人化してしまうのか。原因は大きく3つあります。
            </p>

            {[
              {
                num: "1",
                title: "判断基準が言語化されていない",
                body: "「ROASが下がったときに入札を下げるのか、クリエイティブを変えるのか」「セール期は予算を増やすのか、日常は抑えるのか」といった判断が、担当者の経験と勘に依存しています。担当が変われば判断の癖も変わり、成果がぶれます。",
              },
              {
                num: "2",
                title: "レポートが「作って終わり」になっている",
                body: "週次レポートの目的は経営層の報告ではなく、「来週何を直すか」を決めることです。レポートにアクションが書かれていない時点で、改善サイクルは回っていません。",
              },
              {
                num: "3",
                title: "媒体特性の理解が個人差すぎる",
                body: "RPP・TDA・スポンサープロダクト・スポンサーブランド・DSP。それぞれの役割と使い分けが社内で共有されておらず、担当者が独自の感覚で回しています。",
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
                属人化の根は、<Link href="/blog/ec-personalization-problem" className="text-accent font-medium underline">EC運営全体の属人化</Link>と同じ構造です。判断基準とアクションを言語化できれば、新人でも同じ水準で広告を回せます。
              </p>
            </div>
          </section>

          {/* Section 2 */}
          <section id="media" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. 媒体別の特徴と使い分け｜RPP・TDA・SP・SB・SD
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              モール広告は媒体ごとに役割が違います。すべてを「ROASで横並び比較」しようとすると、<strong className="text-navy-900">認知・指名を作る上流の広告が必ず切られてしまう</strong>のが典型的な失敗パターンです。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">媒体</th>
                    <th className="px-4 py-3 text-left font-medium">モール</th>
                    <th className="px-4 py-3 text-left font-medium">主な役割</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["RPP（検索連動）", "楽天市場", "顕在層の刈り取り・売上の主軸"],
                    ["TDA（ディスプレイ）", "楽天市場", "認知・指名作り・セール告知"],
                    ["クーポンアドバンス", "楽天市場", "新規獲得・CVR補助"],
                    ["スポンサープロダクト（SP）", "Amazon", "検索キーワードからの刈り取り"],
                    ["スポンサーブランド（SB）", "Amazon", "ブランド想起・ポートフォリオ露出"],
                    ["スポンサーディスプレイ（SD）", "Amazon", "リマーケ・類似商品からの奪取"],
                    ["ストアマッチ", "Yahoo!ショッピング", "検索連動・ストア指名流入強化"],
                    ["メガ割バナー", "Qoo10", "大型セール時の認知拡大"],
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

            <h3 className="text-lg font-bold text-navy-900 mb-4">使い分けの基本ロジック</h3>

            {[
              {
                num: "1",
                title: "売上の柱は「検索連動×売れ筋」",
                body: "RPP・SP・ストアマッチを、既に売れているSKUに厚く配分します。ここで「安定した売上基盤」を作らない限り、他の媒体の投資効果も検証できません。",
              },
              {
                num: "2",
                title: "新規・認知は「ディスプレイ系」で分けて測る",
                body: "TDA・SB・SDは、短期ROASでは勝てません。指名検索数・ブランド認知・新規顧客比率など、別のKPIで効果を見ます。",
              },
              {
                num: "3",
                title: "セール期は媒体構成を変える",
                body: "スーパーSALE・お買い物マラソン・プライムデーなどのピーク期は、通常期とはまったく別の設計にします。媒体ミックス・入札上限・クリエイティブを事前に「イベント用パッケージ」として準備しておくのが定石です。",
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

          {/* Section 3 */}
          <section id="kpi" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. KPI設計｜ROASだけ追うと必ず失敗する理由
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              EC広告運用で最も多い失敗が、<strong className="text-navy-900">ROAS一本槍の運用</strong>です。ROASは「広告経由の売上効率」しか見ていないため、次のような落とし穴にはまります。
            </p>

            <ul className="space-y-3 mb-8">
              {[
                "ROASを追い求めた結果、既存指名顧客への広告ばかり回ってしまい、新規顧客が伸びない",
                "短期ROAS重視で入札を絞りすぎて、全体の売上シェアを競合に奪われる",
                "認知系の広告を切った結果、検索ボリューム自体が細り、3ヶ月後に急減速する",
                "ROASだけ報告されるため、経営判断が「投資」から「コスト削減」に傾く",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✗</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="text-lg font-bold text-navy-900 mb-4">見るべき5つの基本KPI</h3>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">KPI</th>
                    <th className="px-4 py-3 text-left font-medium">役割</th>
                    <th className="px-4 py-3 text-left font-medium">異常値のサイン</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["広告経由売上", "広告投資の絶対額が伸びているか", "売上横ばいでROASだけ改善は黄信号"],
                    ["ROAS", "広告投資の効率", "目標±20%を超えたら原因特定が必要"],
                    ["CVR", "クリック後の購入率", "ページ要因か訴求要因かを分けて見る"],
                    ["CPC", "入札競争と訴求力のバランス", "急騰時はキーワード純度を疑う"],
                    ["新規購入比率", "広告経由のうち新規顧客の割合", "下がり続けると将来の売上が痩せる"],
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
                <strong className="text-navy-900">KPIの定義は社内で1本に統一すること</strong>。RMS・セラーセントラルそれぞれでROASの算出ロジックが微妙に違うため、レポート横断で混乱します。KPIの定義書を必ず1枚作り、全員が同じ定義で話すようにしましょう。
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section id="weekly" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. 【テンプレ】週次レポートと週次PDCAの回し方
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              広告運用の改善速度は、<strong className="text-navy-900">「週次レポートの質」で9割決まります</strong>。数字の羅列ではなく、「来週何を変えるか」が書かれているレポートこそが成果を生みます。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">週次レポートの標準構成</h3>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">ブロック</th>
                    <th className="px-4 py-3 text-left font-medium">内容</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["①サマリ", "今週のハイライト3行＋信号機（青／黄／赤）"],
                    ["②主要KPI", "広告経由売上・ROAS・CVR・CPC・新規比率の前週比と先月同週比"],
                    ["③キャンペーン別", "ROAS・消化率・寄与売上のランキング、特異点のハイライト"],
                    ["④商品別の寄与", "売上TOP10と、広告が効いているSKU／効いていないSKUの差分"],
                    ["⑤今週やったこと", "入札変更・クリエイティブ差し替え・予算調整の履歴"],
                    ["⑥来週のアクション", "優先度つきで3〜5個。「なぜ」「いつまでに」「誰が」を必ず書く"],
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

            <h3 className="text-lg font-bold text-navy-900 mb-4">週次PDCAミーティングの進め方</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              レポートを書いて終わりにせず、<strong className="text-navy-900">30分で回せる週次ミーティング</strong>の型を作ります。所要時間の配分が重要です。
            </p>

            <div className="bg-gray-900 text-gray-100 rounded-xl p-6 mb-6 text-sm leading-relaxed font-mono overflow-x-auto">
              <p className="text-gray-400 mb-2"># 週次ミーティングのタイムボックス例</p>
              <p>0-5分   : 信号機の共有（悪い方から話す）</p>
              <p>5-15分  : 赤信号の原因仮説と打ち手</p>
              <p>15-25分 : 次週アクションの確定（担当・期限）</p>
              <p>25-30分 : 来週以降に持ち越す論点のメモ</p>
            </div>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                週次レポートの書式は、一度<Link href="/blog/ec-standardization-guide" className="text-accent font-medium underline">運用ルールとして標準化</Link>しておくことで、担当者が変わってもレポート品質が落ちません。テンプレート化まで含めて「広告運用のSOP」です。
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section id="budget" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. 予算配分と入札ルールの型化
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              予算と入札の判断が属人化していると、担当者の交代で成果がブレます。<strong className="text-navy-900">If-Then形式で意思決定のロジックを言語化</strong>しておきましょう。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">予算配分の3層モデル</h3>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">層</th>
                    <th className="px-4 py-3 text-left font-medium">目的</th>
                    <th className="px-4 py-3 text-left font-medium">目安配分</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["①売上基盤", "売れ筋SKU×検索連動で安定売上", "総広告費の60%"],
                    ["②成長投資", "新商品・新規キーワード・新媒体の開拓", "25%"],
                    ["③認知・ブランド", "ディスプレイ・指名強化・想起作り", "15%"],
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

            <h3 className="text-lg font-bold text-navy-900 mb-4">入札判断のIf-Thenルール例</h3>

            <div className="bg-gray-900 text-gray-100 rounded-xl p-6 mb-6 text-sm leading-relaxed font-mono overflow-x-auto">
              <p>If ROAS &lt; 目標×70% が2週連続 → 入札を20%下げる</p>
              <p>If ROAS &gt; 目標×130% かつ消化率90%超 → 入札を10%上げる</p>
              <p>If CPCが先月比1.5倍 → キーワード純度・競合出稿を確認</p>
              <p>If CVR &lt; カテゴリ平均 → 商品ページ改善を優先（入札で解決しない）</p>
            </div>

            <p className="text-gray-700 leading-relaxed">
              ルール化の目的は「全自動化」ではなく、<strong className="text-navy-900">「判断の8割を自動化し、2割の例外に集中できる状態」</strong>を作ることです。残りの2割でベテランの価値が活きます。
            </p>
          </section>

          {/* Section 6 */}
          <section id="creative" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. クリエイティブ運用｜量と質を両立させる仕組み
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              広告運用の伸び代の大半は、実は<strong className="text-navy-900">クリエイティブ側</strong>にあります。入札・予算の最適化には上限がありますが、クリエイティブの改善には天井がありません。
            </p>

            {[
              {
                num: "1",
                title: "訴求軸を3〜5本に言語化する",
                body: "商品ごとに「価格訴求」「品質訴求」「用途訴求」「比較訴求」などの軸を明文化します。担当者が変わっても、同じ軸で案出しできる状態を作ります。",
              },
              {
                num: "2",
                title: "A/Bテストの母集団を最低10パターン確保する",
                body: "3〜4本しか用意しないと、勝ちパターンが偶然なのか再現性があるのか判断できません。AIを活用してコピーを10本以上量産するのが現代の最低ラインです。",
              },
              {
                num: "3",
                title: "素材バンクをSKU単位で構築する",
                body: "商品画像・訴求コピー・レビュー抜粋・使用シーン写真を、SKUごとに整理しておきます。新しいバナーを作るたびに素材探しから始める運用は、スピードが出ません。",
              },
              {
                num: "4",
                title: "勝ちクリエイティブを横展開する仕組みを持つ",
                body: "あるSKUで勝ったコピー・構図を、同カテゴリの他SKUに転用するプロセスをルール化します。勝ちパターンの社内共有が広告成果を底上げします。",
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
                クリエイティブの素材管理は、<Link href="/blog/ec-product-master-guide" className="text-accent font-medium underline">商品マスター</Link>とセットで設計すると運用が激変します。SKUに紐づいて素材が引ける状態まで作り込みましょう。
              </p>
            </div>
          </section>

          {/* Section 7 */}
          <section id="ai" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. AI・自動化で広告運用を加速する方法
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              広告運用は、AI・自動化の効果が最も大きく出る領域の一つです。使いどころを3つに絞ります。
            </p>

            {[
              {
                num: "1",
                title: "レポート作成の自動化",
                body: "管理画面のCSVをChatGPT（Advanced Data Analysis）に読み込ませ、週次レポートの①サマリ〜④商品別寄与の部分を自動生成します。担当者は⑤⑥の「やったこと／来週のアクション」に集中できます。",
              },
              {
                num: "2",
                title: "クリエイティブ案の量産",
                body: "訴求軸と文字数制約、ターゲット像をプロンプトに入れて、広告コピーを30案一気に出させます。人が全部考えるより、AI案を叩き台にして人が選ぶ方が圧倒的に速くかつ多様になります。",
              },
              {
                num: "3",
                title: "異常検知アラート",
                body: "ROASやCPCの急変を検知してSlack・メールに通知する仕組みを作ります。GASやZapier、最近はAIエージェント型ツールで軽量に実装できます。「毎朝RMSを開いて確認する」作業が不要になります。",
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
                具体的なプロンプト例やNotebookLMの活用パターンは、<Link href="/blog/ec-ai-utilization-guide" className="text-accent font-medium underline">EC運営でAIを活用する方法</Link>で詳しく解説しています。広告運用はAI効果が見えやすい領域なので、最初の成功体験を作る候補として非常に有力です。
              </p>
            </div>
          </section>

          {/* Section 8 */}
          <section id="summary" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              8. まとめ
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              EC広告運用で成果を出し続けるチームは、<strong className="text-navy-900">「判断基準・レポート・媒体構成・クリエイティブ・AI活用」の5つを型として言語化</strong>しています。担当者個人の才能ではなく、チームの仕組みで勝つ運用に移行できれば、担当者が変わっても成果は落ちません。まずは週次レポートのフォーマット統一から始めるのが最短ルートです。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "属人化の根本",
                    value: "判断基準・レポート・媒体理解の3つが未言語化",
                  },
                  {
                    label: "媒体の使い分け",
                    value: "検索連動＝売上基盤／ディスプレイ＝認知・指名",
                  },
                  {
                    label: "KPI設計",
                    value: "ROAS一本槍ではなく5指標セットで判断する",
                  },
                  {
                    label: "週次レポート",
                    value: "数字の羅列ではなく『来週のアクション』を必ず書く",
                  },
                  {
                    label: "予算配分",
                    value: "売上基盤60：成長投資25：認知15の3層モデル",
                  },
                  {
                    label: "AI活用",
                    value: "レポート自動化・コピー量産・異常検知の3用途",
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
                  slug: "ec-ai-utilization-guide",
                  title: "EC運営でAIを活用する方法｜ChatGPT・NotebookLMの実践ガイド",
                },
                {
                  slug: "ec-product-master-guide",
                  title: "EC商品マスターの作り方｜モール横断運営を支える商品情報一元管理の実践ガイド",
                },
                {
                  slug: "ec-standardization-guide",
                  title: "EC運用ルールを標準化するには？属人化を防ぐ仕組みの作り方",
                },
                {
                  slug: "ec-handover-guide",
                  title: "EC担当者の引き継ぎで成果が落ちる原因とは？失敗しない実践6ステップ",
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
