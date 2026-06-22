import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "楽天とAmazonの違いとは？自社はどちらに注力すべきかの判断基準｜EC運営の比較ガイド",
  description:
    "楽天市場とAmazonの違いを「集客の仕組み」から比較し、自社はどちらに注力すべきかを判断するためのチェック観点を解説。出店形態・集客・ブランディング・価格競争・リピート・手数料の考え方の違い、向く商材、両方やるべきかの順番まで、両モールの運営支援目線で整理します。",
  keywords: [
    "楽天 Amazon 違い",
    "楽天 Amazon どっち",
    "楽天市場 Amazon 比較",
    "楽天 アマゾン 違い",
    "EC モール 選び方",
    "楽天 Amazon 出店",
  ],
  openGraph: {
    title: "楽天とAmazonの違いとは？自社はどちらに注力すべきかの判断基準｜EC運営の比較ガイド",
    description:
      "楽天市場とAmazonの違いを集客の仕組みから比較し、自社はどちらに注力すべきかの判断基準を解説。出店形態・集客・ブランディング・価格競争・リピート・手数料の考え方、向く商材、両方やる順番までまとめます。",
    type: "article",
    publishedTime: "2026-04-30",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "楽天とAmazonの違いとは？自社はどちらに注力すべきかの判断基準",
  datePublished: "2026-04-30",
  dateModified: "2026-04-30",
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
    "楽天市場とAmazonの違いを「集客の仕組み」から比較し、自社はどちらに注力すべきかを判断するためのチェック観点を解説。出店形態・集客・ブランディング・価格競争・リピート・手数料の考え方の違い、向く商材、両方やるべきかの順番まで、両モールの運営支援目線で整理します。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/rakuten-vs-amazon",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "楽天市場とAmazonは、結局どちらが良いのですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "どちらが優れているという話ではなく、商材と事業のやり方によって向き不向きが分かれます。ブランドや世界観で選ばれ、リピートを育てたい商材は楽天が向きやすく、指名買い・型番商品で「早く・安く・確実に」届けたい商材はAmazonが向きやすい傾向があります。自社の商材がどちらの買われ方に近いかで判断してください。",
      },
    },
    {
      "@type": "Question",
      name: "楽天とAmazonでは集客の仕組みがどう違うのですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "楽天はモール全体のイベントやポイント、メルマガなどで「店舗」に人を集め、ファンを育てていく仕組みが強い傾向があります。一方Amazonは商品単位の検索で「探している商品」に最短で出会わせる仕組みが中心です。店舗を育てるのが楽天、商品を見つけてもらうのがAmazon、という違いが集客設計の根本になります。",
      },
    },
    {
      "@type": "Question",
      name: "手数料はどちらが安いですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "手数料の体系や料率は改定されることがあり、本記事では具体的な数値の断定は控えています。重要なのは料率の高低そのものより、「広告・販促を含めた総コストに対して、どれだけ利益が残る売り方ができるか」という考え方です。最新の料率・条件は必ず各モールの公式情報でご確認のうえ、自社の採算で比較してください。",
      },
    },
    {
      "@type": "Question",
      name: "楽天とAmazonは両方やったほうが良いですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "リソースに余裕があれば両方の併売は機会を広げますが、初期はどちらか一方に集中したほうが成果は出やすい傾向があります。中途半端に二正面で運用すると、どちらも伸び切らないことが多いためです。まず相性の良い一方で型を作り、運用が回り出してからもう一方へ展開する順番をおすすめします。",
      },
    },
    {
      "@type": "Question",
      name: "自社がどちらに向いているか、自分で判断する方法はありますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "商材の独自性（ブランド・世界観があるか）、リピート性（繰り返し買われるか）、価格競争力（同等品より安く出せるか）の3点で大まかに判断できます。独自性・リピート性が高ければ楽天寄り、価格競争力が高く指名買いされる型番商品ならAmazon寄りが目安です。本文のチェックリストで自己診断したうえで、判断に迷う場合は両モールを見てきた第三者に相談するのが確実です。",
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
              モール戦略・出店判断
            </span>
            <time dateTime="2026-04-30" className="text-gray-400">
              2026.04.30
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            楽天とAmazonの違いとは？
            <br className="hidden md:inline" />
            自社はどちらに注力すべきかの判断基準
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            楽天市場とAmazon、自社はどちらに注力すべきか。結論から言うと、<strong className="text-navy-900">どちらが優れているかではなく、自社の商材がどちらの「買われ方」に近いかで決まります</strong>。両者は集客の仕組みが根本的に違うため、同じ商材でも相性が大きく変わるからです。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            本記事では、両モールの違いを「集客の仕組み」から比較表で整理し、楽天が向く商材・Amazonが向く商材、両方やるべきかとその順番、そして<strong className="text-navy-900">自社がどちらに向いているかを自分で判断するチェック</strong>までを、両モールの運営を支援してきた目線でまとめます。なお手数料率などの数値は改定されることがあるため、最新情報は必ず各モール公式でご確認ください。
          </p>

          {/* What you'll learn box */}
          <div className="bg-accent/5 border border-accent/20 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">この記事でわかること</p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex gap-2"><span className="text-accent font-bold shrink-0">・</span>楽天とAmazonの「集客の仕組み」の根本的な違い</li>
              <li className="flex gap-2"><span className="text-accent font-bold shrink-0">・</span>6つの観点での比較（出店形態・集客・ブランディング・価格競争・リピート・手数料の考え方）</li>
              <li className="flex gap-2"><span className="text-accent font-bold shrink-0">・</span>楽天が向く商材・Amazonが向く商材の見分け方</li>
              <li className="flex gap-2"><span className="text-accent font-bold shrink-0">・</span>両方やるべきか、やるならどちらが先かの順番</li>
              <li className="flex gap-2"><span className="text-accent font-bold shrink-0">・</span>自社がどちらに向くかを判断する超具体チェック</li>
            </ul>
          </div>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#mechanism" className="hover:text-accent transition-colors">1. 楽天とAmazonは「集客の仕組み」が根本的に違う</a></li>
              <li><a href="#compare" className="hover:text-accent transition-colors">2. 6つの観点で比較する</a></li>
              <li><a href="#rakuten-fit" className="hover:text-accent transition-colors">3. 楽天が向く商材・事業</a></li>
              <li><a href="#amazon-fit" className="hover:text-accent transition-colors">4. Amazonが向く商材・事業</a></li>
              <li><a href="#both" className="hover:text-accent transition-colors">5. 両方やるべきか・やるならどちらが先か</a></li>
              <li><a href="#check" className="hover:text-accent transition-colors">6. 自社はどちらか ── 判断チェック</a></li>
              <li><a href="#our-view" className="hover:text-accent transition-colors">7. 【独自】両モールを支援してきた視点での勘所</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">8. よくある質問（FAQ）</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">9. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="mechanism" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. 楽天とAmazonは「集客の仕組み」が根本的に違う
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、両者の最大の違いは<strong className="text-navy-900">「店舗に人を集める楽天」か「商品に人を集めるAmazon」か</strong>という、集客の仕組みそのものにあります。ここを取り違えると、どちらのモールでも空回りします。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              楽天市場は、モール全体のイベントやポイント施策、メルマガなどを通じて<strong className="text-navy-900">「店舗」にファンを集め、育てていく</strong>設計が強い傾向があります。買い手は「あの店で買う」という意識を持ちやすく、店舗のブランドや世界観が選ばれる理由になります。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              一方Amazonは、商品単位の検索が中心で、<strong className="text-navy-900">「探している商品」に最短で出会わせる</strong>設計です。買い手は「どの店か」より「その商品があるか・早く安く届くか」を重視しやすく、店舗名を意識しないまま買うことも珍しくありません。
            </p>
            <p className="text-gray-700 leading-relaxed">
              第一原理に立ち返れば、事業者が本当に解きたいのは「自社の商材が、いちばん利益を残して売れる場所はどこか」です。そのためには、自社の商材が<strong className="text-navy-900">「店舗で選ばれる」買われ方か、「商品で見つけられる」買われ方か</strong>を見極めることが出発点になります。
            </p>
          </section>

          {/* Section 2 */}
          <section id="compare" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. 6つの観点で比較する
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、楽天とAmazonの違いは次の6観点に整理すると分かりやすくなります。<strong className="text-navy-900">どちらが上という話ではなく、性格が違う</strong>と捉えてください。手数料については、料率の数値ではなく「考え方」で比較します。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">観点</th>
                    <th className="px-4 py-3 text-left font-medium">楽天市場の傾向</th>
                    <th className="px-4 py-3 text-left font-medium">Amazonの傾向</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["出店形態", "店舗を構える発想。デザイン・世界観を作り込める", "商品を並べる発想。ページの自由度は相対的に低め"],
                    ["集客", "店舗に集める（イベント・ポイント・メルマガ）", "商品に集める（検索・指名買い・物流の速さ）"],
                    ["ブランディング", "店舗のファン化・世界観で差別化しやすい", "店舗色は出にくく、商品力・口コミが中心"],
                    ["価格競争", "ポイントや特典で総合的に競う面が大きい", "価格・在庫・配送が直接比較されやすい"],
                    ["リピート", "店舗単位でリピーターを育てやすい", "商品単位の再購入が中心で店舗には紐づきにくい"],
                    ["手数料の考え方", "販促・ポイント原資を含めた総コストで採算を見る", "出品・配送・広告を含めた総コストで採算を見る"],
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

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※手数料・各種料率は改定されることがあります。本記事ではあえて具体的な数値の断定を避けています。料率の高低だけで比べるのではなく、<strong className="text-navy-900">「広告・販促を含めた総コストに対して、どれだけ利益が残るか」</strong>という考え方で見るのが本質です。最新の料率・条件は各モール公式でご確認ください。
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section id="rakuten-fit" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. 楽天が向く商材・事業
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、楽天が向くのは<strong className="text-navy-900">「店舗のファンを育てられる」「リピートが見込める」「世界観で選ばれる」</strong>商材・事業です。集客が店舗に集まる仕組みと相性が良いからです。
            </p>
            <ul className="space-y-3 mb-6">
              {[
                "ブランドや世界観があり、店舗のファンになってもらえる商材（こだわりの食品・コスメ・雑貨など）",
                "繰り返し買われる消耗品・定期性のある商材（リピートで店舗に紐づけやすい）",
                "ギフトや季節需要があり、イベント・特集と相性が良い商材",
                "店舗としてメルマガやレビューで関係を育てたい事業",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-700 leading-relaxed">
              逆に、完全な型番商品で「どこで買っても同じ・とにかく安く早く」が決め手になる商材は、楽天の強みである店舗ファン化が効きにくくなります。楽天で売上を伸ばす全体像は、<Link href="/blog/rakuten-sales-improvement-guide" className="text-accent font-medium underline">楽天の売上改善ガイド</Link>もあわせてご覧ください。
            </p>
          </section>

          {/* Section 4 */}
          <section id="amazon-fit" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. Amazonが向く商材・事業
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、Amazonが向くのは<strong className="text-navy-900">「指名買いされる」「型番で比較される」「価格・配送で勝てる」</strong>商材・事業です。商品単位の検索と、早く確実に届く物流の強みと相性が良いからです。
            </p>
            <ul className="space-y-3 mb-6">
              {[
                "型番・スペックで選ばれる商材（家電周辺・消耗品・日用品など）",
                "ブランド名や商品名で指名検索される、知名度のある商材",
                "価格・在庫・配送スピードで優位に立てる商材",
                "店舗の世界観より「すぐ手に入る利便性」が決め手になる商材",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-700 leading-relaxed">
              逆に、世界観やストーリーで選ばれたい商材、店舗としてファンを育てたい事業は、店舗色が出にくいAmazonでは差別化が難しくなりがちです。商品の「買われ方」を起点に、相性の良いモールを選びましょう。
            </p>
          </section>

          {/* Section 5 */}
          <section id="both" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. 両方やるべきか・やるならどちらが先か
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、<strong className="text-navy-900">最終的には両方やる価値はあるが、初期は相性の良い一方に集中したほうが成果は出やすい</strong>です。リソースを二正面に分散すると、どちらも伸び切らないことが多いためです。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              「機会を逃したくない」と最初から両方に手を広げたくなりますが、出店・ページ作り・在庫・広告・運用の負荷はモールごとに別物です。型ができていない段階で二正面に分けると、判断が薄まり、両方が中途半端になりがちです。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              第一原理で考えると、最初にやるべきは<strong className="text-navy-900">「相性の良い一方で売れる型を作り切ること」</strong>です。一方で運用の勝ちパターンが回り出してから、もう一方へ横展開するのが、無駄が少なく失敗しにくい順番です。
            </p>
            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">おすすめの順番：</strong>①自社商材の「買われ方」から相性の良い一方を選ぶ → ②その一方で型（ページ・広告・運用）を作り切る → ③運用が回り出したら、もう一方へ横展開する。「同時に均等」ではなく「片方を立ててから二本目」が定石です。
              </p>
            </div>
            <p className="text-gray-700 leading-relaxed">
              複数モールへの展開は運用負荷が一気に増えます。人手で抱え込まず仕組みで回す観点は、<Link href="/blog/rakuten-ai-insourcing" className="text-accent font-medium underline">楽天運営のAI内製化</Link>も参考になります。
            </p>
          </section>

          {/* Section 6 / 超具体チェック */}
          <section id="check" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. 自社はどちらか ── 判断チェック
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、自社がどちらに向くかは<strong className="text-navy-900">「商材・ブランド有無・リピート性・価格競争力」の4点</strong>で大まかに判断できます。次の各問いに「楽天寄り／Amazon寄り」で答え、多いほうが当面の主戦場の目安です。
            </p>

            <div className="space-y-5 mb-8">
              {[
                {
                  num: "1",
                  axis: "商材（買われ方）",
                  rakuten: "世界観・ストーリーで選ばれる",
                  amazon: "型番・スペックで選ばれる",
                },
                {
                  num: "2",
                  axis: "ブランドの有無",
                  rakuten: "店舗・ブランドのファンを作れる",
                  amazon: "店舗色は薄く、商品力・口コミが主",
                },
                {
                  num: "3",
                  axis: "リピート性",
                  rakuten: "繰り返し買われ、店舗に紐づけたい",
                  amazon: "単発・指名買いが中心",
                },
                {
                  num: "4",
                  axis: "価格競争力",
                  rakuten: "価格以外（特典・世界観）で勝負したい",
                  amazon: "同等品より安く・早く出せる",
                },
              ].map((item) => (
                <div key={item.num} className="border border-gray-200 rounded-lg p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="bg-accent text-white text-sm font-bold w-7 h-7 rounded-full flex items-center justify-center shrink-0">{item.num}</span>
                    <h4 className="text-base font-bold text-navy-900">{item.axis}</h4>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3 ml-10">
                    <div className="bg-accent/5 rounded-lg p-3">
                      <p className="text-xs text-accent font-bold mb-1">楽天寄り</p>
                      <p className="text-sm text-gray-700">{item.rakuten}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-navy-900 font-bold mb-1">Amazon寄り</p>
                      <p className="text-sm text-gray-700">{item.amazon}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">読み方：</strong>「楽天寄り」が多ければ楽天から、「Amazon寄り」が多ければAmazonから着手するのが目安です。きれいに分かれず2対2で迷う場合は、<strong className="text-navy-900">リピート性</strong>を優先軸にすると判断しやすくなります（リピートが見込めるなら、店舗に資産が貯まる楽天が長期で効きやすいため）。
              </p>
            </div>
            <p className="text-gray-700 leading-relaxed">
              なお、このチェックはあくまで当たりをつけるための簡易判断です。実際には商材の利益率や在庫体制も絡むため、迷う場合は両モールを見てきた第三者に診てもらうのが確実です。<Link href="/contact" className="text-accent font-medium underline">無料相談</Link>では、自社商材の相性の見立てからお手伝いします。
            </p>
          </section>

          {/* Section 7 / 独自 */}
          <section id="our-view" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. 【独自】両モールを支援してきた視点での勘所
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここからは一般論ではなく、当社が両モールの運営を支援してきた現場目線での<strong className="text-navy-900">定性的な勘所</strong>です。比較表だけでは見えにくい、実務で効く視点をお伝えします。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">勘所1：迷ったら「リピートで資産が貯まるか」で考える</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              現場でいちばん効く判断軸は、価格でも手数料でもなく<strong className="text-navy-900">「その商材は、買ってくれた人がまた戻ってくるか」</strong>です。戻ってくる商材なら、店舗に顧客が貯まる楽天が長期で効きます。一度きりの指名買いが中心なら、商品単位で勝負するAmazonが噛み合います。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">勘所2：同じ商材でも「見せ方」を変えないと両モールでは勝てない</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              両方に出すとき、同じページ・同じ訴求をそのまま流用してうまくいかない場面をよく見ます。楽天は世界観やストーリーで選ばれ、Amazonは情報の見やすさ・スペックの分かりやすさで選ばれます。<strong className="text-navy-900">同じ商品でも、モールごとに見せ方を作り分ける</strong>ことが、二本目を伸ばす分かれ目になりやすいです。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">勘所3：最初から両方に均等配分すると、たいてい両方が中途半端になる</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              リソースを最初から二等分した事業者ほど、判断が薄まって両方が伸び悩む傾向を感じます。<strong className="text-navy-900">片方で型を作り切ってから二本目へ</strong>、という順番のほうが、結果的に早く両モールが立ち上がる、というのが現場での実感です。
            </p>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※ここで紹介しているのは当社の「考え方・勘所」であり、特定の店舗や企業の固有情報ではありません。実際の判断は、商材・利益率・在庫体制など各社の状況を見て行います。両モールを横断して切り分けた事例は<Link href="/cases" className="text-accent font-medium underline">導入事例</Link>もご覧ください。どのモールに注力すべきか整理したい場合は、<Link href="/blog/rakuten-ec-agency-comparison" className="text-accent font-medium underline">EC運営代行・支援会社の比較</Link>も判断材料になります。
              </p>
            </div>
          </section>

          {/* CTA inline */}
          <section className="mb-16">
            <div className="bg-navy-900 text-white rounded-xl p-8 text-center">
              <p className="text-lg font-bold mb-3">自社はどちらに注力すべきか、迷っていませんか？</p>
              <p className="text-sm text-gray-300 leading-relaxed mb-6">
                商材の「買われ方」から、楽天・Amazonどちらに向くかの見立てと、最初の一手をご一緒します。両モールを見てきた視点で、無理のない順番を整理します。
              </p>
              <Link
                href="/contact"
                className="inline-block bg-accent text-white font-medium px-8 py-3 rounded-lg hover:opacity-90 transition-opacity"
              >
                無料で相談する
              </Link>
            </div>
          </section>

          {/* Section 8 / FAQ */}
          <section id="faq" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              8. よくある質問（FAQ）
            </h2>

            <div className="space-y-4">
              {[
                {
                  q: "楽天市場とAmazonは、結局どちらが良いのですか？",
                  a: "どちらが優れているという話ではなく、商材と事業のやり方によって向き不向きが分かれます。ブランドや世界観で選ばれ、リピートを育てたい商材は楽天が向きやすく、指名買い・型番商品で「早く・安く・確実に」届けたい商材はAmazonが向きやすい傾向があります。自社の商材がどちらの買われ方に近いかで判断してください。",
                },
                {
                  q: "楽天とAmazonでは集客の仕組みがどう違うのですか？",
                  a: "楽天はモール全体のイベントやポイント、メルマガなどで「店舗」に人を集め、ファンを育てていく仕組みが強い傾向があります。一方Amazonは商品単位の検索で「探している商品」に最短で出会わせる仕組みが中心です。店舗を育てるのが楽天、商品を見つけてもらうのがAmazon、という違いが集客設計の根本になります。",
                },
                {
                  q: "手数料はどちらが安いですか？",
                  a: "手数料の体系や料率は改定されることがあり、本記事では具体的な数値の断定は控えています。重要なのは料率の高低そのものより、「広告・販促を含めた総コストに対して、どれだけ利益が残る売り方ができるか」という考え方です。最新の料率・条件は必ず各モールの公式情報でご確認のうえ、自社の採算で比較してください。",
                },
                {
                  q: "楽天とAmazonは両方やったほうが良いですか？",
                  a: "リソースに余裕があれば両方の併売は機会を広げますが、初期はどちらか一方に集中したほうが成果は出やすい傾向があります。中途半端に二正面で運用すると、どちらも伸び切らないことが多いためです。まず相性の良い一方で型を作り、運用が回り出してからもう一方へ展開する順番をおすすめします。",
                },
                {
                  q: "自社がどちらに向いているか、自分で判断する方法はありますか？",
                  a: "商材の独自性（ブランド・世界観があるか）、リピート性（繰り返し買われるか）、価格競争力（同等品より安く出せるか）の3点で大まかに判断できます。独自性・リピート性が高ければ楽天寄り、価格競争力が高く指名買いされる型番商品ならAmazon寄りが目安です。本文のチェックリストで自己診断したうえで、判断に迷う場合は両モールを見てきた第三者に相談するのが確実です。",
                },
              ].map((item, i) => (
                <div key={i} className="border border-gray-200 rounded-lg p-5">
                  <p className="text-sm text-navy-900 font-bold mb-2">Q. {item.q}</p>
                  <p className="text-sm text-gray-700 leading-relaxed">A. {item.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 9 / Summary */}
          <section id="summary" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              9. まとめ
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              楽天とAmazonの違いを一言でいえば、<strong className="text-navy-900">「店舗に人を集める楽天」か「商品に人を集めるAmazon」か</strong>です。どちらが優れているかではなく、自社の商材がどちらの買われ方に近いかで相性が決まります。商材・ブランド有無・リピート性・価格競争力の4点で当たりをつけ、まず相性の良い一方で型を作り切ってから、もう一方へ展開する順番が失敗しにくい定石です。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "根本の違い",
                    value: "店舗に集める楽天／商品に集めるAmazon",
                  },
                  {
                    label: "楽天が向く",
                    value: "世界観・リピート・ファン化できる商材",
                  },
                  {
                    label: "Amazonが向く",
                    value: "型番・指名買い・価格と配送で勝てる商材",
                  },
                  {
                    label: "両方やる順番",
                    value: "片方で型を作り切ってから二本目へ展開",
                  },
                  {
                    label: "判断軸",
                    value: "商材・ブランド有無・リピート性・価格競争力の4点",
                  },
                  {
                    label: "手数料の見方",
                    value: "料率の高低でなく総コストで残る利益で比較（数値は公式で最新確認）",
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
                  slug: "rakuten-sales-improvement-guide",
                  title: "楽天の売上を上げる方法【総合ガイド】｜アクセス×転換率×客単価×リピートで考える売上の上げ方",
                },
                {
                  slug: "rakuten-ai-insourcing",
                  title: "楽天運営のAI内製化とは｜商品ページ・RPP広告・月次レポートを人とAIのハイブリッドで型にする方法",
                },
                {
                  slug: "rakuten-ec-agency-comparison",
                  title: "EC運営代行・楽天運営代行の選び方｜タイプ別の比較と失敗しない選定基準",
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
