import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "売れる楽天商品ページの作り方｜ファーストビュー・訴求順・スマホ最適化の手順",
  description:
    "楽天で売れる商品ページの作り方を、コピペで使える構成テンプレと番号手順で解説。ファーストビューの要素順、ベネフィット→証拠→不安解消→CTAの訴求順、スマホ最適化チェック、価格・送料・同梱の見せ方、レビュー・Q&Aの活かし方まで、今日直せるチェックリスト付きでまとめます。",
  keywords: [
    "楽天 商品ページ 作り方",
    "楽天 商品ページ 売れる",
    "楽天 商品ページ テンプレート",
    "楽天 ファーストビュー",
    "楽天 商品ページ スマホ",
    "楽天 CVR 改善",
  ],
  openGraph: {
    title: "売れる楽天商品ページの作り方｜ファーストビュー・訴求順・スマホ最適化の手順",
    description:
      "楽天で売れる商品ページの作り方を、コピペで使える構成テンプレと番号手順で解説。ファーストビューの要素順、訴求の順番、スマホ最適化、価格・送料の見せ方、レビュー活用まで実務目線でまとめます。",
    type: "article",
    publishedTime: "2026-04-25",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "売れる楽天商品ページの作り方｜ファーストビュー・訴求順・スマホ最適化の手順",
  datePublished: "2026-04-25",
  dateModified: "2026-04-25",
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
    "楽天で売れる商品ページの作り方を、コピペで使える構成テンプレと番号手順で解説。ファーストビューの要素順、ベネフィット→証拠→不安解消→CTAの訴求順、スマホ最適化チェック、価格・送料・同梱の見せ方、レビュー・Q&Aの活かし方までまとめます。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/rakuten-product-page-guide",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "楽天の商品ページは、まずどこから直せばいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "最初に直すべきはファーストビュー（最初に画面に入る範囲）です。「何が・誰の・どんな悩みに良いのか」を3秒で伝えられているかを確認してください。ここで離脱されると、下に何を書いても読まれません。まずメイン画像とキャッチコピーの組み合わせから見直すのが効果的です。",
      },
    },
    {
      "@type": "Question",
      name: "商品ページに載せる情報の順番に、決まった型はありますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "おすすめは「ベネフィット→証拠→不安解消→CTA（行動喚起）」の順です。先に得られる結果（ベネフィット）を示し、次にレビューや実績で裏づけ、買う前の不安を先回りで消し、最後に購入への一押しを置きます。スペックの羅列から始めると、価値が伝わる前に離脱されやすくなります。",
      },
    },
    {
      "@type": "Question",
      name: "スマホ表示は、具体的に何を確認すればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "実機のスマホで自店ページを開き、1枚目の画像で内容が伝わるか、文字が指で読めるサイズか、横スクロールが発生しないか、PCでしか見えない情報がないか、を確認してください。楽天では多くの購入がスマホ経由と言われており、スマホで読めないページは機会損失に直結します。",
      },
    },
    {
      "@type": "Question",
      name: "価格や送料は、どう見せると不安が減りますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "「総額でいくらか」「送料は無料か有料か」「いつ届くか」を、買い手が探さなくても目に入る位置にまとめて示すことです。送料や納期が分かりにくいと、カート前で手が止まりやすくなります。表示する価格・送料・納期は、実際の設定と必ず一致させてください。",
      },
    },
    {
      "@type": "Question",
      name: "ページを直しても売れないときは、どうすればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ページ以外（アクセス自体が少ない、価格競争で負けている等）に原因があるか、複数の要因が絡んでいる可能性があります。アクセスはあるのに売れないのか、そもそもアクセスが少ないのかを切り分けるのが先決です。切り分けが難しい場合は、現状の数字をもとにプロと一緒に原因を特定するのが近道です。当社の無料相談では、原因の切り分けからお手伝いします。",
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
              商品ページ・CVR改善
            </span>
            <time dateTime="2026-04-25" className="text-gray-400">
              2026.04.25
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            売れる楽天商品ページの作り方｜
            <br className="hidden md:inline" />
            ファーストビュー・訴求の順番・スマホ最適化の手順
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            売れる楽天の商品ページは、デザインの良し悪しではなく<strong className="text-navy-900">「伝える順番」</strong>で決まります。結論から言うと、(1) ファーストビューで3秒で価値を伝え、(2) ベネフィット→証拠→不安解消→CTAの順で訴求し、(3) スマホで読めるかを必ず実機で確認する。この3点を押さえるだけで、同じ商品でも反応は変わります。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            本記事では、コピペでそのまま使える<strong className="text-navy-900">構成テンプレ・番号手順・チェックリスト</strong>を中心に、商品ページの作り方を実務目線でまとめます。今日から直せる形にしているので、自店のページを横に開きながら順に見直してみてください。
          </p>

          {/* この記事でわかること */}
          <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">この記事でわかること</p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>・売れる商品ページの全体構成（コピペで使える型）</li>
              <li>・ファーストビューに入れる要素の順番と具体手順</li>
              <li>・ベネフィット→証拠→不安解消→CTAの訴求順</li>
              <li>・スマホで確認する具体ポイントのチェックリスト</li>
              <li>・価格・送料・同梱の見せ方、レビュー・Q&Aの活かし方</li>
            </ul>
          </div>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#structure" className="hover:text-accent transition-colors">1. 売れる商品ページの全体構成（型）</a></li>
              <li><a href="#firstview" className="hover:text-accent transition-colors">2. ①ファーストビューの作り方（3秒で伝える）</a></li>
              <li><a href="#order" className="hover:text-accent transition-colors">3. ②訴求の順番（ベネフィット→証拠→不安解消→CTA）</a></li>
              <li><a href="#mobile" className="hover:text-accent transition-colors">4. ③スマホ最適化（具体チェック）</a></li>
              <li><a href="#price" className="hover:text-accent transition-colors">5. ④価格・送料・同梱の見せ方</a></li>
              <li><a href="#review" className="hover:text-accent transition-colors">6. ⑤レビュー・Q&Aの活かし方</a></li>
              <li><a href="#checklist" className="hover:text-accent transition-colors">7. 今日直せるチェックリスト</a></li>
              <li><a href="#insight" className="hover:text-accent transition-colors">8. 転換が動いた商品ページ見直しの勘所</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">9. よくある質問（FAQ）</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">10. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="structure" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. 売れる商品ページの全体構成（型）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、売れる商品ページには<strong className="text-navy-900">上から下への決まった流れ</strong>があります。買い手の頭の中で起きる「これ何？→自分に良さそう→本当に？→不安ない？→じゃあ買う」という順番に、ページの並びを合わせるのが基本です。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              まずは、そのまま流用できる全体構成テンプレを示します。自店ページのブロックがこの順番になっているかを照らし合わせてください。
            </p>

            <div className="bg-gray-50 rounded-xl p-6 mb-6">
              <p className="text-sm font-bold text-navy-900 mb-3">▼ 商品ページ 構成テンプレ（コピペ可・上から順）</p>
              <ol className="space-y-2 text-sm text-gray-700">
                <li><strong className="text-navy-900">1. ファーストビュー</strong>：メイン画像＋キャッチ（何が・誰の・どの悩みに）</li>
                <li><strong className="text-navy-900">2. ベネフィット</strong>：使うとどうなるか（得られる結果を先に）</li>
                <li><strong className="text-navy-900">3. 証拠</strong>：レビュー・販売実績・ビフォーアフター・受賞歴など</li>
                <li><strong className="text-navy-900">4. 商品の詳細</strong>：特徴・スペック・使い方（ここで初めて細部）</li>
                <li><strong className="text-navy-900">5. 不安解消</strong>：よくある質問・返品/保証・サイズ感・素材</li>
                <li><strong className="text-navy-900">6. 価格・送料・納期</strong>：総額・送料・いつ届くかを明確に</li>
                <li><strong className="text-navy-900">7. CTA（行動喚起）</strong>：「カゴに入れる」への一押し・限定要素</li>
              </ol>
            </div>

            <p className="text-gray-700 leading-relaxed">
              よくある失敗は、4の「スペックの羅列」から始めてしまうことです。価値が伝わる前に細部を並べると、買い手は「自分に関係ある商品か」を判断できないまま離脱します。<strong className="text-navy-900">細部は後回し、価値が先</strong>。これが全体構成の第一原理です。なお、アクセスはあるのに売れない、という状態が続く場合は、ページ単体ではなく<Link href="/blog/rakuten-traffic-no-sales" className="text-accent font-medium underline">アクセスはあるのに売れない原因の切り分け</Link>もあわせて確認してください。
            </p>
          </section>

          {/* Section 2 */}
          <section id="firstview" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. ①ファーストビューの作り方（3秒で伝える）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、ファーストビューの役割はただ一つ、<strong className="text-navy-900">「何が・誰の・どんな悩みに良いのか」を3秒で伝えて、続きを読む気にさせること</strong>です。ここで伝わらなければ、以降の内容はほぼ読まれません。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              ファーストビューとは、ページを開いて最初にスクロールせずに見える範囲のことです。ここに入れる要素には、効きやすい順番があります。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">ファーストビューに入れる要素の順番</h3>
            <div className="bg-gray-50 rounded-xl p-6 mb-6">
              <ol className="space-y-3 text-sm text-gray-700">
                <li><strong className="text-navy-900">1. 何の商品か（一目で分かる主役画像）</strong><br />商品が主役で写っている。背景や装飾で主役を埋もれさせない。</li>
                <li><strong className="text-navy-900">2. 誰のためか（ターゲットの明示）</strong><br />「○○で困っている方へ」など、自分ごと化できる一言。</li>
                <li><strong className="text-navy-900">3. どの悩みが解決するか（ベネフィット一言）</strong><br />「これで○○が△△になる」を、機能ではなく結果で。</li>
                <li><strong className="text-navy-900">4. 選ばれている理由（端的な証拠）</strong><br />レビュー件数・実績・ランキングなど、画像内に小さく一点。</li>
                <li><strong className="text-navy-900">5. 価格・送料の手がかり</strong><br />総額の目安や「送料無料」など、判断材料を早めに。</li>
              </ol>
            </div>

            <h3 className="text-lg font-bold text-navy-900 mb-4">作る手順（番号どおりに進める）</h3>
            <div className="space-y-6 mb-6">
              {[
                {
                  num: "1",
                  title: "1枚目の画像で「何か」を確定させる",
                  body: "サムネイルにもなる1枚目は、商品が主役で、何の商品かが一瞬で分かることを最優先にします。雰囲気写真は2枚目以降に回します。",
                },
                {
                  num: "2",
                  title: "キャッチコピーを「結果」で書く",
                  body: "「高性能○○」ではなく「○○が△△になる」と、買い手が得る結果で書きます。機能名は、結果を伝えたあとに添えます。",
                },
                {
                  num: "3",
                  title: "誰向けかを一言で添える",
                  body: "「○○な方へ」とターゲットを一言入れると、当てはまる人が自分ごととして読み進めてくれます。",
                },
                {
                  num: "4",
                  title: "証拠を一点だけ置く",
                  body: "レビュー件数やランキング実績などを、欲張らず一点だけ。盛りすぎると逆にうるさく、信頼を下げます（実際の数値・事実のみ）。",
                },
                {
                  num: "5",
                  title: "スマホ実機で3秒テストする",
                  body: "実機のスマホで開き、3秒見て「何が・誰に・どう良いか」が言えるかを声に出して確認します。言えなければ作り直しです。",
                },
              ].map((item) => (
                <div key={item.num}>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-accent text-white text-sm font-bold w-7 h-7 rounded-full flex items-center justify-center shrink-0">{item.num}</span>
                    <h4 className="text-base font-bold text-navy-900">{item.title}</h4>
                  </div>
                  <p className="text-gray-700 leading-relaxed ml-10">{item.body}</p>
                </div>
              ))}
            </div>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">3秒テストのコピペ用チェック</strong>：「① 何の商品か言える／② 誰向けか言える／③ どう良いか言える／④ 主役が埋もれていない／⑤ スマホで文字が読める」── 5つすべてYESになるまで直す。
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section id="order" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. ②訴求の順番（ベネフィット→証拠→不安解消→CTA）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、商品ページの中身は<strong className="text-navy-900">「ベネフィット→証拠→不安解消→CTA」</strong>の順に並べると、買い手の納得の流れに沿って読み進めてもらえます。順番が逆になると、価値が伝わる前にスペックや価格で判断され、離脱されやすくなります。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">順番</th>
                    <th className="px-4 py-3 text-left font-medium">伝えること</th>
                    <th className="px-4 py-3 text-left font-medium">書き方の例（自店向けに置き換え）</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["1", "ベネフィット（得られる結果）", "「使うと○○が△△になる」を最初に。機能ではなく結果で。"],
                    ["2", "証拠（本当？に答える）", "レビュー・販売実績・ビフォーアフター・第三者評価など事実で裏づけ。"],
                    ["3", "不安解消（買う前の不安を先回り）", "サイズ感・素材・返品/保証・使い方の疑問を先に潰す。"],
                    ["4", "CTA（行動喚起）", "「今すぐカゴに入れる」への一押し。在庫・期間など実在の理由を添える。"],
                  ].map((row) => (
                    <tr key={row[0]} className="border-t border-gray-200">
                      <td className="px-4 py-3 text-center font-bold text-accent">{row[0]}</td>
                      <td className="px-4 py-3 text-navy-900 font-medium">{row[1]}</td>
                      <td className="px-4 py-3 text-gray-700">{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="text-lg font-bold text-navy-900 mb-4">なぜこの順番なのか</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              買い手はまず「自分にとって良いか（ベネフィット）」を知りたがり、良さそうだと思うと「本当か（証拠）」を確かめ、欲しくなると「失敗しないか（不安）」が気になり、不安が消えて初めて買います。この心の動きに逆らわず並べるのが、最も自然で離脱の少ない構成です。
            </p>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm font-bold text-navy-900 mb-3">▼ そのまま使える見出しテンプレ</p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>・「このページの商品で、あなたの○○が変わります」（ベネフィット）</li>
                <li>・「実際に選ばれています（レビュー・実績）」（証拠）</li>
                <li>・「買う前のよくある疑問にお答えします」（不安解消）</li>
                <li>・「在庫・お届けの確認はこちら／カゴに入れる」（CTA）</li>
              </ul>
            </div>
          </section>

          {/* Section 4 */}
          <section id="mobile" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. ③スマホ最適化（具体チェック）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、商品ページは<strong className="text-navy-900">必ず実機のスマホで確認する</strong>のが鉄則です。楽天では多くの購入がスマホ経由と言われており、PCできれいに見えてもスマホで崩れていれば、その分がそのまま機会損失になります。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここでは、自店ページをスマホで開きながら、上から順に確認できる具体チェックを用意しました。コピペして、できていない項目だけ直してください。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">スマホで確認する具体ポイント</h3>
            <div className="bg-gray-50 rounded-xl p-6 mb-6">
              <ol className="space-y-3 text-sm text-gray-700">
                <li><strong className="text-navy-900">1. 1枚目の画像だけで内容が伝わるか</strong><br />スクロールせず、最初の画面で「何の商品か」が分かるか。</li>
                <li><strong className="text-navy-900">2. 文字が指で読めるサイズか</strong><br />拡大しないと読めない小さい文字を画像内に詰め込んでいないか。</li>
                <li><strong className="text-navy-900">3. 横スクロールが発生していないか</strong><br />画像や表が画面幅をはみ出して、横に動かさないと見えない箇所がないか。</li>
                <li><strong className="text-navy-900">4. PCでしか見えない情報がないか</strong><br />重要な情報がPC専用の表組みなどに入り、スマホで欠けていないか。</li>
                <li><strong className="text-navy-900">5. 価格・送料・納期がすぐ目に入るか</strong><br />スクロールを繰り返さなくても、総額や送料の手がかりに到達できるか。</li>
                <li><strong className="text-navy-900">6. ボタン・リンクが指で押せる間隔か</strong><br />リンクやボタンが近すぎて誤タップしやすくなっていないか。</li>
                <li><strong className="text-navy-900">7. 縦に長すぎて結論にたどり着けないか</strong><br />延々とスクロールしないと購入判断ができない構成になっていないか。</li>
              </ol>
            </div>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                確認は<strong className="text-navy-900">自分のスマホ実機</strong>で行うのが基本です。PCの画面縮小では、文字の読みやすさや誤タップの起きやすさまでは再現できません。可能なら、家族や同僚など別の人にも一度触ってもらうと、自分では気づけない引っかかりが見つかります。なお、楽天の表示仕様や推奨環境は変わることがあるため、細かな仕様は楽天公式（RMSのお知らせ）の最新情報もあわせてご確認ください。
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section id="price" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. ④価格・送料・同梱の見せ方
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、価格まわりは<strong className="text-navy-900">「総額・送料・納期を、探さなくても目に入る位置に」</strong>まとめて見せるのが基本です。買い手がカゴ前で手を止める大きな理由は、最終的にいくら払うのか・いつ届くのかが分かりにくいことです。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">見せる項目</th>
                    <th className="px-4 py-3 text-left font-medium">買い手の不安</th>
                    <th className="px-4 py-3 text-left font-medium">見せ方のポイント</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["総額（最終的に払う額）", "結局いくら？", "本体価格だけでなく、目安の総額が分かるようにする"],
                    ["送料（無料か・いくらか）", "送料で高くなる？", "無料/有料・条件（○円以上で無料など）を明確に"],
                    ["納期（いつ届くか）", "間に合う？", "発送目安・お届け目安を分かりやすい位置に"],
                    ["同梱・セット内容", "何が届く？", "セット内容・同梱物を画像とテキストの両方で"],
                    ["まとめ買い・セット提案", "もっとお得は？", "関連商品やセットを押しつけずに自然に提示"],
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
              同梱・セット内容は、文章だけでなく<strong className="text-navy-900">画像でも「何が届くか」を一目で分かるように</strong>すると、届いてからのギャップによる低評価レビューを減らせます。まとめ買いやセットの提案は、買い手の役に立つ範囲で自然に置き、押し売りに見えないことが大切です。
            </p>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">注意（整合性）</strong>：ページに表示する価格・送料・納期・セット内容は、実際の設定と<strong className="text-navy-900">必ず一致</strong>させてください。表示と実際が食い違うと、信頼を失うだけでなく、低評価レビューやトラブルの原因になります。価格・送料・在庫の見直しと合わせて売上構造を整えたい場合は、<Link href="/blog/rakuten-sales-improvement-guide" className="text-accent font-medium underline">楽天の売上改善ガイド</Link>もあわせてご覧ください。
              </p>
            </div>
          </section>

          {/* Section 6 */}
          <section id="review" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. ⑤レビュー・Q&Aの活かし方
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、レビューとよくある質問（Q&A）は<strong className="text-navy-900">「買い手の不安を、買い手の言葉で先回りして消す」</strong>ための最強の素材です。自分で書いた説明文より、実際の声のほうが信頼されやすいからです。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">レビューの活かし方（手順）</h3>
            <div className="bg-gray-50 rounded-xl p-6 mb-6">
              <ol className="space-y-2 text-sm text-gray-700">
                <li><strong className="text-navy-900">1. よく出る不安をレビューから拾う</strong>：サイズ感・使い勝手・配送など、繰り返し出る声を集める。</li>
                <li><strong className="text-navy-900">2. その不安に答える内容をページに足す</strong>：「サイズ感が不安」が多ければ、寸法や着用イメージを追加。</li>
                <li><strong className="text-navy-900">3. 良いレビューは証拠として要点を引用</strong>：実際の声を、誇張せず事実のまま証拠ブロックに。</li>
                <li><strong className="text-navy-900">4. 低評価レビューには改善で応える</strong>：指摘された点を商品・説明・梱包の改善につなげる。</li>
              </ol>
            </div>

            <h3 className="text-lg font-bold text-navy-900 mb-4">Q&A（よくある質問）の作り方</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              問い合わせやレビューで実際に多かった疑問を、そのままQ&Aにします。買う前に必ず気になる「サイズ・素材・使い方・返品/保証・納期」あたりは、質問が来ていなくても先回りで載せておくと、不安で離脱する人を減らせます。
            </p>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                ポイントは、<strong className="text-navy-900">レビュー対応とページ改善を切り離さないこと</strong>です。低評価が増えると転換率が落ちやすいため、声を集めて直す→ページに反映する、というループを回し続けることが、売れるページを保つ近道になります。
              </p>
            </div>
          </section>

          {/* Section 7 / Checklist */}
          <section id="checklist" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. 今日直せるチェックリスト
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、まずは<strong className="text-navy-900">この10項目を上から確認し、できていないものだけ直す</strong>のが最短です。自店ページを開き、コピペして使ってください。
            </p>

            <ul className="space-y-3 mb-8">
              {[
                "1枚目の画像だけで「何の商品か」がスマホで一目で分かる",
                "キャッチコピーが機能ではなく「得られる結果」で書かれている",
                "誰向けの商品かが一言で示されている",
                "ベネフィット→証拠→不安解消→CTAの順に並んでいる",
                "レビュー・実績などの証拠が、誇張なく事実で示されている",
                "サイズ・素材・返品/保証など買う前の不安に先回りで答えている",
                "総額・送料・納期が、探さなくても目に入る位置にある",
                "セット内容・同梱物が画像とテキストの両方で分かる",
                "スマホ実機で横スクロール・小さすぎる文字・誤タップがない",
                "表示している価格・送料・納期・内容が実際の設定と一致している",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <p className="text-gray-700 leading-relaxed">
              一度に全部直そうとせず、<strong className="text-navy-900">影響の大きいファーストビューとスマホ表示から</strong>着手するのがおすすめです。ページ改善を続けるには、誰が・いつ・何を直したかを残せる状態にしておくと振り返りが楽になります（<Link href="/blog/rakuten-ai-insourcing" className="text-accent font-medium underline">楽天運営のAI内製化</Link>の考え方も参考に）。
            </p>
          </section>

          {/* Section 8 / Unique */}
          <section id="insight" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              8. 転換が動いた商品ページ見直しの勘所（当社の現場知見）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここからは一般論ではなく、当社が支援現場で実際に商品ページを見直すときに使っている<strong className="text-navy-900">勘所（定性的な考え方）</strong>です。具体的な設定値や個別店舗の固有情報は含みませんが、どこを見れば転換が動きやすいか、という観察に基づく視点です。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">私たちが最初に見る3つの勘所</h3>
            {[
              {
                num: "1",
                title: "上から下まで足し算ではなく、まず引き算で見る",
                body: "売れないページの多くは、情報が足りないのではなく多すぎます。最初にやるのは追加ではなく、ファーストビューで主役を埋もれさせている要素を削ること。価値が伝わる前のノイズを消すと、同じ内容でも伝わり方が変わります。",
              },
              {
                num: "2",
                title: "「スペックが先・価値が後」になっていないかを疑う",
                body: "現場でよく見るのが、商品の細かい仕様から始まり、得られる結果が下のほうにある構成です。順番を「ベネフィット→証拠」に入れ替えるだけで、読み進めてもらえる範囲が変わることがあります。デザインを変える前に、まず順番を疑います。",
              },
              {
                num: "3",
                title: "PCではなくスマホ実機で、買い手として一度買ってみる",
                body: "支援に入ると、まず自分のスマホで、買い手になったつもりでカゴ前まで進めます。すると、総額が分かりにくい・送料が探せない・文字が読めないといった、PCでは見えなかった引っかかりが必ず出てきます。直すべき箇所は、たいてい机上の分析より実機の体験で見つかります。",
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
              <p className="text-sm text-gray-700 leading-relaxed">
                ※ここで紹介しているのは私たちの「見方・考え方」であり、成果を保証するものではありません。実際の見直しは店舗ごとの数字とページを見て行います。商品ページを直しても動かないときは、アクセスや価格など別の要因が絡んでいることもあります。具体的な支援の様子は<Link href="/cases" className="text-accent font-medium underline">導入事例</Link>もご覧ください。
              </p>
            </div>
          </section>

          <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg my-8"><p className="font-bold text-navy-900 mb-2">支援実績から（実際の現場より）</p>
            <p className="text-sm text-gray-700 leading-relaxed mb-3">
              相場より高い価格帯でレビューもまだ数件しかなかった商品で、価格の見せ方とレビュー導線、サムネイルを整え直したところ、セール時の転換率が数倍に改善した事例があります。また、アクセスは前年より大きく伸びているのに売上に変わらなかった高単価ブランドでは、値下げをせず「実質値引き」の設計に切り替えることで、転換率が約3倍になり月商が過去最高水準まで伸びました。いずれも、デザインの刷新ではなく「価値と価格の伝わり方」を直したことが転換点でした。
            </p>
            <Link href="/cases" className="text-accent font-medium underline">公開している事例はこちら</Link></div>

          {/* Section 9 / FAQ */}
          <section id="faq" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              9. よくある質問（FAQ）
            </h2>

            <div className="space-y-4">
              {[
                {
                  q: "楽天の商品ページは、まずどこから直せばいいですか？",
                  a: "最初に直すべきはファーストビュー（最初に画面に入る範囲）です。「何が・誰の・どんな悩みに良いのか」を3秒で伝えられているかを確認してください。ここで離脱されると、下に何を書いても読まれません。まずメイン画像とキャッチコピーの組み合わせから見直すのが効果的です。",
                },
                {
                  q: "商品ページに載せる情報の順番に、決まった型はありますか？",
                  a: "おすすめは「ベネフィット→証拠→不安解消→CTA（行動喚起）」の順です。先に得られる結果（ベネフィット）を示し、次にレビューや実績で裏づけ、買う前の不安を先回りで消し、最後に購入への一押しを置きます。スペックの羅列から始めると、価値が伝わる前に離脱されやすくなります。",
                },
                {
                  q: "スマホ表示は、具体的に何を確認すればいいですか？",
                  a: "実機のスマホで自店ページを開き、1枚目の画像で内容が伝わるか、文字が指で読めるサイズか、横スクロールが発生しないか、PCでしか見えない情報がないか、を確認してください。楽天では多くの購入がスマホ経由と言われており、スマホで読めないページは機会損失に直結します。",
                },
                {
                  q: "価格や送料は、どう見せると不安が減りますか？",
                  a: "「総額でいくらか」「送料は無料か有料か」「いつ届くか」を、買い手が探さなくても目に入る位置にまとめて示すことです。送料や納期が分かりにくいと、カート前で手が止まりやすくなります。表示する価格・送料・納期は、実際の設定と必ず一致させてください。",
                },
                {
                  q: "ページを直しても売れないときは、どうすればいいですか？",
                  a: "ページ以外（アクセス自体が少ない、価格競争で負けている等）に原因があるか、複数の要因が絡んでいる可能性があります。アクセスはあるのに売れないのか、そもそもアクセスが少ないのかを切り分けるのが先決です。切り分けが難しい場合は、現状の数字をもとにプロと一緒に原因を特定するのが近道です。当社の無料相談では、原因の切り分けからお手伝いします。",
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
              売れる楽天商品ページの鉄則は、<strong className="text-navy-900">「価値を先に、細部は後に」</strong>です。ファーストビューで3秒で価値を伝え、ベネフィット→証拠→不安解消→CTAの順で訴求し、必ずスマホ実機で読めるかを確認する。価格・送料・納期は探さなくても目に入る位置にまとめ、レビューとQ&Aで買い手の不安を先回りで消す。これらは特別な技術ではなく、買い手の心の動きに並びを合わせるだけです。まずはチェックリストの上から、影響の大きいファーストビューとスマホ表示から直してみてください。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "全体構成",
                    value: "ファーストビュー→ベネフィット→証拠→詳細→不安解消→価格→CTA",
                  },
                  {
                    label: "ファーストビュー",
                    value: "何が・誰の・どの悩みに良いかを3秒で伝える",
                  },
                  {
                    label: "訴求の順番",
                    value: "ベネフィット→証拠→不安解消→CTA",
                  },
                  {
                    label: "スマホ最適化",
                    value: "実機で1枚目・文字サイズ・横スクロール・誤タップを確認",
                  },
                  {
                    label: "価格の見せ方",
                    value: "総額・送料・納期を目に入る位置に、実設定と一致",
                  },
                  {
                    label: "レビュー活用",
                    value: "不安を買い手の言葉で先回りして消す",
                  },
                ].map((item) => (
                  <div key={item.label} className="bg-white rounded-lg p-4 border border-gray-100">
                    <p className="text-xs text-accent font-bold mb-1">{item.label}</p>
                    <p className="text-sm text-gray-700">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 bg-accent/5 border border-accent/20 rounded-xl p-6 text-center">
              <p className="text-gray-700 leading-relaxed mb-4">
                ページを直してもなかなか転換が動かない、原因がページなのか他にあるのか切り分けたい。そんなときは、現状の数字をもとに一緒に原因を特定するところからお手伝いします。
              </p>
              <Link
                href="/contact"
                className="inline-block bg-accent text-white font-bold px-6 py-3 rounded-lg hover:opacity-90 transition-opacity"
              >
                無料相談で原因の切り分けから相談する
              </Link>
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
                  title: "楽天でアクセスはあるのに売れない｜原因の切り分けと改善の手順",
                },
                {
                  slug: "rakuten-seo-guide",
                  title: "楽天SEOの基本｜楽天内検索で見つけてもらうための実践ガイド",
                },
                {
                  slug: "rakuten-sales-improvement-guide",
                  title: "楽天の売上改善ガイド｜集客×転換×リピートで売上を伸ばす全体像",
                },
                {
                  slug: "rakuten-ai-insourcing",
                  title: "楽天運営のAI内製化｜AIに下書きさせ人が確定するハイブリッドの進め方",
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
