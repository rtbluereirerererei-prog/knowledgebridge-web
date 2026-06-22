import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "楽天の売上を上げる方法【総合ガイド】｜アクセス×転換率×客単価×リピートで考える売上の上げ方",
  description:
    "楽天市場の売上を上げる方法を体系的に解説する総合ガイド。売上を「アクセス×転換率×客単価×リピート」の4レバーに分解し、集客・転換・客単価・リピートそれぞれの打ち手と、どこから手をつけるべきかの優先順位（ボトルネック）の見つけ方までまとめます。各論は個別記事へ。",
  keywords: [
    "楽天 売上 上げ方",
    "楽天 売上 上げる方法",
    "楽天 売上アップ",
    "楽天 売上を伸ばす",
    "楽天 アクセス 増やす",
    "楽天 転換率 上げる",
  ],
  openGraph: {
    title: "楽天の売上を上げる方法【総合ガイド】｜アクセス×転換率×客単価×リピートで考える売上の上げ方",
    description:
      "楽天の売上を上げる方法を体系的に整理。売上を4レバーに分解し、集客・転換・客単価・リピートの打ち手と、ボトルネックから優先順位をつける考え方までまとめる総合ガイドです。",
    type: "article",
    publishedTime: "2026-04-19",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "楽天の売上を上げる方法【総合ガイド】｜アクセス×転換率×客単価×リピートで考える売上の上げ方",
  datePublished: "2026-04-19",
  dateModified: "2026-04-19",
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
    "楽天市場の売上を上げる方法を体系的に解説する総合ガイド。売上を「アクセス×転換率×客単価×リピート」の4レバーに分解し、集客・転換・客単価・リピートそれぞれの打ち手と、どこから手をつけるべきかの優先順位の見つけ方までまとめます。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/rakuten-sales-improvement-guide",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "楽天の売上を上げるには、まず何から手をつければいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "やみくもに施策を増やす前に、まず売上を「アクセス×転換率×客単価×リピート」の4つに分解し、どれが弱いか（ボトルネック）を見つけてください。一番詰まっている箇所から手をつけるのが、最も効率よく売上を伸ばす近道です。アクセスは多いのに転換率が低い店と、そもそもアクセスが少ない店では、打つべき手がまったく異なります。",
      },
    },
    {
      "@type": "Question",
      name: "アクセスを増やすのと転換率を上げるのは、どちらを優先すべきですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "店舗の状態によります。アクセスは十分にあるのに買われていない（転換率が低い）なら、まずページ・価格・レビューの改善が優先です。逆に転換率は悪くないのにアクセスが少ないなら、検索や広告での集客が優先になります。どちらが弱いかを数字で確認してから決めるのが原則です。",
      },
    },
    {
      "@type": "Question",
      name: "広告を増やせば楽天の売上は上がりますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "広告でアクセスを増やせば売上は一時的に伸びることがありますが、転換率が低いままだと費用ばかりかさんで採算が悪化することがあります。広告は「転換率が一定以上整っているページ」に流してこそ効きます。先にページや価格・レビューを整えてから広告を強める順番が安全です。",
      },
    },
    {
      "@type": "Question",
      name: "客単価とリピートは、売上にどれくらい効きますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "客単価とリピートは、新規集客ほど目立たないものの、積み上がると効きやすいレバーです。同梱・セット販売で客単価が上がり、再購入が増えれば、同じアクセス数でも売上は伸びます。新規獲得コストが上がりやすい環境では、既存顧客のリピート（LTV）を高めることの重要性が増すと言われています。",
      },
    },
    {
      "@type": "Question",
      name: "自分で売上を伸ばすのが難しいと感じたら、どうすればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "施策を試しても伸びない、どこがボトルネックか分からない、手が足りず改善を回せない、といった状態は、自己流の限界のサインです。どのレバーから着手すべきかを数字で切り分けるところから、プロと一緒に進めるのが近道になります。当社の無料相談では、現状の数字をもとにボトルネックの特定からお手伝いします。",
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
              売上改善・総合ガイド
            </span>
            <time dateTime="2026-04-19" className="text-gray-400">
              2026.04.19
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            楽天の売上を上げる方法【総合ガイド】｜
            <br className="hidden md:inline" />
            アクセス×転換率×客単価×リピートで考える売上の上げ方
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            楽天市場で売上を上げたいとき、最初に必要なのは「何か特別な裏技」ではなく、<strong className="text-navy-900">売上がどう作られているかを分解して、自店のどこが弱いかを見つけること</strong>です。売上は「アクセス（集客）×転換率×客単価×リピート」という4つのレバーの掛け算で決まります。伸ばし方は、このどれが詰まっているかで変わります。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            本記事は、楽天の売上の上げ方を<strong className="text-navy-900">全体像から俯瞰する総合ガイド（ハブ）</strong>です。4つのレバーそれぞれの打ち手の方向性と、どこから手をつけるべきかの優先順位の考え方をまとめ、各レバーの具体的なやり方は個別の記事へご案内します。まずはこの1本で、自店の「次の一手」の当たりをつけてください。
          </p>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#formula" className="hover:text-accent transition-colors">1. 売上は「アクセス×転換率×客単価×リピート」で決まる（全体像）</a></li>
              <li><a href="#access" className="hover:text-accent transition-colors">2. ①集客を増やす（検索・広告・回遊）</a></li>
              <li><a href="#cvr" className="hover:text-accent transition-colors">3. ②転換率を上げる（ページ・価格・レビュー）</a></li>
              <li><a href="#aov" className="hover:text-accent transition-colors">4. ③客単価を上げる（セット・同梱）</a></li>
              <li><a href="#repeat" className="hover:text-accent transition-colors">5. ④リピートを増やす（CRM・LTV）</a></li>
              <li><a href="#priority" className="hover:text-accent transition-colors">6. どこから手をつけるか（ボトルネック優先）</a></li>
              <li><a href="#patterns" className="hover:text-accent transition-colors">7. 楽天実運営で見た「伸びる店の共通点」</a></li>
              <li><a href="#mistakes" className="hover:text-accent transition-colors">8. よくある失敗</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">9. よくある質問（FAQ）</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">10. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="formula" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. 売上は「アクセス×転換率×客単価×リピート」で決まる（全体像）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論から言うと、楽天の売上を上げる方法はすべて、次の4つのレバーのどれかを動かすことに集約されます。<strong className="text-navy-900">まずこの式に分解すること</strong>が、効率よく売上を伸ばす出発点です。
            </p>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">売上 ＝ アクセス数（集客）× 転換率（CVR）× 客単価 × リピート（再購入）</strong>
              </p>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              この式が示すのは、「売上を上げる」という大きな課題が、実は<strong className="text-navy-900">4つの独立したレバー</strong>に分けられるということです。掛け算なので、どれか一つが極端に低いと、ほかをいくら頑張っても売上は伸びません。逆に言えば、一番詰まっているレバーを一つ動かすだけで、売上全体が大きく変わることがあります。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">レバー</th>
                    <th className="px-4 py-3 text-left font-medium">意味</th>
                    <th className="px-4 py-3 text-left font-medium">主な打ち手の方向</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["①集客（アクセス）", "何人が店・商品にたどり着いたか", "検索・広告・回遊で訪問者を増やす"],
                    ["②転換率（CVR）", "訪問者のうち何人が買ったか", "ページ・価格・レビューで買う理由を作る"],
                    ["③客単価", "1回の購入でいくら買ったか", "セット・同梱・ついで買いを増やす"],
                    ["④リピート", "同じ顧客が何回買ったか", "CRM・フォローで再購入とLTVを高める"],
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

            <p className="text-gray-700 leading-relaxed">
              本記事では、この4レバーを順番に見ていきます。先に全体像を押さえておくと、個別の施策が「どのレバーを動かそうとしているのか」が分かり、自店に必要な施策を選びやすくなります。なお、「やっているのに伸びない」という構造的な停滞については、原因の切り分けを<Link href="/blog/rakuten-sales-not-growing-causes" className="text-accent font-medium underline">楽天の売上が伸びない原因</Link>でも解説しています。
            </p>
          </section>

          {/* Section 2 */}
          <section id="access" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. ①集客を増やす（検索・広告・回遊）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、集客（アクセス）を増やす手段は大きく「楽天内検索」「広告」「店舗内の回遊」の3つに分けられます。<strong className="text-navy-900">どこから人が来ているかを把握し、伸びしろのある経路を厚くする</strong>のが基本です。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">楽天内検索からの流入</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              楽天の流入の多くは、楽天内検索からと言われています。検索で表示されやすくするには、商品名・キーワード設計、在庫の安定、レビューの蓄積など、販売実績につながる要素を整えることが土台になります。なお検索の表示ロジックは時期により変わることがあるため、施策の前に楽天公式（RMSのお知らせ）の最新情報で裏を取ることをおすすめします。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">広告での集客</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              RPPなどの楽天内広告は、検索だけでは届かない層にアクセスを広げる手段です。ただし出せば売れるわけではなく、費用対効果（ROAS）を見ながら調整しないと採算を崩します。広告でアクセスを増やす具体的な進め方は<Link href="/blog/rakuten-rpp-roas-improvement" className="text-accent font-medium underline">楽天RPPのROAS改善</Link>で、広告運用全体の型は<Link href="/blog/ec-ad-operations-guide" className="text-accent font-medium underline">EC広告運用のKPI設計と週次改善</Link>で詳しく扱っています。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">店舗内の回遊を増やす</h3>
            <p className="text-gray-700 leading-relaxed">
              新規の訪問者を増やすだけでなく、来てくれた人に他の商品も見てもらう「回遊」も、実質的なアクセスの底上げになります。関連商品の導線やバナー設計で、1人あたりの閲覧数を増やすイメージです。なお「アクセスはあるのに売れない」場合は、集客ではなく次の転換率に問題があるケースが多く、その切り分けは<Link href="/blog/rakuten-traffic-no-sales" className="text-accent font-medium underline">楽天でアクセスはあるのに売れない原因</Link>で解説しています。
            </p>
          </section>

          {/* Section 3 */}
          <section id="cvr" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. ②転換率を上げる（ページ・価格・レビュー）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、転換率（CVR）は<strong className="text-navy-900">「ページ」「価格」「レビュー」</strong>の3点で大きく動きます。アクセスを増やす前に、まず「来た人が買う状態」になっているかを確認するのが順番として効率的です。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">ページ（買う理由が伝わるか）</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              商品ページは、訪問者が「これは自分に必要だ」と判断するための情報源です。何が解決されるか、誰向けか、他とどう違うかが一目で伝わるか。ファーストビュー、画像、スペック、よくある不安への先回りなど、買う前の疑問を一つずつ潰せているかを点検します。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">価格・送料・クーポン</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              同じ商品でも、価格・送料・ポイント・クーポンの見え方で選ばれやすさは変わります。競合と並べたときに相対的に不利になっていないか、送料込みの総額で比較されているか、といった視点で見直します。値下げは転換率を上げますが、採算を削るため、効果と利益のバランスで判断します。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">レビュー（信頼の代わり）</h3>
            <p className="text-gray-700 leading-relaxed">
              ネットでは実物を確認できないため、レビューが信頼の代わりになります。件数と評価の両方が転換率に影響すると言われています。レビューを増やす仕組み（同梱物・フォロー）や、低評価への誠実な対応が、CVRの底上げにつながります。
            </p>
          </section>

          {/* Section 4 */}
          <section id="aov" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. ③客単価を上げる（セット・同梱）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、客単価は<strong className="text-navy-900">「1回の購入で、もう少し多く・もう少し上を買ってもらう」</strong>工夫で上がります。新規集客と違い追加の広告費がかからないため、利益への寄与が見えやすいレバーです。
            </p>

            <ul className="space-y-3 mb-8">
              {[
                "セット販売：単品よりまとめ買いのほうが得になる組み合わせを用意する",
                "同梱・クロスセル：関連商品やついで買い候補を、購入前後に自然に提案する",
                "上位グレードの提案：少し高い上位品との違いを示し、アップセルを促す",
                "送料・ポイントの設計：一定額以上で送料無料など、もう一品の後押しを作る",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <p className="text-gray-700 leading-relaxed">
              客単価は、すでに「買う気で来ている人」に向けた施策なので、転換率を大きく崩さずに売上を積み増しやすいのが利点です。ただし押し売りに見えると逆効果になるため、あくまで「顧客にとって得になる提案」になっているかを基準にします。
            </p>
          </section>

          {/* Section 5 */}
          <section id="repeat" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. ④リピートを増やす（CRM・LTV）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、リピート（再購入）は<strong className="text-navy-900">一度買ってくれた顧客との関係を続ける</strong>ことで増えます。新規獲得コストが上がりやすい環境では、既存顧客のLTV（生涯購入額）を高めることの重要性が増すと言われています。
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              新規集客は毎回コストがかかりますが、リピートは関係づくり次第で繰り返し売上を生みます。同じアクセス数でも、再購入率が上がれば売上は積み上がっていきます。地味に見えて、長期的には効きやすいレバーです。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">リピートを増やす主な打ち手</h3>
            <ul className="space-y-3 mb-8">
              {[
                "購入後フォロー：サンクスメールや使い方案内で、満足度と次回購入の動機を作る",
                "再購入のきっかけ作り：消耗品の買い替え時期に合わせた案内やクーポン",
                "メルマガ・LINE等での再訪促進：新商品・再入荷・セールの告知で店を思い出してもらう",
                "顧客の分類：初回客・優良客などに分け、それぞれに合った接点を持つ",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <p className="text-gray-700 leading-relaxed">
              こうした顧客への継続的な働きかけ（CRM）は、手間がかかる一方で属人化しやすい領域でもあります。仕組みとして回せる状態にしておくと、リピート施策は安定して効いてきます。
            </p>
          </section>

          {/* Section 6 */}
          <section id="priority" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. どこから手をつけるか（ボトルネック優先）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、4つのレバーを全部同時にやろうとするのは非効率です。<strong className="text-navy-900">一番詰まっているレバー（ボトルネック）から一つずつ手をつける</strong>のが、最短で売上を伸ばす考え方です。掛け算である以上、最も低い変数を上げたときの効果が一番大きいからです。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">自店の状態</th>
                    <th className="px-4 py-3 text-left font-medium">ボトルネック</th>
                    <th className="px-4 py-3 text-left font-medium">優先すべきレバー</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["アクセスは多いが買われない", "転換率（CVR）", "②ページ・価格・レビュー"],
                    ["アクセスがそもそも少ない", "集客", "①検索・広告・回遊"],
                    ["買われるが単価が低い", "客単価", "③セット・同梱"],
                    ["新規は来るが続かない", "リピート", "④CRM・フォロー"],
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

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                よくある失敗は、転換率が低いまま広告を増やすことです。買われないページに人を流しても、費用が増えるだけで売上は伸びにくい。<strong className="text-navy-900">「買う状態」を整えてから「人を増やす」</strong>という順番が、採算を守りながら伸ばすコツです。
              </p>
            </div>

            <p className="text-gray-700 leading-relaxed">
              ボトルネックを見極めるには、RMSの数字（アクセス・転換率・客単価・リピート構成）を並べて、相対的に弱い箇所を探します。ここの見立てを誤ると、効かない施策に時間と費用を使ってしまうため、最初の切り分けが最も重要です。判断に迷う場合は、自社運営の知見をどう社内に残すかという観点で<Link href="/blog/rakuten-ai-insourcing" className="text-accent font-medium underline">楽天運営のAI内製化</Link>もご参照ください。
            </p>
          </section>

          {/* Section 7 */}
          <section id="patterns" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. 楽天実運営で見た「伸びる店の共通点」
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここからは一般論ではなく、当社が楽天の運営支援の現場で見てきた、<strong className="text-navy-900">継続的に売上を伸ばす店に共通する定性的な傾向</strong>です。数値の保証ではなく、あくまで現場で繰り返し見られる「型」としてお読みください。
            </p>

            {[
              {
                num: "1",
                title: "施策より先に「どのレバーが弱いか」を見ている",
                body: "伸びる店は、流行りの施策に飛びつく前に、自店のボトルネックを数字で把握しています。やることを増やすより、効くところに絞る判断ができている、という共通点があります。",
              },
              {
                num: "2",
                title: "1つの変更を、必ず数字で確かめてから次に進む",
                body: "ページや価格を変えたら、アクセス・転換率がどう動いたかを確認してから次の手に進みます。「変えっぱなし」にせず、効いたか効かなかったかを毎回検証する習慣が、改善の精度を上げています。",
              },
              {
                num: "3",
                title: "新規だけでなくリピートに同じくらい力を入れている",
                body: "目に見えやすい新規集客に偏らず、既存顧客のリピートを地道に育てています。短期では目立たないものの、土台が積み上がり、集客の波に左右されにくい売上構造を作っています。",
              },
              {
                num: "4",
                title: "運営のやり方が人に依存しすぎていない",
                body: "担当者の頭の中だけにノウハウがある状態を避け、手順や判断基準を残す工夫をしています。属人化が薄いほど、改善を止めずに回し続けられる、という傾向が見られます。",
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

            <div className="bg-gray-50 rounded-xl p-6 mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※ここで挙げたのは、特定の店舗の固有情報ではなく、複数の支援先で繰り返し見られた定性的な傾向です。共通するのは「分解して、弱点から、検証しながら直す」という地味な型の徹底でした。具体的な支援例は<Link href="/cases" className="text-accent font-medium underline">導入事例</Link>をご覧ください。
              </p>
            </div>

            <p className="text-gray-700 leading-relaxed">
              「どのレバーが弱いのか、自店ではうまく見極められない」という場合は、現状の数字をもとに一緒にボトルネックを切り分けるところからお手伝いできます。まずはお気軽に<Link href="/contact" className="text-accent font-medium underline">無料相談</Link>でご相談ください。
            </p>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg my-8">
              <p className="font-bold text-navy-900 mb-2">支援実績から（実際の現場より）</p>
              <p className="text-gray-700 leading-relaxed mb-3">
                ある農機具メーカーの店舗を支援した際、前年まで広告を一切回していなかった商品カテゴリで、無駄なキーワードを削ってから広告運用を立ち上げ、価格やレビュー・イベント設計まで一通り整えたところ、店舗全体の年商が約3倍まで伸び、年間目標を超過しました。一方で、アクセスは伸びているのに売上に変わらない高単価ブランドの店舗では、値下げをせず「実質値引き」の設計に切り替えたことで転換率が大きく改善し、月商が過去最高水準まで伸びた例もあります。共通していたのは「一番弱いレバーから、検証しながら直す」という地味な型でした。
              </p>
              <Link href="/cases" className="text-accent font-medium underline">公開している事例はこちら</Link>
            </div>
          </section>

          {/* Section 8 */}
          <section id="mistakes" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              8. よくある失敗
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、売上が伸び悩む店舗には、レバーの考え方を外した共通の失敗パターンがあります。当てはまるものがないか確認してください。
            </p>

            <div className="space-y-5">
              {[
                {
                  title: "転換率が低いまま広告だけ増やす",
                  body: "買われないページに人を流しても、費用が増えるだけで採算が悪化します。まず「買う状態」を整えるのが先です。",
                },
                {
                  title: "全レバーを同時にいじって、何が効いたか分からなくなる",
                  body: "一度に複数を変えると、効果の検証ができません。一つずつ変えて数字で確かめる方が、結局は速く伸びます。",
                },
                {
                  title: "新規集客にだけ偏り、リピートを放置する",
                  body: "新規は毎回コストがかかります。リピートを育てないと、集客を止めた瞬間に売上が落ちる構造になります。",
                },
                {
                  title: "値下げで転換率を取りにいき、利益を削る",
                  body: "値下げは効きますが採算を圧迫します。価格以外（ページ・レビュー・送料設計）でも転換率は上げられます。",
                },
                {
                  title: "ボトルネックを見ずに、人気施策を真似する",
                  body: "他店で効いた施策が自店のボトルネックに効くとは限りません。まず自店のどこが弱いかを起点にします。",
                },
              ].map((item, i) => (
                <div key={i} className="border-l-4 border-gray-300 pl-5">
                  <p className="text-base font-bold text-navy-900 mb-2">{item.title}</p>
                  <p className="text-gray-700 leading-relaxed">{item.body}</p>
                </div>
              ))}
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
                  q: "楽天の売上を上げるには、まず何から手をつければいいですか？",
                  a: "やみくもに施策を増やす前に、まず売上を「アクセス×転換率×客単価×リピート」の4つに分解し、どれが弱いか（ボトルネック）を見つけてください。一番詰まっている箇所から手をつけるのが、最も効率よく売上を伸ばす近道です。アクセスは多いのに転換率が低い店と、そもそもアクセスが少ない店では、打つべき手がまったく異なります。",
                },
                {
                  q: "アクセスを増やすのと転換率を上げるのは、どちらを優先すべきですか？",
                  a: "店舗の状態によります。アクセスは十分にあるのに買われていない（転換率が低い）なら、まずページ・価格・レビューの改善が優先です。逆に転換率は悪くないのにアクセスが少ないなら、検索や広告での集客が優先になります。どちらが弱いかを数字で確認してから決めるのが原則です。",
                },
                {
                  q: "広告を増やせば楽天の売上は上がりますか？",
                  a: "広告でアクセスを増やせば売上は一時的に伸びることがありますが、転換率が低いままだと費用ばかりかさんで採算が悪化することがあります。広告は「転換率が一定以上整っているページ」に流してこそ効きます。先にページや価格・レビューを整えてから広告を強める順番が安全です。",
                },
                {
                  q: "客単価とリピートは、売上にどれくらい効きますか？",
                  a: "客単価とリピートは、新規集客ほど目立たないものの、積み上がると効きやすいレバーです。同梱・セット販売で客単価が上がり、再購入が増えれば、同じアクセス数でも売上は伸びます。新規獲得コストが上がりやすい環境では、既存顧客のリピート（LTV）を高めることの重要性が増すと言われています。",
                },
                {
                  q: "自分で売上を伸ばすのが難しいと感じたら、どうすればいいですか？",
                  a: "施策を試しても伸びない、どこがボトルネックか分からない、手が足りず改善を回せない、といった状態は、自己流の限界のサインです。どのレバーから着手すべきかを数字で切り分けるところから、プロと一緒に進めるのが近道になります。当社の無料相談では、現状の数字をもとにボトルネックの特定からお手伝いします。",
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
              楽天の売上を上げる方法は、突き詰めると<strong className="text-navy-900">「アクセス×転換率×客単価×リピート」のどのレバーを動かすか</strong>に集約されます。鉄則は、全部を同時にやろうとせず、まず4つに分解して一番弱いボトルネックを見つけ、そこから一つずつ・検証しながら直すこと。とくに「買う状態」を整えてから「人を増やす」という順番を守ると、採算を崩さずに伸ばせます。各レバーの具体的なやり方は、本記事から個別記事へ進んで深掘りしてください。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "出発点",
                    value: "売上をアクセス×転換率×客単価×リピートに分解する",
                  },
                  {
                    label: "①集客",
                    value: "楽天内検索・広告・店舗内回遊でアクセスを増やす",
                  },
                  {
                    label: "②転換率",
                    value: "ページ・価格・レビューで「買う理由」を作る",
                  },
                  {
                    label: "③客単価",
                    value: "セット・同梱で1回の購入額を引き上げる",
                  },
                  {
                    label: "④リピート",
                    value: "CRM・フォローで再購入とLTVを高める",
                  },
                  {
                    label: "優先順位",
                    value: "一番弱いボトルネックから一つずつ着手する",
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
                  title: "楽天の売上が伸びない原因｜やっているのに伸びないときの構造的な見直し方",
                },
                {
                  slug: "rakuten-sales-drop-causes",
                  title: "楽天で売上が急に下がった原因の特定手順｜まず見る順番と切り分けチェックフロー",
                },
                {
                  slug: "rakuten-traffic-no-sales",
                  title: "楽天でアクセスはあるのに売れない原因｜転換率を下げている要因の見つけ方",
                },
                {
                  slug: "rakuten-rpp-roas-improvement",
                  title: "楽天RPPのROAS改善｜広告の費用対効果を上げる考え方と運用の型",
                },
                {
                  slug: "ec-ad-operations-guide",
                  title: "EC広告運用の型を作る｜RPP・TDA・スポンサー広告で成果を出すKPI設計と週次改善",
                },
                {
                  slug: "rakuten-ec-agency-comparison",
                  title: "楽天のEC運営代行を比較する視点｜任せる範囲と費用・成果の見極め方",
                },
                {
                  slug: "rakuten-ai-insourcing",
                  title: "楽天運営のAI内製化｜外注に頼りすぎず社内に知見を残す進め方",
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
