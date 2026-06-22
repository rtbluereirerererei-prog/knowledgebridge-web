import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "楽天の競合分析のやり方｜自店がどこで負けているかを見つける手順と比較シート",
  description:
    "楽天市場の競合分析のやり方を手順で解説。真似ではなく『勝てる差』を見つけることが目的です。誰を競合とみなすか、何を見るか（商品名KW・価格と送料・ページ構成・レビュー傾向・品揃え・広告露出）、実検索→上位観察→比較表→打ち手の手順、当社の勘所、FAQまで実務目線でまとめます。",
  keywords: [
    "楽天 競合分析 やり方",
    "楽天 競合 調べ方",
    "楽天 競合 比較",
    "楽天 競合店 分析",
    "楽天 競合調査",
    "楽天 勝てる差",
  ],
  openGraph: {
    title: "楽天の競合分析のやり方｜自店がどこで負けているかを見つける手順と比較シート",
    description:
      "楽天市場の競合分析のやり方を手順で解説。誰を競合とみなすか、何を見るか、実検索から打ち手に変える手順、やってはいけないこと、今日できるチェックリストまでまとめます。",
    type: "article",
    publishedTime: "2026-05-02",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "楽天の競合分析のやり方｜自店がどこで負けているかを見つける手順と比較シート",
  datePublished: "2026-05-02",
  dateModified: "2026-05-02",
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
    "楽天市場の競合分析のやり方を手順で解説。真似ではなく『勝てる差』を見つけることが目的。誰を競合とみなすか、何を見るか、実検索から打ち手に変える手順、やってはいけないこと、今日できるチェックリストまでまとめます。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/rakuten-competitor-analysis",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "楽天の競合分析は、誰を競合とみなせばいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "業種が同じ店ではなく、「主力キーワードで実際に検索したとき、上位に並ぶ店・商品」を競合とみなしてください。具体的には、検索結果の上位に出る店、同じ価格帯の商品、同じカテゴリの商品の3つの重なりを見ると、本当に客を取り合っている相手が絞れます。",
      },
    },
    {
      "@type": "Question",
      name: "競合分析では具体的に何を見ればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "商品名に入っているキーワード、価格と送料の合計、商品ページの構成、レビューの数と傾向、品揃え、広告の露出の6点を見ます。これらを自店と並べて比較表にすると、どこで選ばれていて、どこで負けているかが具体的に見えてきます。",
      },
    },
    {
      "@type": "Question",
      name: "競合の良いところは真似してもいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "競合の文章や画像をそのまま使うことは、著作権の侵害や楽天の規約違反にあたるおそれがあり、絶対に行わないでください。参考にするのは「考え方・見せ方の工夫」までで、表現は必ず自店で作り直します。競合分析の目的は真似ではなく、自店ならではの『勝てる差』を見つけることです。",
      },
    },
    {
      "@type": "Question",
      name: "競合分析はどのくらいの頻度でやるべきですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "主力商品については、価格・送料・在庫・レビューが動きやすいため、定期的に軽く観察するのがおすすめです。大きく作り込む分析は、新商品の投入前や売上が動いたタイミングで深く行い、ふだんは主要キーワードでの並び順を短時間チェックする、という二段構えが現実的です。",
      },
    },
    {
      "@type": "Question",
      name: "競合分析をしても、打ち手に落とせません。どうすればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "観察した差を「自店が勝てる差」「追いつくべき差」「無視してよい差」の3つに仕分けると、打ち手に変えやすくなります。すべてに対応しようとせず、自店の強みを伸ばせる差から着手するのが原則です。仕分けや優先順位づけに迷う場合は、現状の数字をもとにプロと一緒に整理するのが近道です。",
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
              競合分析・数値分析
            </span>
            <time dateTime="2026-05-02" className="text-gray-400">
              2026.05.02
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            楽天の競合分析のやり方｜
            <br className="hidden md:inline" />
            自店が「どこで負けているか」を見つける手順
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            楽天市場の競合分析でやるべきは、上位店を「真似すること」ではありません。本当のゴールは、<strong className="text-navy-900">自店がどこで負けているかを特定し、自店ならではの『勝てる差』を見つけること</strong>です。同じ商品でも、競合より選ばれていない理由が分かれば、打つべき手は自然と決まります。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            本記事では、<strong className="text-navy-900">誰を競合とみなすか、何を見るか、実検索から打ち手に変えるまでの手順、そして今日できる観察チェックリスト</strong>を、楽天運営支援の現場目線で整理します。競合比較シートの具体的な列まで提示するので、読みながらそのまま手を動かせます。
          </p>

          {/* この記事でわかること */}
          <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">この記事でわかること</p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>・競合分析の本当の目的（真似ではなく「勝てる差」を見つける）</li>
              <li>・誰を競合とみなし、何を（6項目）見ればいいか</li>
              <li>・実検索→上位観察→比較表→打ち手、の具体的な手順</li>
              <li>・観察を打ち手に変えるフレームと、やってはいけないこと</li>
            </ul>
          </div>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#purpose" className="hover:text-accent transition-colors">1. 競合分析の目的 ── 真似ではなく「勝てる差」を見つける</a></li>
              <li><a href="#who" className="hover:text-accent transition-colors">2. 誰を競合とみなすか</a></li>
              <li><a href="#what" className="hover:text-accent transition-colors">3. 何を見るか（6つの観点）</a></li>
              <li><a href="#how" className="hover:text-accent transition-colors">4. 分析の手順（実検索→観察→比較表→打ち手）</a></li>
              <li><a href="#frame" className="hover:text-accent transition-colors">5. 分析を打ち手に変えるフレーム</a></li>
              <li><a href="#ng" className="hover:text-accent transition-colors">6. やってはいけないこと（無断転載・誹謗）</a></li>
              <li><a href="#checklist" className="hover:text-accent transition-colors">7. 今日できる競合観察チェックリスト</a></li>
              <li><a href="#approach" className="hover:text-accent transition-colors">8. 当社の競合分析の勘所</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">9. よくある質問（FAQ）</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">10. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="purpose" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. 競合分析の目的 ── 真似ではなく「勝てる差」を見つける
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、競合分析の目的は<strong className="text-navy-900">上位店を真似することではなく、「自店がどこで負けているか」と「自店だけが勝てる差」の両方を見つけること</strong>です。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              競合の良いところをそのまま真似しても、同じ土俵で後追いするだけで、選ばれる理由は生まれません。お客様が同じ商品で競合を選ぶのは、価格・送料・見せ方・安心感のどこかで競合が上回っているからです。だからまず、<strong className="text-navy-900">負けている場所を一つひとつ特定する</strong>ことが出発点になります。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              第一原理に立ち返ると、店舗が本当に解きたいのは「選ばれること」です。そのためには、競合と自店を同じ物差しで並べ、<strong className="text-navy-900">どの差がお客様の選択を左右しているか</strong>を見極める必要があります。すべての差を埋める必要はありません。自店が強くできる差に絞って伸ばすほうが、はるかに効率的です。
            </p>
            <p className="text-gray-700 leading-relaxed">
              なお、競合に勝つ前提として、自店の基礎が整っていることも大切です。商品ページや楽天内検索の土台づくりは、<Link href="/blog/rakuten-seo-guide" className="text-accent font-medium underline">楽天SEOの基本ガイド</Link>もあわせてご覧ください。
            </p>
          </section>

          {/* Section 2 */}
          <section id="who" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. 誰を競合とみなすか
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、競合とは「業種が同じ店」ではなく、<strong className="text-navy-900">主力キーワードで実際に検索したとき、お客様が自店と比べてしまう店・商品</strong>のことです。次の3つの重なりで絞り込みます。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">競合の見方</th>
                    <th className="px-4 py-3 text-left font-medium">どう探すか</th>
                    <th className="px-4 py-3 text-left font-medium">なぜ競合か</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["検索結果の上位に並ぶ店", "主力キーワードで実際に検索し、上位に出る商品を見る", "お客様が最初に目にし、比較される位置にいる"],
                    ["同じ価格帯の商品", "自店の主力商品と近い価格の商品を絞る", "価格で迷ったとき、直接の代替候補になる"],
                    ["同じカテゴリの商品", "自店と同じジャンル・用途の商品を見る", "同じ悩み・目的のお客様を取り合っている"],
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
              この3つが重なる店・商品が、最も強くお客様を取り合っている「本当の競合」です。最初から数を広げず、<strong className="text-navy-900">主力1キーワードで上位3〜5商品に絞る</strong>と、分析が深くなり打ち手につながりやすくなります。
            </p>
            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                注意したいのは、「有名だから」「規模が大きいから」で競合を選ばないことです。お客様が同じ検索結果の中で実際に迷う相手こそが競合です。<strong className="text-navy-900">自分の主力キーワードで検索した結果が、いちばん正確な競合リスト</strong>になります。
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section id="what" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. 何を見るか（6つの観点）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、競合で見るべきは次の6項目です。これを自店と並べて比較表にすると、<strong className="text-navy-900">どこで選ばれ、どこで負けているか</strong>が具体的に浮かび上がります。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">1. 商品名のキーワード</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              競合の商品名に、どんなキーワード（用途・サイズ・対象・特典など）が入っているかを見ます。お客様が検索する言葉が入っているかどうかで、検索での見つかりやすさが変わります。自店の商品名に抜けている言葉がないかを照らし合わせます。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">2. 価格と送料</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              本体価格だけでなく、<strong className="text-navy-900">送料を含めた支払総額</strong>で比べます。本体が安くても送料で逆転することがあるためです。送料無料ラインやまとめ買いの条件も併せて確認します。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">3. 商品ページの構成</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              冒頭で何を伝えているか、写真の枚数や見せ方、強み・使い方・よくある質問の並び順など、ページの「組み立て方」を観察します。表現そのものではなく、<strong className="text-navy-900">どんな順番で不安を解消しているか</strong>という設計の意図を見ます。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">4. レビューの数と傾向</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              レビュー件数のおおまかな多さ・少なさと、評価の傾向（褒められている点・不満が出ている点）を見ます。競合が褒められている点は自店が追いつくべき差、不満が出ている点は<strong className="text-navy-900">自店が勝てる差</strong>になり得ます。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">5. 品揃え</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              バリエーション（色・サイズ・セット・容量など）の幅や、関連商品の揃え方を見ます。お客様が「選べる」ことは強みになります。自店に足りないバリエーションがないかを確認します。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">6. 広告の露出</h3>
            <p className="text-gray-700 leading-relaxed">
              検索結果やカテゴリ内で、競合が広告枠に出ているかどうかを観察します。広告に出ている競合は、自然検索だけでなく広告でも露出を取りに来ているということです。自店が広告なしで戦えているか、露出量で差がついていないかの目安になります。
            </p>
          </section>

          {/* Section 4 */}
          <section id="how" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. 分析の手順（実検索→観察→比較表→打ち手）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、競合分析は<strong className="text-navy-900">「実検索 → 上位を観察 → 自店と比較表 → 差分から打ち手」</strong>の4ステップで進めると、専門知識がなくても具体的な打ち手にたどり着けます。
            </p>

            {[
              {
                num: "1",
                title: "主力キーワードで実際に検索する",
                body: "お客様が使う言葉で、楽天の検索窓に実際に打ち込みます。自分の頭の中の競合ではなく、検索結果に出てくる店・商品を見ることが大切です。上位3〜5商品を分析対象に絞ります。",
              },
              {
                num: "2",
                title: "上位の商品・店舗を観察する",
                body: "絞った競合について、前章の6観点（商品名KW・価格と送料・ページ構成・レビュー傾向・品揃え・広告露出）を一つずつ見ていきます。気づいたことはメモに残し、後で表に転記できるようにします。",
              },
              {
                num: "3",
                title: "自店と並べて比較表を作る",
                body: "下の比較シートの列に沿って、競合と自店を横並びにします。同じ物差しで並べることで、印象ではなく事実として差が見えます。「なんとなく負けている気がする」を、具体的な項目に落とすのがこのステップの目的です。",
              },
              {
                num: "4",
                title: "差分から打ち手を決める",
                body: "比較表で出た差を、後述のフレームで「勝てる差・追いつくべき差・無視してよい差」に仕分けます。すべてを埋めようとせず、自店が強くできる差から優先して着手します。",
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

            <h3 className="text-lg font-bold text-navy-900 mb-4">競合比較シート（この列で並べる）</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              ステップ3で使う比較シートの列です。左端に自店、その右に競合A・競合B…と並べ、各行を埋めていきます。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">比較する列（行項目）</th>
                    <th className="px-4 py-3 text-left font-medium">埋め方・見るポイント</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["商品名のキーワード", "商品名に入っている主要な言葉を書き出す（用途・サイズ・特典など）"],
                    ["価格（本体）", "本体価格を記入"],
                    ["送料・送料無料ライン", "送料の有無、送料無料になる条件。本体＋送料の総額で比較"],
                    ["レビュー数（傾向）", "件数のおおまかな多寡と、褒め点・不満点の傾向をメモ"],
                    ["ページ要素", "写真枚数・冒頭の訴求・構成の順番など、ページの組み立て方"],
                  ].map((row) => (
                    <tr key={row[0]} className="border-t border-gray-200">
                      <td className="px-4 py-3 text-navy-900 font-medium">{row[0]}</td>
                      <td className="px-4 py-3 text-gray-700">{row[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                この比較シートを主力商品ごとに1枚作るだけで、「価格は競合と同等だがレビューで負けている」「商品名に検索される言葉が抜けている」といった<strong className="text-navy-900">具体的な負けポイント</strong>が見えてきます。記録に残しておくと、次回の観察で変化も追えます。日々の運用を見える化する考え方は<Link href="/blog/rakuten-traffic-no-sales" className="text-accent font-medium underline">アクセスはあるのに売れない原因の切り分け</Link>もあわせて参考にしてください。
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section id="frame" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. 分析を打ち手に変えるフレーム
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、観察で見つけた差は<strong className="text-navy-900">「勝てる差・追いつくべき差・無視してよい差」の3つに仕分ける</strong>と、打ち手に変わります。すべての差に対応しようとすると手が回らなくなるため、仕分けが要です。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">差の種類</th>
                    <th className="px-4 py-3 text-left font-medium">見分け方</th>
                    <th className="px-4 py-3 text-left font-medium">打ち手の方向</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["勝てる差", "自店の強みで上回れる／競合が不満を抱えている点", "最優先で伸ばす・前面に出す"],
                    ["追いつくべき差", "お客様の選択を左右し、努力で埋められる点", "計画的に改善して差を縮める"],
                    ["無視してよい差", "お客様の選択にほぼ影響しない／真似する意味が薄い点", "あえて手を出さない"],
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
              たとえば「競合は写真が豊富だが、自店は品質や保証で上回れる」なら、写真は追いつくべき差、品質・保証は勝てる差です。<strong className="text-navy-900">勝てる差を前面に出しながら、追いつくべき差を計画的に埋める</strong>のが、最も効率のよい進め方です。
            </p>
            <p className="text-gray-700 leading-relaxed">
              ここで大切なのは、「全部やる」ではなく「どこで勝つかを決める」こと。第一原理に立ち返れば、お客様は完璧な店ではなく、自分の目的に最も合う店を選びます。差の全消しではなく、<strong className="text-navy-900">選ばれる理由を一つ太くする</strong>ことを目指します。
            </p>
          </section>

          {/* Section 6 */}
          <section id="ng" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. やってはいけないこと（無断転載・誹謗）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、競合分析では<strong className="text-navy-900">「無断転載」と「誹謗・中傷」は絶対に行わない</strong>こと。これらは著作権の侵害や楽天の規約違反、信用の毀損につながるおそれがあります。
            </p>

            <ul className="space-y-3 mb-8">
              {[
                "競合の写真・イラスト・文章をそのまま自店ページに使う（無断転載は著作権侵害のおそれ）",
                "競合のキャッチコピーや説明文をコピーして流用する（規約違反のおそれ）",
                "競合店や競合商品を名指しで貶める・事実でない悪評を書く（誹謗・信用毀損のおそれ）",
                "比較を装って、自店を有利に見せるために競合の情報を歪めて掲載する",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">×</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <p className="text-gray-700 leading-relaxed">
              参考にしてよいのは、あくまで<strong className="text-navy-900">「考え方・見せ方の工夫」という気づき</strong>までです。気づきを得たら、表現は必ず自店でゼロから作り直します。競合分析の目的は真似ではなく、自店ならではの『勝てる差』を見つけることだという原点を、ここでも忘れないようにします。
            </p>
          </section>

          {/* Section 7 / Checklist */}
          <section id="checklist" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. 今日できる競合観察チェックリスト
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、まずは次のチェックリストを主力商品1つで埋めてみてください。専門知識がなくても、<strong className="text-navy-900">今日のうちに「どこで負けているか」の当たり</strong>がつきます。
            </p>

            <div className="bg-gray-50 rounded-xl p-6 space-y-3">
              {[
                "主力キーワードで実際に検索し、上位3〜5商品を書き出した",
                "それぞれの商品名に入っているキーワードをメモした",
                "本体価格に送料を足した「支払総額」で自店と比べた",
                "競合のレビュー傾向（褒め点・不満点）を確認した",
                "競合ページの写真枚数・冒頭の訴求・構成の順番を観察した",
                "品揃え（色・サイズ・セット等）の幅を自店と比べた",
                "検索結果で競合が広告枠に出ているかを確認した",
                "比較シートに自店と競合を横並びで記入した",
                "見つけた差を「勝てる差・追いつくべき差・無視してよい差」に仕分けた",
                "勝てる差を1つ選び、次にやる打ち手を1行で書いた",
              ].map((item) => (
                <label key={item} className="flex gap-3 text-sm text-gray-700 leading-relaxed">
                  <span className="text-accent font-bold shrink-0">☐</span>
                  <span>{item}</span>
                </label>
              ))}
            </div>
          </section>

          {/* Section 8 */}
          <section id="approach" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              8. 当社の競合分析の勘所
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここからは一般論ではなく、当社が支援現場で実際に使っている、競合分析の<strong className="text-navy-900">勘所（考え方）</strong>です。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              私たちが競合分析で最初に確認するのは、「競合を見すぎて、自店の強みを見失っていないか」という点です。負けている項目を並べると、人はすべてを埋めたくなります。しかし全部を真似した店は、結局どこにでもある店になり、選ばれる理由を失います。だから当社は、<strong className="text-navy-900">負けている差を洗い出したうえで、必ず「自店が勝てる差」を先に確定させる</strong>順番を守っています。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">当社が大切にしている3つの勘所</h3>
            {[
              {
                num: "1",
                title: "印象ではなく同じ物差しで並べる",
                body: "「なんとなく競合のほうが良い」で終わらせず、必ず同じ項目で横並びにします。物差しを揃えて初めて、差が事実として見え、感情ではなく根拠で打ち手が決められます。",
              },
              {
                num: "2",
                title: "競合の不満レビューに勝ち筋を探す",
                body: "競合が褒められている点は追いつくのに時間がかかります。一方、競合が不満を抱えられている点は、自店が今すぐ上回れる『勝てる差』の宝庫です。負けの裏返しより、相手の弱みに勝ち筋を探します。",
              },
              {
                num: "3",
                title: "差を全部埋めず、一点突破を決める",
                body: "限られた時間と予算では、すべての差は埋められません。お客様の選択を最も左右する一点を見極め、そこに資源を集中します。勝てる差を一つ太くするほうが、薄く全方位に手を広げるより効きます。",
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

            <p className="text-gray-700 leading-relaxed mb-6">
              この「同じ物差しで並べ、相手の弱みに勝ち筋を探し、一点突破を決める」考え方は、本来とても手間のかかる作業です。だからこそ私たちは、観察と整理の下ごしらえはAIに任せ、<Link href="/blog/rakuten-ai-insourcing" className="text-accent font-medium underline">最終的な勝ち筋の判断は人が握るハイブリッド</Link>で回しています。どこで勝つかという判断は、店舗の強みを知る人間にしかできないと考えているからです。
            </p>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※ここで紹介しているのは私たちの「考え方・ロジック」であり、特定の競合店名や個別店舗の固有情報は含みません。実際の分析は店舗ごとの状況を見て行います。複数の支援先で、競合との差を構造的に切り分けたことで打ち手が定まり、選ばれる理由が明確になった例もあります。具体的な事例は<Link href="/cases" className="text-accent font-medium underline">導入事例</Link>をご覧ください。なお、自店の運営体制づくりについては<Link href="/blog/rakuten-rms-kpi-guide" className="text-accent font-medium underline">RMSの数値（KPI）の見方ガイド</Link>もあわせてご覧ください。
              </p>
            </div>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg my-8">
              <p className="font-bold text-navy-900 mb-2">支援実績から（実際の現場より）</p>
              <p className="text-gray-700 leading-relaxed mb-3">
                スマホ周辺（液晶保護フィルム）のカテゴリでランキング上位30商品を実際に同じ物差しで並べたところ、売れ筋の価格帯はおおむね特定のレンジに集中し、上位の大半が値引き・ポイント訴求を商品名に組み込んでいることが分かりました。寝具（着る毛布など）のカテゴリで競合レビューを大量に分析した際は、購入満足の最大要因が「暖かさ・保温性」で、次いで肌触り・軽さ・洗えるかが続くと見えてきました。こうした「上位が何で勝っているか／お客様が本当に評価しているのは何か」を構造化することが、勝てる差を一点に絞る出発点になります。
              </p>
              <Link href="/cases" className="text-accent font-medium underline">公開している事例はこちら</Link>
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
                  q: "楽天の競合分析は、誰を競合とみなせばいいですか？",
                  a: "業種が同じ店ではなく、「主力キーワードで実際に検索したとき、上位に並ぶ店・商品」を競合とみなしてください。検索結果の上位に出る店、同じ価格帯の商品、同じカテゴリの商品の3つの重なりを見ると、本当に客を取り合っている相手が絞れます。",
                },
                {
                  q: "競合分析では具体的に何を見ればいいですか？",
                  a: "商品名に入っているキーワード、価格と送料の合計、商品ページの構成、レビューの数と傾向、品揃え、広告の露出の6点を見ます。これらを自店と並べて比較表にすると、どこで選ばれていて、どこで負けているかが具体的に見えてきます。",
                },
                {
                  q: "競合の良いところは真似してもいいですか？",
                  a: "競合の文章や画像をそのまま使うことは、著作権の侵害や楽天の規約違反にあたるおそれがあり、絶対に行わないでください。参考にするのは「考え方・見せ方の工夫」までで、表現は必ず自店で作り直します。競合分析の目的は真似ではなく、自店ならではの『勝てる差』を見つけることです。",
                },
                {
                  q: "競合分析はどのくらいの頻度でやるべきですか？",
                  a: "主力商品については、価格・送料・在庫・レビューが動きやすいため、定期的に軽く観察するのがおすすめです。大きく作り込む分析は新商品の投入前や売上が動いたタイミングで深く行い、ふだんは主要キーワードでの並び順を短時間チェックする、という二段構えが現実的です。",
                },
                {
                  q: "競合分析をしても、打ち手に落とせません。どうすればいいですか？",
                  a: "観察した差を「自店が勝てる差」「追いつくべき差」「無視してよい差」の3つに仕分けると、打ち手に変えやすくなります。すべてに対応しようとせず、自店の強みを伸ばせる差から着手するのが原則です。仕分けや優先順位づけに迷う場合は、現状の数字をもとにプロと一緒に整理するのが近道です。",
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
              楽天の競合分析の鉄則は、<strong className="text-navy-900">「真似ではなく、勝てる差を見つける」</strong>ことです。主力キーワードで実際に検索して競合を絞り、商品名KW・価格と送料・ページ構成・レビュー傾向・品揃え・広告露出の6観点で自店と比較表を作り、見つけた差を「勝てる差・追いつくべき差・無視してよい差」に仕分ける。この手順で、どこで負けているかが具体的に見え、打つべき手が決まります。無断転載や誹謗は絶対に行わず、参考にするのは気づきまで。表現は必ず自店で作り直します。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { label: "目的", value: "真似ではなく、自店が勝てる差を見つける" },
                  { label: "誰を競合に", value: "上位に並ぶ店×同価格帯×同カテゴリの重なり" },
                  { label: "何を見るか", value: "商品名KW・価格と送料・ページ構成・レビュー・品揃え・広告" },
                  { label: "手順", value: "実検索→上位観察→比較表→差分から打ち手" },
                  { label: "打ち手化", value: "勝てる差・追いつくべき差・無視してよい差に仕分け" },
                  { label: "禁止", value: "無断転載・誹謗は不可。気づきまでを参考に" },
                ].map((item) => (
                  <div key={item.label} className="bg-white rounded-lg p-4 border border-gray-100">
                    <p className="text-xs text-accent font-bold mb-1">{item.label}</p>
                    <p className="text-sm text-gray-700">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-gray-700 leading-relaxed">
                競合との差を洗い出したものの、「どこで勝つか」を決めきれない・打ち手に落とせないときは、一度プロに見てもらうと、結果的に早く・無駄なく前に進めます。当社では、競合との差の切り分けから勝ち筋の確定までご一緒できますので、お気軽に<Link href="/contact" className="text-accent font-medium underline">ご相談</Link>ください。
              </p>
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
                  slug: "rakuten-rms-kpi-guide",
                  title: "楽天RMSの数値（KPI）の見方ガイド｜どの数字を、どの順で見るか",
                },
                {
                  slug: "rakuten-seo-guide",
                  title: "楽天SEOの基本｜楽天内検索で上位に表示されるための考え方",
                },
                {
                  slug: "rakuten-traffic-no-sales",
                  title: "楽天でアクセスはあるのに売れない原因｜CVRの切り分け方",
                },
                {
                  slug: "rakuten-ai-insourcing",
                  title: "楽天運営のAI内製化｜AIに任せる部分と人が握る部分の分け方",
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
