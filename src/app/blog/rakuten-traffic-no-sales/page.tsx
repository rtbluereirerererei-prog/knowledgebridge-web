import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "楽天でアクセスはあるのに売れない原因｜転換率(CVR)が上がらない時に見直す4つの壁",
  description:
    "楽天市場で「アクセスはあるのに売れない」状態は、集客ではなく転換率（CVR）の問題です。商品ページ・価格と送料の見せ方・レビュー・ささげ（写真と原稿）という4つの壁を、見直す優先順位と自己診断の手順までまとめます。",
  keywords: [
    "楽天 アクセスあるのに売れない",
    "楽天 売れない 原因",
    "楽天 転換率 上がらない",
    "楽天 CVR 改善",
    "楽天 商品ページ 売れない",
    "楽天 アクセスはあるのに購入されない",
  ],
  openGraph: {
    title: "楽天でアクセスはあるのに売れない原因｜転換率(CVR)が上がらない時に見直す4つの壁",
    description:
      "楽天で「アクセスはあるのに売れない」は転換率（CVR）の問題です。商品ページ・価格と送料・レビュー・ささげの4つの壁を、見直す優先順位と自己診断の手順までまとめます。",
    type: "article",
    publishedTime: "2026-04-21",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "楽天でアクセスはあるのに売れない原因｜転換率(CVR)が上がらない時に見直す4つの壁",
  datePublished: "2026-04-21",
  dateModified: "2026-04-21",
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
    "楽天市場で「アクセスはあるのに売れない」状態は、集客ではなく転換率（CVR）の問題です。商品ページ・価格と送料の見せ方・レビュー・ささげ（写真と原稿）という4つの壁を、見直す優先順位と自己診断の手順までまとめます。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/rakuten-traffic-no-sales",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "楽天でアクセスはあるのに売れません。まず何を見直せばいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "アクセスがあるのに売れないのは、集客ではなく転換率（CVR）の問題です。まずは商品ページのファーストビュー（最初の1画面）を見直してください。誰向けの何の商品で、なぜ他店ではなくここで買うべきかが、一目で伝わるかが出発点になります。",
      },
    },
    {
      "@type": "Question",
      name: "アクセスはあるのに売れないのは、商品が悪いからですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "商品自体ではなく「伝わり方」が原因のことが多いです。クリックして見にきた時点で興味はあるため、ページの情報不足・価格や送料の見せ方・レビューへの不安など、購入を止めている要素を取り除けば転換は動きやすくなります。まず伝え方を疑うのが先です。",
      },
    },
    {
      "@type": "Question",
      name: "送料無料にしないと売れないのでしょうか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "一概には言えません。総額（商品代＋送料）が分かりにくいと購入直前で離脱されやすい、という点が本質です。送料込みにするか、送料を分かりやすく明示するか、まとめ買いで送料を相殺するかなど、総額の納得感を作る見せ方が重要です。なお送料の取り扱いは楽天の設定や時期で変わるため、最新の仕様はRMSでご確認ください。",
      },
    },
    {
      "@type": "Question",
      name: "レビューが少ないと、やはり売れにくいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "レビューは購入の不安を下げる材料なので、少ないと転換が伸びにくい傾向があります。数が少ないうちは、ページ側で「使い方・サイズ感・配送・保証」など買う前の不安に先回りして答えることで、レビュー不足を補えます。低評価が目立つ場合は、その指摘内容にページで誠実に答えることが先決です。",
      },
    },
    {
      "@type": "Question",
      name: "いろいろ直しても転換率が上がりません。どうすればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "あちこち同時にいじると、何が効いたか分からなくなり改善が止まりがちです。商品ページ・価格と送料・レビュー・ささげ（写真と原稿）のどこが一番のボトルネックかを一つに絞り、優先順位をつけて検証するのが近道です。自分で切り分けきれない場合は、当社の無料相談で離脱ポイントの特定からお手伝いします。",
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
              転換率・ページ改善
            </span>
            <time dateTime="2026-04-21" className="text-gray-400">
              2026.04.21
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            楽天で「アクセスはあるのに売れない」原因｜
            <br className="hidden md:inline" />
            転換率(CVR)が上がらない時に見直す4つの壁
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            楽天市場で「アクセスはそれなりにあるのに、なぜか売れない」。このとき問題は集客ではなく、<strong className="text-navy-900">転換率（CVR）＝見にきた人がどれだけ買ってくれるか</strong>にあります。クリックして来ている時点で興味はあるのに、最後の一押しで買われていない状態です。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            本記事では、転換が止まる原因を<strong className="text-navy-900">「商品ページ」「価格・送料の見せ方」「レビュー」「ささげ（写真・原稿）」の4つの壁</strong>に分けて整理し、どこから手を付けるべきかの優先順位と、自分で離脱ポイントを切り分ける手順までを、楽天運営支援の現場目線でまとめます。
          </p>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#what" className="hover:text-accent transition-colors">1. アクセスがあるのに売れない＝転換の問題</a></li>
              <li><a href="#page" className="hover:text-accent transition-colors">2. 原因①商品ページ（ファーストビュー・情報不足・スマホ）</a></li>
              <li><a href="#price" className="hover:text-accent transition-colors">3. 原因②価格・送料・同梱の見せ方</a></li>
              <li><a href="#review" className="hover:text-accent transition-colors">4. 原因③レビュー（数・低評価・不安）</a></li>
              <li><a href="#sasage" className="hover:text-accent transition-colors">5. 原因④ささげ（写真・原稿の質）</a></li>
              <li><a href="#priority" className="hover:text-accent transition-colors">6. 優先順位の付け方（自己診断）</a></li>
              <li><a href="#approach" className="hover:text-accent transition-colors">7. 楽天実運営での「転換が動いた」見直しポイント</a></li>
              <li><a href="#limit" className="hover:text-accent transition-colors">8. 自己診断の限界</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">9. よくある質問（FAQ）</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">10. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="what" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. アクセスがあるのに売れない＝転換の問題
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論から言うと、「アクセスはあるのに売れない」は<strong className="text-navy-900">集客の問題ではなく、転換率（CVR）の問題</strong>です。人は来ているのに、その人たちが買うところまで進んでいない状態だからです。
            </p>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">売上 ＝ アクセス数（流入）× 転換率（CVR）× 客単価</strong><br />
                アクセスがあるのに売れない＝<strong className="text-navy-900">転換率（CVR）が低い</strong>、という構図です。
              </p>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              ここを取り違えて広告を増やしても、入口の人数が増えるだけで「買われない」構造は変わりません。むしろ転換しないページに人を流すほど、広告費だけがかさみます。第一原理に立ち返れば、店舗が本当に解きたいのは「来た人に買ってもらう」ことであり、まず<strong className="text-navy-900">どこで買うのをやめているか（離脱ポイント）</strong>を突き止めるのが先です。
            </p>
            <p className="text-gray-700 leading-relaxed">
              なお本記事は<strong className="text-navy-900">「アクセスはあるのに転換しない」ケースに限定</strong>しています。売上全体が伸び悩む構造的な問題は<Link href="/blog/rakuten-sales-not-growing-causes" className="text-accent font-medium underline">楽天で売上が伸びない原因</Link>を、ある時点から売上が急に落ちた場合は<Link href="/blog/rakuten-sales-drop-causes" className="text-accent font-medium underline">楽天で売上が急に下がった原因の特定手順</Link>をご覧ください。集客（流入）そのものを増やしたい場合は<Link href="/blog/rakuten-rpp-roas-improvement" className="text-accent font-medium underline">RPP広告のROAS改善</Link>が参考になります。
            </p>
          </section>

          {/* Section 2 */}
          <section id="page" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. 原因①商品ページ（ファーストビュー・情報不足・スマホ）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、転換が止まる最大の壁は商品ページです。なかでも見直すべきは<strong className="text-navy-900">ファーストビュー・情報不足・スマホ表示</strong>の3点です。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">ファーストビュー（最初の1画面）</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              ページを開いた最初の1画面で、「誰向けの・何の商品か」「なぜ他店ではなくここで買うべきか」が伝わらないと、人はスクロールする前に戻ってしまいます。商品名・メイン画像・価格・一番の強みが、最初の画面で一目で分かるかをまず確認してください。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">情報不足（買う前の不安が残る）</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              サイズ・容量・素材・使い方・配送・保証など、買う前に知りたい情報が抜けていると、「分からないから後で」となって離脱します。よくある質問に先回りして答えるだけでも、転換は動きやすくなります。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">スマホ表示</h3>
            <p className="text-gray-700 leading-relaxed">
              楽天の閲覧の多くはスマホからと言われています（比率は時期・ジャンルで変わるため目安です）。PCで作り込んだページがスマホで読みにくい、画像の文字が小さい、縦に長すぎる、といった状態だと、その大多数を取りこぼします。<strong className="text-navy-900">必ずスマホ実機で、上から下まで通して確認</strong>してください。
            </p>
          </section>

          {/* Section 3 */}
          <section id="price" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. 原因②価格・送料・同梱の見せ方
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、価格そのものより<strong className="text-navy-900">「総額がいくらで、なぜその値段が妥当か」が伝わっているか</strong>が転換を左右します。見せ方の問題であることが少なくありません。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">見せ方の論点</th>
                    <th className="px-4 py-3 text-left font-medium">起きやすい離脱</th>
                    <th className="px-4 py-3 text-left font-medium">考え方</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["送料が分かりにくい", "総額が読めず購入直前で離脱", "送料込み・明示・まとめ買いで相殺など総額の納得感を作る"],
                    ["価格の根拠が無い", "高い／不安で決めきれない", "内容量・品質・保証など値段の理由を併記する"],
                    ["同梱・まとめ買いの提案不足", "1点で離脱・客単価が伸びない", "ついで買い・セット提案で総額の満足度を上げる"],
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
              特に多いのが送料です。商品代だけ見て進んだのに、購入直前で送料が乗って総額が変わると、人は離脱しやすくなります。<strong className="text-navy-900">総額が早い段階で分かる見せ方</strong>にするだけで、転換が変わることがあります。
            </p>
            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※送料や価格の設定方法・表示ルールは楽天の仕様や時期によって変わることがあります。具体的な設定は、必ずRMSの最新情報でご確認ください。本記事は「総額の納得感を作る」という考え方を示すものです。
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section id="review" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. 原因③レビュー（数・低評価・不安）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、レビューは<strong className="text-navy-900">「買って大丈夫か」という不安を下げる材料</strong>です。ここが弱いと、ページが良くても最後の一押しで止まります。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">レビューが少ない</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              数が少ないと判断材料が乏しく、不安で離脱しやすくなります。数を増やす取り組みと並行して、レビューが揃うまでは<strong className="text-navy-900">ページ側で「使い方・サイズ感・配送・保証」など買う前の不安に先回りして答える</strong>ことで、レビュー不足を補えます。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">低評価が目立つ</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              低評価が目立つ位置にあると、アクセスは同じでも転換が落ちます。大切なのは、低評価で指摘されている内容（サイズ違い・説明不足・配送など）に、<strong className="text-navy-900">ページ側で誠実に先回りして答える</strong>ことです。指摘の原因そのものを改善することが先決です。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">不安の解消</h3>
            <p className="text-gray-700 leading-relaxed">
              レビューの役割は突き詰めれば「不安の解消」です。レビューが揃っていなくても、ページで不安を一つずつ潰せれば転換は動きます。「何が不安で買われていないか」を起点に考えるのが本質です。
            </p>
          </section>

          {/* Section 5 */}
          <section id="sasage" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. 原因④ささげ（写真・原稿の質）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、「ささげ」（撮影・採寸・原稿の制作業務）の質は、転換に直結します。実物を触れないネット通販では、<strong className="text-navy-900">写真と原稿が商品そのものの代わり</strong>だからです。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">写真の質</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              暗い・小さい・使用イメージが湧かない写真は、それだけで「良さそうに見えない」状態を作ります。商品単体だけでなく、使っている場面・サイズ感が分かる写真があると、買った後をイメージしやすくなり、転換が動きやすくなります。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">原稿の質</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              スペックの羅列だけでなく、「誰の・どんな悩みを・どう解決するか」が言葉で書かれているかが重要です。買う人が自分ごととして読めるかどうかで、同じ商品でも伝わり方が変わります。
            </p>
            <p className="text-gray-700 leading-relaxed">
              写真と原稿は、商品ページ（原因①）の中身そのものでもあります。ファーストビューや情報不足の改善は、結局のところ<strong className="text-navy-900">ささげの質を上げること</strong>に行き着きます。ここは時間がかかる工程なので、効果の大きい主力商品から手を付けるのが現実的です。
            </p>
          </section>

          {/* Section 6 */}
          <section id="priority" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. 優先順位の付け方（自己診断）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、4つの壁を同時にいじるのではなく、<strong className="text-navy-900">「どこで一番離脱しているか」を一つに絞ってから直す</strong>のが近道です。次の順番で自己診断してください。
            </p>

            {[
              {
                num: "1",
                title: "スマホ実機で主力商品のページを通しで見る",
                body: "まずは買う人と同じ環境で確認します。ファーストビューで離脱しないか、総額（送料込み）が分かるか、不安が残らないかを、上から下まで一気に見ます。ここで多くの違和感が見つかります。",
              },
              {
                num: "2",
                title: "止まっている場所を一つに絞る",
                body: "「最初の画面で戻りたくなる（ページの問題）」「総額が分からず迷う（価格・送料）」「不安で決めきれない（レビュー・情報不足）」のどれが一番大きいかを一つに絞ります。複数あっても、まず最大のボトルネックから。",
              },
              {
                num: "3",
                title: "効果が大きい主力商品から、一つずつ直して見る",
                body: "アクセスが多く売上の柱になる商品から着手します。一度に全部いじると何が効いたか分からなくなるため、変えるのは原則一要素ずつ。直す前後で転換が動いたかを必ず確認します。",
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
                ポイントは<strong className="text-navy-900">「全部直す」ではなく「一番効く一箇所から」</strong>。アクセスが多い主力商品の最大のボトルネックを一つ直すだけでも、店舗全体の転換に効くことがあります。
              </p>
            </div>
          </section>

          {/* Section 7 */}
          <section id="approach" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. 楽天実運営での「転換が動いた」見直しポイント
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここからは一般論ではなく、当社が楽天店舗の運営支援で実際に使っている、<strong className="text-navy-900">転換が動きやすい見直しの考え方</strong>です（具体的な数値は店舗ごとに異なるため示しません）。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              私たちが転換の相談を受けて最初にやるのは、ページの作り込みではありません。<strong className="text-navy-900">「買う人がどこで手を止めているか」を、買う人の目線で上からたどる</strong>ことです。作り手は自分のページに慣れてしまい、来た人がつまずく場所が見えなくなりがちだからです。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">私たちが見ている3つの見直しポイント</h3>
            {[
              {
                num: "1",
                title: "最初の1画面で「自分向けだ」と思わせる",
                body: "ファーストビューで「これは自分の悩みを解決する商品だ」と感じてもらえるか。ここが弱いと、その後をどれだけ作り込んでも読まれません。最初の一画面に手を入れると転換が動きやすい、という実感があります。",
              },
              {
                num: "2",
                title: "総額と不安を、買う前にすべて見せる",
                body: "総額（送料込み）と、買う前の不安（サイズ・配送・保証など）を、購入ボタンを押す前にページ内で解消しておくこと。「あとで分かる」を「先に分かる」に変えるだけで、直前離脱が減りやすくなります。",
              },
              {
                num: "3",
                title: "一度に全部変えず、一要素ずつ検証する",
                body: "あれもこれも同時に変えると、効いた要素が分からず再現できません。変える要素を絞って前後を比べることで、自店にとって何が効くのかという「型」が手元に残ります。",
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
              この「買う人の目線で離脱を一つずつ潰す」やり方は、本来とても手間がかかります。だからこそ私たちは、原稿の下書きや改善案の洗い出しを<Link href="/blog/rakuten-ai-insourcing" className="text-accent font-medium underline">AIを活用して内製化する進め方</Link>で効率化し、最終的な「どこが本当のボトルネックか」の判断は人が握る、と決めています。
            </p>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※ここで紹介しているのは私たちの「考え方・見方」であり、具体的な設定値や個別店舗の固有情報は含みません。実際の見直しは店舗ごとのページと数字を見て行います。離脱ポイントを一つに絞ったことで転換が改善した例もあります。具体的な事例は<Link href="/cases" className="text-accent font-medium underline">導入事例</Link>をご覧ください。
              </p>
            </div>
          </section>

          <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg my-8"><p className="font-bold text-navy-900 mb-2">支援実績から（実際の現場より）</p>
            <p className="text-sm text-gray-700 leading-relaxed mb-3">
              アクセスは前年より大きく伸びているのに売上に変わらなかった高単価ブランドで、値下げをせず「実質値引き」の見せ方に切り替えたところ、転換率が約3倍になり月商が過去最高水準まで伸びた事例があります。また、相場より高い価格帯でレビューが数件しかなかった商品でも、価格の見せ方とレビュー導線を整えただけでセール時の転換率が数倍に改善しました。共通していたのは、集客を増やすより先に「買う前の不安と総額の伝わり方」という離脱ポイントを一つずつ潰したことです。
            </p>
            <Link href="/cases" className="text-accent font-medium underline">公開している事例はこちら</Link></div>

          {/* Section 8 */}
          <section id="limit" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              8. 自己診断の限界
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、自己診断は気づける範囲には強い一方、<strong className="text-navy-900">「作り手が自分のページに慣れてしまう」</strong>という構造的な弱点があります。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              毎日見ているページは、初めて訪れた人がつまずく場所が見えなくなります。「自分には当たり前」の説明不足や、スマホでの読みにくさは、作っている本人ほど気づけません。これは能力の問題ではなく、慣れによる構造的な死角です。
            </p>
            <p className="text-gray-700 leading-relaxed">
              また、転換が止まる原因は<strong className="text-navy-900">ページ・価格・レビュー・ささげが複合している</strong>ことが多く、一つ直しても戻りきらないケースがあります。最初に見つけた一つで納得して止まりやすいのも、自己診断の限界です。手を打っても転換が動かないときは、<strong className="text-navy-900">買う人の目線を持った第三者に、離脱ポイントを見てもらう</strong>のが近道になります。
            </p>
          </section>

          {/* Section 9 / FAQ */}
          <section id="faq" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              9. よくある質問（FAQ）
            </h2>

            <div className="space-y-4">
              {[
                {
                  q: "楽天でアクセスはあるのに売れません。まず何を見直せばいいですか？",
                  a: "アクセスがあるのに売れないのは、集客ではなく転換率（CVR）の問題です。まずは商品ページのファーストビュー（最初の1画面）を見直してください。誰向けの何の商品で、なぜ他店ではなくここで買うべきかが、一目で伝わるかが出発点になります。",
                },
                {
                  q: "アクセスはあるのに売れないのは、商品が悪いからですか？",
                  a: "商品自体ではなく「伝わり方」が原因のことが多いです。クリックして見にきた時点で興味はあるため、ページの情報不足・価格や送料の見せ方・レビューへの不安など、購入を止めている要素を取り除けば転換は動きやすくなります。まず伝え方を疑うのが先です。",
                },
                {
                  q: "送料無料にしないと売れないのでしょうか？",
                  a: "一概には言えません。総額（商品代＋送料）が分かりにくいと購入直前で離脱されやすい、という点が本質です。送料込みにするか、送料を分かりやすく明示するか、まとめ買いで送料を相殺するかなど、総額の納得感を作る見せ方が重要です。なお送料の取り扱いは楽天の設定や時期で変わるため、最新の仕様はRMSでご確認ください。",
                },
                {
                  q: "レビューが少ないと、やはり売れにくいですか？",
                  a: "レビューは購入の不安を下げる材料なので、少ないと転換が伸びにくい傾向があります。数が少ないうちは、ページ側で「使い方・サイズ感・配送・保証」など買う前の不安に先回りして答えることで、レビュー不足を補えます。低評価が目立つ場合は、その指摘内容にページで誠実に答えることが先決です。",
                },
                {
                  q: "いろいろ直しても転換率が上がりません。どうすればいいですか？",
                  a: "あちこち同時にいじると、何が効いたか分からなくなり改善が止まりがちです。商品ページ・価格と送料・レビュー・ささげ（写真と原稿）のどこが一番のボトルネックかを一つに絞り、優先順位をつけて検証するのが近道です。自分で切り分けきれない場合は、当社の無料相談で離脱ポイントの特定からお手伝いします。",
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
              楽天で「アクセスはあるのに売れない」ときの鉄則は、<strong className="text-navy-900">「集客ではなく転換を疑い、離脱ポイントを一つに絞って直す」</strong>ことです。転換が止まる壁は、商品ページ・価格と送料の見せ方・レビュー・ささげ（写真と原稿）の4つ。スマホ実機で主力商品を通しで見て、一番大きなボトルネックから一要素ずつ直すのが近道です。一方で、作り手は自分のページに慣れて死角が生まれやすく、原因が複合していると一つ直しても戻りきりません。手を打っても転換が動かないときは、買う人の目線を持った第三者に見てもらうのが結果的に早い解決につながります。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "出発点",
                    value: "アクセスはあるのに売れない＝転換率（CVR）の問題",
                  },
                  {
                    label: "4つの壁",
                    value: "商品ページ・価格と送料の見せ方・レビュー・ささげ",
                  },
                  {
                    label: "ページの要点",
                    value: "ファーストビュー・情報不足・スマホ表示を見直す",
                  },
                  {
                    label: "価格・送料",
                    value: "総額の納得感を、買う前に分かる形で見せる",
                  },
                  {
                    label: "優先順位",
                    value: "離脱を一つに絞り、主力商品から一要素ずつ直す",
                  },
                  {
                    label: "自己診断の限界",
                    value: "作り手は死角が生まれ、複合要因は見落としやすい",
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
                  slug: "rakuten-sales-not-growing-causes",
                  title: "楽天で売上が上がらない原因とは｜伸び悩みを集客・転換・リピートに分けて構造で見つける",
                },
                {
                  slug: "rakuten-sales-drop-causes",
                  title: "楽天で売上が急に下がった原因の特定手順｜まず見る順番と切り分けチェックフロー",
                },
                {
                  slug: "rakuten-rpp-roas-improvement",
                  title: "楽天RPP広告のROASを改善する｜赤字を止めて費用対効果を上げる考え方",
                },
                {
                  slug: "rakuten-ai-insourcing",
                  title: "楽天運営のAI内製化とは｜商品ページ・RPP広告・月次レポートを人とAIのハイブリッドで型にする方法",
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
