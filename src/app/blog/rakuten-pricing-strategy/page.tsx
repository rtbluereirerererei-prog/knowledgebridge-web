import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "楽天の値付け・価格戦略の決め方｜安易な値下げに頼らず利益と転換率を両立する手順",
  description:
    "楽天での値付け・価格戦略の決め方を、利益を削る安易な値下げの罠から「実質値引き」の設計（ポイント・クーポン・同梱・送料での総額の納得感）まで実務目線で解説。価格と転換率の関係、競合価格の見方、値上げの考え方、今日できる価格の見直し手順とチェックリストまで、楽天運営支援の現場の視点で整理します。",
  keywords: [
    "楽天 値付け",
    "楽天 価格戦略",
    "楽天 値下げ",
    "楽天 実質値引き",
    "楽天 価格 転換率",
    "楽天 値上げ",
  ],
  openGraph: {
    title: "楽天の値付け・価格戦略の決め方｜安易な値下げに頼らず利益と転換率を両立する手順",
    description:
      "楽天での値付け・価格戦略を、安易な値下げの罠から「実質値引き」の設計、価格と転換率の関係、競合価格の見方、値上げの考え方、今日できる見直し手順まで、現場目線で解説します。",
    type: "article",
    publishedTime: "2026-05-10",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://knowledge-bridge.co.jp/blog/rakuten-pricing-strategy",
  headline:
    "楽天の値付け・価格戦略の決め方｜安易な値下げに頼らず利益と転換率を両立する手順",
  datePublished: "2026-05-10",
  dateModified: "2026-05-10",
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
    "楽天での値付け・価格戦略の決め方を、利益を削る安易な値下げの罠から「実質値引き」の設計（ポイント・クーポン・同梱・送料での総額の納得感）まで実務目線で解説。価格と転換率の関係、競合価格の見方、値上げの考え方、今日できる価格の見直し手順とチェックリストまで、楽天運営支援の現場の視点で整理します。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/rakuten-pricing-strategy",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "楽天で値下げすれば売れるようになりますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "値下げで一時的に売れることはありますが、利益を削るうえに「下げ続けないと売れない体質」になりやすく、根本的な解決にはなりにくいです。安易に表示価格を下げる前に、まずは商品ページで価値が伝わっているか、ポイントやクーポンなど「総額での納得感」をつくる余地がないかを確認することをおすすめします。値下げは、転換率が上がらない理由を価格以外で潰したうえで、最後に検討する打ち手と考えると失敗しにくくなります。",
      },
    },
    {
      "@type": "Question",
      name: "「実質値引き」とは何ですか。表示価格を下げるのと何が違いますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "実質値引きとは、表示価格そのものは下げずに、ポイント還元・クーポン・送料込み・同梱（おまけやセット）などで、お客様が感じる「総額の納得感」を高める設計のことです。表示価格を恒常的に下げると基準価格が下がり、利益も将来の値付けの自由度も削られます。一方で実質値引きは、期間や条件を区切って打てるため、利益を守りながら買う理由をつくりやすいのが違いです。ただし楽天のポイントやクーポンの仕様・上限は変わることがあるため、最新の条件はRMSの管理画面とヘルプで必ずご確認ください。",
      },
    },
    {
      "@type": "Question",
      name: "競合の価格はどう見て、どこまで合わせればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "競合価格は「表示価格だけ」で比べないことが大切です。ポイント還元やクーポン、送料を含めた総額（実質負担）で見ると、見え方が変わることが多くあります。そのうえで、自店の価値（品質・保証・レビュー・同梱など）で説明できる差であれば、無理に最安へ合わせる必要はありません。価格を合わせるかどうかは「合わせないと選ばれない理由が価格しかないか」を基準に判断すると、消耗戦に巻き込まれにくくなります。",
      },
    },
    {
      "@type": "Question",
      name: "値上げをしたら売れなくなりませんか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "値上げが必ず売上を落とすとは限りません。値上げと同時に「なぜその価格なのか」が伝わる商品ページ・レビュー・保証などの価値づくりを行えば、転換率を大きく落とさずに利益を改善できることがあります。コストや採算が合っていない状態を値下げ競争で耐え続けるより、価値を磨いて適正な価格に整えるほうが、長期では店舗の体力を保てます。値上げは一気に大きく動かさず、対象商品や時期を区切って反応を見ながら進めると安全です。",
      },
    },
    {
      "@type": "Question",
      name: "価格を見直しても転換率が上がりません。ほかに何を見ればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "価格を整えても転換率が上がらない場合、原因は価格ではなく「アクセスはあるのに売れない（ページや導線）」「そもそもアクセスが足りない」など別の場所にあることが多いです。アクセスはあるのに売れない場合は楽天でアクセスはあるのに売れない原因の記事を、カートに入れたのに買われない離脱が多い場合はカゴ落ち対策の記事を参照してください。価格は売上を決める一要素であり、価格以外のボトルネックを切り分けてから手を入れると、無駄な値下げを避けられます。",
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
              売上改善・数値分析
            </span>
            <time dateTime="2026-05-10" className="text-gray-400">
              2026.05.10
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            楽天の値付け・価格戦略の決め方｜
            <br className="hidden md:inline" />
            安易な値下げに頼らず、利益と転換率を両立する手順
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            楽天で売れないとき、最初に手が伸びるのが「値下げ」です。しかし結論として、<strong className="text-navy-900">安易な値下げは利益を削るだけで、売れない理由の多くは価格そのものではありません</strong>。値付けで本当に効くのは、表示価格を下げることではなく「総額の納得感」をどう設計するかです。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            本記事では、<strong className="text-navy-900">楽天での値付けの基本、安易な値下げの罠、ポイント・クーポン・同梱・送料を使った「実質値引き」の設計、価格と転換率の関係、競合価格の見方、値上げの考え方、そして今日できる価格の見直し手順</strong>までを、楽天運営支援の現場目線で整理します。本記事は「価格の決め方・見せ方」に絞っています。
          </p>

          {/* What you'll learn box */}
          <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">この記事でわかること</p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>・楽天での値付けの基本（誰のための価格かを決める）</li>
              <li>・安易な値下げが利益と店舗体質を削る理由</li>
              <li>・ポイント・クーポン・同梱・送料での「実質値引き」の設計</li>
              <li>・価格と転換率の関係、競合価格の正しい見方</li>
              <li>・値上げの考え方と、今日できる価格の見直し手順（チェックリスト付き）</li>
            </ul>
          </div>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#basic" className="hover:text-accent transition-colors">1. 楽天での値付けの基本</a></li>
              <li><a href="#trap" className="hover:text-accent transition-colors">2. 安易な値下げの罠（利益を削る）</a></li>
              <li><a href="#real-discount" className="hover:text-accent transition-colors">3. 「実質値引き」の設計（総額の納得感）</a></li>
              <li><a href="#cvr" className="hover:text-accent transition-colors">4. 価格と転換率の関係</a></li>
              <li><a href="#competitor" className="hover:text-accent transition-colors">5. 競合価格の見方（値引き・ポイント訴求の傾向）</a></li>
              <li><a href="#price-up" className="hover:text-accent transition-colors">6. 値上げの考え方</a></li>
              <li><a href="#today" className="hover:text-accent transition-colors">7. 今日できる価格の見直し（手順とチェックリスト）</a></li>
              <li><a href="#know-how" className="hover:text-accent transition-colors">8. 当社が現場で大切にしている価格設計の勘所</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">9. よくある質問（FAQ）</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">10. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="basic" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. 楽天での値付けの基本
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、楽天での値付けは<strong className="text-navy-900">「最安を目指す」のではなく「誰に・どんな価値で・いくらなら納得して買ってもらえるか」から決める</strong>のが基本です。価格は売上を決める一要素であって、安ければ売れるわけではありません。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              第一原理に立ち返ると、お客様が払うのは「金額」そのものではなく「金額に見合う価値があるか」の判断です。つまり値付けとは、価格という数字を決める作業ではなく、<strong className="text-navy-900">価格と価値のつり合いを設計する作業</strong>だと考えると、打ち手がぶれにくくなります。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              値付けを考える前に、まず次の3点を整理しておくことをおすすめします。
            </p>
            <ul className="space-y-3 mb-6">
              {[
                "コスト（仕入れ・送料・手数料・広告費まで含めた、その価格で本当に利益が残るか）",
                "価値（品質・保証・レビュー・同梱・ブランドなど、お客様が価格以外に受け取るもの）",
                "競合（同じカテゴリの相場と、自店が価格で戦うのか価値で戦うのか）",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-700 leading-relaxed">
              この3点のうち、多くの店舗が見落としがちなのが「コストに広告費や手数料まで含める」ことです。表示価格だけ見て利益が出ているつもりでも、広告費を引くと赤字、ということは珍しくありません。値付けは、<strong className="text-navy-900">利益が残る下限を先に把握してから</strong>始めるのが鉄則です。
            </p>
          </section>

          {/* Section 2 */}
          <section id="trap" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. 安易な値下げの罠（利益を削る）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、<strong className="text-navy-900">安易な値下げは「一時的に売れて、利益と将来の自由度を失う」最も危険な打ち手</strong>です。売れないとき真っ先に値下げに手が伸びますが、その前に立ち止まる価値があります。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              値下げが危険なのは、効果が一時的なわりに、後から取り返しにくい副作用を残すからです。具体的には次のような罠があります。
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "利益が一気に薄くなる（値下げ分はそのまま粗利から消える。同じ利益を取り戻すには、値下げ前より多く売る必要がある）",
                "下げ続けないと売れない体質になる（一度下げた価格は戻しにくく、セール時しか動かない店舗になりやすい）",
                "ブランドと価値の印象が下がる（「安い理由があるのでは」と疑われ、高単価ほどダメージが大きい）",
                "価格以外の本当の原因を見逃す（売れない原因がページや集客にあるのに、値下げで一時的に隠してしまう）",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                判断の目安はシンプルです。<strong className="text-navy-900">「値下げしないと選ばれない理由が、本当に価格だけか？」</strong>を先に問うこと。価格以外（見せ方・信頼・総額の納得感）で解ける余地があるなら、表示価格を恒常的に下げるのは最後の手段です。
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section id="real-discount" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. 「実質値引き」の設計（総額の納得感）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、利益を守りながら買う理由をつくるなら、表示価格を下げるのではなく<strong className="text-navy-900">ポイント・クーポン・同梱・送料で「総額の納得感」を高める“実質値引き”</strong>を設計します。お客様が見ているのは表示価格だけでなく、最終的な実質負担だからです。
            </p>

            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※楽天のポイント還元・クーポン・送料込み表記などの仕様・上限・適用条件は変わることがあります。本記事では普遍的な「考え方」を示します。実際に使える施策・倍率・条件は、必ずRMSの管理画面とヘルプで最新の内容をご確認ください。
              </p>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              実質値引きには、表示価格を下げる恒常値下げにはない利点があります。
            </p>
            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">手段</th>
                    <th className="px-4 py-3 text-left font-medium">何で納得感をつくるか</th>
                    <th className="px-4 py-3 text-left font-medium">向いている狙い</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["ポイント還元", "実質負担を下げつつ表示価格と基準価格は守る", "イベント期に買う理由を集中させたいとき"],
                    ["クーポン", "対象・期間・条件を区切って限定的に効かせる", "新規獲得・特定商品の後押し・カゴ落ち対策"],
                    ["同梱（おまけ・セット）", "値段を下げずに「もらえる」価値で総額の満足を上げる", "高単価で値下げしたくないとき・客単価を上げたいとき"],
                    ["送料込み", "「送料が別でかかる」心理的ハードルを外す", "総額の見え方を整え離脱を減らしたいとき"],
                  ].map((row) => (
                    <tr key={row[0]} className="border-t border-gray-200">
                      <td className="px-4 py-3 text-navy-900 font-medium">{row[0]}</td>
                      <td className="px-4 py-3 text-gray-700">{row[1]}</td>
                      <td className="px-4 py-3 text-gray-700">{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              設計のコツは、<strong className="text-navy-900">「期間と対象を区切る」「総額でお得が伝わるように見せる」「利益が残る範囲で組み合わせる」</strong>の3点です。恒常値下げと違い、実質値引きは終わりがある（戻せる）ため、利益も将来の値付けの自由度も守れます。同梱やセットは、値段を下げずに「もらえる満足」で総額の納得感を上げられるため、特に高単価商品と相性が良い打ち手です。
            </p>
            <p className="text-gray-700 leading-relaxed">
              なお、ポイントやクーポンを「いつ・どの程度」集中させるかは、イベント設計と一体で考えると効果が高まります。イベントに合わせた打ち方は<Link href="/blog/rakuten-event-strategy" className="text-accent font-medium underline">楽天イベント攻略</Link>もあわせてご覧ください。
            </p>
          </section>

          {/* Section 4 */}
          <section id="cvr" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. 価格と転換率の関係
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、<strong className="text-navy-900">価格は転換率（買われる率）に効きますが、「価格を下げれば転換率が上がる」とは限りません</strong>。転換率は価格だけでなく、ページの説得力・レビュー・信頼・総額の見え方の合算で決まるからです。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここで切り分けたいのが、「アクセスはあるのに売れない」状態です。アクセスがあるのに転換率が低いとき、原因が価格なのか、それともページや信頼にあるのかで打ち手はまったく変わります。<strong className="text-navy-900">価格を下げる前に、価格以外の理由を潰す</strong>のが、利益を守る順番です。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              転換率が上がらないとき、価格より先に見直したいのは次のような点です。
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "商品ページで「なぜこの価格か（価値）」が伝わっているか",
                "レビューや実績など、買って大丈夫だと思える材料があるか",
                "総額（送料・ポイント込み）が分かりやすく見えているか",
                "他店より高いなら、その差を説明できる価値が示せているか",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-700 leading-relaxed">
              これらを整えても転換率が上がらない場合は、原因が価格・ページの外（集客やカゴ落ち）にある可能性があります。アクセスはあるのに売れない構造的な原因は<Link href="/blog/rakuten-traffic-no-sales" className="text-accent font-medium underline">楽天でアクセスはあるのに売れない原因</Link>を、カートに入れたのに買われない離脱は<Link href="/blog/rakuten-cart-abandonment" className="text-accent font-medium underline">楽天のカゴ落ち対策</Link>をご覧ください。価格はあくまで一要素であり、ボトルネックを切り分けてから手を入れるのが効率的です。
            </p>
          </section>

          {/* Section 5 */}
          <section id="competitor" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. 競合価格の見方（値引き・ポイント訴求の傾向）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、競合価格は<strong className="text-navy-900">「表示価格」ではなく「ポイント・クーポン・送料を含めた総額（実質負担）」で比べる</strong>のが正しい見方です。表示価格だけを見て最安を追うと、消耗戦に巻き込まれます。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              楽天のランキング上位を実際に見ると、上位店舗の多くが値引きやポイントを商品名・サムネイルで訴求している傾向があります。これは「最安だから上位」なのではなく、<strong className="text-navy-900">総額のお得感を“見せ方”で伝えている</strong>店舗が選ばれている、と読むのが実態に近いと考えられます。
            </p>
            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                競合を見るときの問いは「いくらで売っているか」ではなく、<strong className="text-navy-900">「お得感をどう見せているか」「自店が価格で勝てない差を、価値で説明できるか」</strong>です。最安に合わせるのではなく、合わせない理由（価値）を持てるかで判断します。
              </p>
            </div>
            <p className="text-gray-700 leading-relaxed">
              競合の価格・訴求・レビューを定点で把握すると、自店の見せ方の弱点が見つかりやすくなります。当社では、競合上位の価格・キャンペーン・レビューの良し悪しを自社ツールで定期的に集計し、自店ページの訴求を小さく当て直し続けています。競合の見方を体系的に知りたい場合は<Link href="/blog/rakuten-sales-improvement-guide" className="text-accent font-medium underline">楽天の売上改善ガイド</Link>も参考になります。
            </p>
          </section>

          {/* Section 6 */}
          <section id="price-up" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. 値上げの考え方
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、<strong className="text-navy-900">値上げは「売れなくなる打ち手」ではなく、価値づくりとセットで行えば利益を改善できる打ち手</strong>です。コストが合わない状態を値下げ競争で耐え続けるより、適正な価格に整えるほうが、長期では店舗の体力を守れます。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              ただし、価格だけを上げると転換率が落ちます。値上げを成立させるには、<strong className="text-navy-900">「なぜその価格なのか」が伝わる土台</strong>を同時に用意することが前提です。
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "商品ページで価値（品質・成分・保証・使い方）を伝え直す",
                "レビューや実績など、価格に見合う安心材料を増やす",
                "値上げは一気に大きく動かさず、対象商品・時期を区切って反応を見る",
                "値上げと同時に同梱やセットで「総額の満足」を足し、印象の急変を和らげる",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-700 leading-relaxed">
              値上げで大切なのは「価格を上げてから様子を見る」のではなく、<strong className="text-navy-900">価値を伝える準備をしてから、区切って上げる</strong>順番です。価格と価値のつり合いを整える、という値付けの基本（第1章）がそのまま値上げにも当てはまります。
            </p>
          </section>

          {/* Section 7 */}
          <section id="today" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. 今日できる価格の見直し（手順とチェックリスト）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、価格の見直しは<strong className="text-navy-900">「下限を知る → 価格以外を潰す → 実質値引きで試す」</strong>の順で進めると、利益を削らずに改善できます。今日から、次の手順で着手できます。
            </p>

            {[
              {
                num: "1",
                title: "利益が残る「下限価格」を出す",
                body: "仕入れ・送料・楽天の各種手数料・想定広告費まで引いて、その商品で利益が残る下限を先に把握します。下限が分からないまま値下げすると、売れているのに赤字、という事態が起きます。",
              },
              {
                num: "2",
                title: "値下げ前に「価格以外」を確認する",
                body: "アクセスはあるのに売れていないなら、まずページ・レビュー・総額の見え方を見直します。価格以外で解けるなら、表示価格は触りません。値下げは原因を価格に絞り込めた後の最終手段です。",
              },
              {
                num: "3",
                title: "恒常値下げではなく「実質値引き」で試す",
                body: "下げる場合も、いきなり表示価格を恒常的に下げず、ポイント・クーポン・同梱・送料込みで期間と対象を区切って試します。戻せる打ち手で反応を見るのが、利益を守るコツです。",
              },
              {
                num: "4",
                title: "総額のお得感が「伝わる見せ方」にする",
                body: "実質値引きは、伝わらなければ効きません。商品名・サムネイル・ページ上部で総額のお得感が一目で分かるように整えます。お得にすることと、お得が伝わることは別の作業です。",
              },
              {
                num: "5",
                title: "結果を1つの数字で確認し、戻すか続けるか決める",
                body: "施策の前後で転換率と利益（粗利）をセットで見て、続けるか戻すかを決めます。売れても利益が減っていれば見直し、売れて利益も残るなら定番化、と判断軸を先に決めておきます。",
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

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm font-bold text-navy-900 mb-3">価格見直しチェックリスト</p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>□ 利益が残る下限価格を把握しているか（手数料・広告費込み）</li>
                <li>□ 売れない原因が価格だと切り分けられているか</li>
                <li>□ 恒常値下げではなく、戻せる実質値引きで試しているか</li>
                <li>□ 総額のお得感が、商品名・ページで一目で伝わるか</li>
                <li>□ 施策後に転換率と利益をセットで確認しているか</li>
              </ul>
            </div>
          </section>

          {/* Section 8 / Original + 実績 */}
          <section id="know-how" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              8. 当社が現場で大切にしている価格設計の勘所
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここからは一般論ではなく、当社が支援現場で実際に意識している、<strong className="text-navy-900">価格設計の「勘所」（定性的な考え方）</strong>です。同じ「価格を見直す」でも、どこから手をつけるかで結果は変わります。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">当社が大切にしている価格の考え方</h3>
            {[
              {
                num: "1",
                title: "値下げは「最後の手段」と決めておく",
                body: "私たちは、まず価格以外（ページ・信頼・総額の見せ方）で打てる手を出し切ります。表示価格に手をつけるのは最後です。先に下げてしまうと、本当の原因が見えなくなり、利益も戻せなくなるからです。",
              },
              {
                num: "2",
                title: "高単価ほど「下げずに納得感をつくる」",
                body: "高単価ブランドでは、安易な値下げはブランドと利益の両方を傷つけます。だから値下げではなく、ポイント・同梱・保証など「総額の納得感」を設計して買う理由をつくります。価格は守り、価値の見せ方で勝負します。",
              },
              {
                num: "3",
                title: "価格は必ず「利益」とセットで判断する",
                body: "売れた・売れないだけで価格を語りません。転換率が上がっても利益が減っていれば失敗です。施策の前後で転換率と粗利を必ずセットで見て、続けるか戻すかを数字で決めます。",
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

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg my-8">
              <p className="font-bold text-navy-900 mb-2">支援実績から（実際の現場より）</p>
              <p className="text-gray-700 leading-relaxed mb-3">
                ある高単価ブランドの店舗を支援した際、アクセスは前年比で大きく伸びているのに、それが売上に変わっていない状態でした。安易に値下げをすればブランドと利益を損なうと判断し、表示価格は据え置いたまま、ポイントやクーポンを区切って効かせる「実質値引き」と、価値が伝わるページ設計に切り替えました。その結果、詰まっていた転換率が大きく改善し（目安として約3倍規模）、月商が過去最高水準まで伸びました。値下げに頼らず「総額の納得感」を設計したことが、利益を守りながら売上を伸ばせた要因です。
              </p>
              <Link href="/cases" className="text-accent font-medium underline">公開している事例はこちら</Link>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※ここで紹介しているのは当社の「考え方・見方」であり、具体的な価格・倍率や個別店舗の固有情報は含みません。数値は概数で、実際の設計は店舗ごとの採算と市場を見て行います。価格設計から日々の判断の伴走までご一緒した事例は、<Link href="/cases" className="text-accent font-medium underline">導入事例</Link>をご覧ください。
              </p>
            </div>
          </section>

          {/* Inline CTA */}
          <section className="mb-16">
            <div className="bg-navy-900 text-white rounded-xl p-8">
              <p className="text-lg font-bold mb-3">値下げに頼らず、利益を守って売上を伸ばしたい方へ</p>
              <p className="text-sm text-gray-300 leading-relaxed mb-6">
                どこまで価格で戦い、どこを価値で見せるか。店舗の採算と市場に合わせて価格設計を整え、日々の判断まで伴走します。まずはお気軽にご相談ください。
              </p>
              <Link
                href="/contact"
                className="inline-block bg-accent text-white font-medium px-6 py-3 rounded-lg hover:opacity-90 transition-opacity text-sm"
              >
                無料で相談する →
              </Link>
            </div>
          </section>

          {/* Section 9 / FAQ */}
          <section id="faq" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              9. よくある質問（FAQ）
            </h2>

            <div className="space-y-4">
              {[
                {
                  q: "楽天で値下げすれば売れるようになりますか？",
                  a: "値下げで一時的に売れることはありますが、利益を削るうえに「下げ続けないと売れない体質」になりやすく、根本的な解決にはなりにくいです。安易に表示価格を下げる前に、まずは商品ページで価値が伝わっているか、ポイントやクーポンなど「総額での納得感」をつくる余地がないかを確認することをおすすめします。値下げは、転換率が上がらない理由を価格以外で潰したうえで、最後に検討する打ち手と考えると失敗しにくくなります。",
                },
                {
                  q: "「実質値引き」とは何ですか。表示価格を下げるのと何が違いますか？",
                  a: "実質値引きとは、表示価格そのものは下げずに、ポイント還元・クーポン・送料込み・同梱（おまけやセット）などで、お客様が感じる「総額の納得感」を高める設計のことです。表示価格を恒常的に下げると基準価格が下がり、利益も将来の値付けの自由度も削られます。一方で実質値引きは、期間や条件を区切って打てるため、利益を守りながら買う理由をつくりやすいのが違いです。ただし楽天のポイントやクーポンの仕様・上限は変わることがあるため、最新の条件はRMSの管理画面とヘルプで必ずご確認ください。",
                },
                {
                  q: "競合の価格はどう見て、どこまで合わせればいいですか？",
                  a: "競合価格は「表示価格だけ」で比べないことが大切です。ポイント還元やクーポン、送料を含めた総額（実質負担）で見ると、見え方が変わることが多くあります。そのうえで、自店の価値（品質・保証・レビュー・同梱など）で説明できる差であれば、無理に最安へ合わせる必要はありません。価格を合わせるかどうかは「合わせないと選ばれない理由が価格しかないか」を基準に判断すると、消耗戦に巻き込まれにくくなります。",
                },
                {
                  q: "値上げをしたら売れなくなりませんか？",
                  a: "値上げが必ず売上を落とすとは限りません。値上げと同時に「なぜその価格なのか」が伝わる商品ページ・レビュー・保証などの価値づくりを行えば、転換率を大きく落とさずに利益を改善できることがあります。コストや採算が合っていない状態を値下げ競争で耐え続けるより、価値を磨いて適正な価格に整えるほうが、長期では店舗の体力を保てます。値上げは一気に大きく動かさず、対象商品や時期を区切って反応を見ながら進めると安全です。",
                },
                {
                  q: "価格を見直しても転換率が上がりません。ほかに何を見ればいいですか？",
                  a: "価格を整えても転換率が上がらない場合、原因は価格ではなく「アクセスはあるのに売れない（ページや導線）」「そもそもアクセスが足りない」など別の場所にあることが多いです。アクセスはあるのに売れない場合は楽天でアクセスはあるのに売れない原因の記事を、カートに入れたのに買われない離脱が多い場合はカゴ落ち対策の記事を参照してください。価格は売上を決める一要素であり、価格以外のボトルネックを切り分けてから手を入れると、無駄な値下げを避けられます。",
                },
              ].map((item, i) => (
                <div key={i} className="border border-gray-200 rounded-lg p-5">
                  <p className="text-sm text-navy-900 font-bold mb-2">Q. {item.q}</p>
                  <p className="text-sm text-gray-700 leading-relaxed">A. {item.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 10 / Summary */}
          <section id="summary" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              10. まとめ
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              楽天での値付けは、最安を目指す競争ではありません。鉄則は<strong className="text-navy-900">「安易に表示価格を下げず、ポイント・クーポン・同梱・送料で“総額の納得感”を設計する」</strong>ことです。売れない原因の多くは価格そのものではなく、価格以外を潰してから、戻せる実質値引きで試すのが、利益を守る順番です。競合は総額で見て、最安に合わせず価値で説明する。値上げは価値づくりとセットで区切って行う。価格は必ず転換率と利益をセットで判断する。この型に沿えば、消耗戦を避けながら売上を伸ばせます。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "値付けの基本",
                    value: "最安ではなく価格と価値のつり合いで決める",
                  },
                  {
                    label: "値下げの罠",
                    value: "利益が薄れ、下げ続ける体質になる",
                  },
                  {
                    label: "実質値引き",
                    value: "ポイント・クーポン・同梱・送料で総額の納得感",
                  },
                  {
                    label: "価格と転換率",
                    value: "価格を下げる前に価格以外の原因を潰す",
                  },
                  {
                    label: "競合の見方",
                    value: "表示価格でなく総額で比べ、価値で説明する",
                  },
                  {
                    label: "判断軸",
                    value: "転換率と利益を必ずセットで見る",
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
                  slug: "rakuten-traffic-no-sales",
                  title: "楽天でアクセスはあるのに売れない原因｜転換率(CVR)が上がらない時に見直す4つの壁",
                },
                {
                  slug: "rakuten-cart-abandonment",
                  title: "楽天のかご落ち対策｜購入直前の離脱を減らす、かご〜決済の見直し手順",
                },
                {
                  slug: "rakuten-sales-improvement-guide",
                  title: "楽天の売上を上げる方法【総合ガイド】｜アクセス×転換率×客単価×リピートで考える売上の上げ方",
                },
                {
                  slug: "rakuten-event-strategy",
                  title: "楽天スーパーSALE・お買い物マラソンで売上を作る対策手順｜事前準備から当日運用・反動防止まで",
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
