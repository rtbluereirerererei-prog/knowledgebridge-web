import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "楽天と自社ECの違いとは？どっちをやるべきかの判断基準｜EC運営の比較ガイド",
  description:
    "楽天市場と自社EC（自社サイト）の違いを「集客」と「顧客リスト」から比較し、自社はどちらをやるべきかを判断するためのチェック観点を解説。集客・手数料の考え方・顧客データ・ブランディング・リピート・構築運用負荷の違い、楽天が向くケース・自社ECが向くケース、併用の進め方まで、EC運営支援の現場目線で整理します。",
  keywords: [
    "楽天 自社EC 違い",
    "楽天 自社サイト どっち",
    "楽天市場 自社EC 比較",
    "楽天 自社EC どっち",
    "自社EC 楽天 併用",
    "EC モール 自社サイト 選び方",
  ],
  openGraph: {
    title: "楽天と自社ECの違いとは？どっちをやるべきかの判断基準｜EC運営の比較ガイド",
    description:
      "楽天市場と自社EC（自社サイト）の違いを「集客」と「顧客リスト」から比較し、どちらをやるべきかの判断基準を解説。集客・手数料の考え方・顧客データ・ブランディング・リピート・構築運用負荷の違い、向くケース、併用の進め方までまとめます。",
    type: "article",
    publishedTime: "2026-05-17",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://knowledge-bridge.co.jp/blog/rakuten-vs-own-ec",
  headline: "楽天と自社ECの違いとは？どっちをやるべきかの判断基準",
  datePublished: "2026-05-17",
  dateModified: "2026-05-17",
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
    "楽天市場と自社EC（自社サイト）の違いを「集客」と「顧客リスト」から比較し、自社はどちらをやるべきかを判断するためのチェック観点を解説。集客・手数料の考え方・顧客データ・ブランディング・リピート・構築運用負荷の違い、楽天が向くケース・自社ECが向くケース、併用の進め方まで、EC運営支援の現場目線で整理します。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/rakuten-vs-own-ec",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "楽天と自社ECは、結局どちらをやるべきですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "どちらが優れているという話ではなく、いまの事業フェーズと目的によって向き不向きが分かれます。まず売れる状態を早く作りたい・集客の土台がまだ弱い段階では、最初から人が集まっている楽天が向きやすい傾向があります。一方で、顧客リストを自社の資産として持ちたい・利益率やブランド体験をコントロールしたい段階では自社ECが効いてきます。多くの店舗にとっては、どちらか一方ではなく「楽天で集客し、自社ECでリピートを育てる」という併用が現実的な答えになりやすいです。",
      },
    },
    {
      "@type": "Question",
      name: "楽天と自社ECでは集客の仕組みがどう違うのですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "楽天はモール自体に膨大な買い物客がいて、イベントや検索、ポイントを通じて「すでに集まっている人」に出会える仕組みです。自社ECはサイトを作っただけでは人は来ず、広告・SEO・SNS・既存顧客への案内など、集客を自分で作る必要があります。集客を借りるのが楽天、集客を自前で育てるのが自社EC、という違いが出発点になります。",
      },
    },
    {
      "@type": "Question",
      name: "顧客リスト（顧客データ）は、楽天と自社ECでどう違いますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ここが両者の最も根本的な違いです。自社ECでは、購入者のメールアドレスや購買履歴を自社の資産として保有し、自由に活用できます。楽天はモールのルールの範囲内での活用になり、顧客との接点もモールの仕組みを通じる形が中心です。長期で「顧客との関係を自社で育てたい」なら、顧客リストを持てる自社ECの価値が大きくなります。",
      },
    },
    {
      "@type": "Question",
      name: "手数料は自社ECのほうが安いから、自社ECだけにすべきですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "手数料率の体系は変わることがあり、本記事では具体的な数値の断定は控えています。ただし「自社ECは手数料が低い＝安い」と単純化するのは危険です。楽天の費用には集客の力が含まれており、自社ECはその集客コスト（広告・制作・運用）を自分で負担します。料率の高低だけでなく、集客コストまで含めた総コストに対してどれだけ利益と顧客資産が残るか、という考え方で比較してください。最新の料率・条件は各サービスの公式情報でご確認ください。",
      },
    },
    {
      "@type": "Question",
      name: "楽天と自社ECは両方やったほうが良いですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "リソースに余裕があれば併用は有力ですが、初期はどちらか一方に集中したほうが成果は出やすい傾向があります。集客の土台がない段階で自社ECから始めると、人を呼ぶこと自体に時間がかかりがちです。多くの場合、まず楽天で売れる型と顧客接点を作り、そこで得た関係を自社ECのリピートへ広げる、という順番が現実的です。同時に二正面で立ち上げるより、片方を立ててから二本目に進むほうが失敗しにくくなります。",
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
            <time dateTime="2026-05-17" className="text-gray-400">
              2026.05.17
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            楽天と自社ECの違いとは？
            <br className="hidden md:inline" />
            どっちをやるべきかの判断基準
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            楽天市場と自社EC（Shopifyなどで作る自社サイト）、自社はどちらをやるべきか。結論から言うと、<strong className="text-navy-900">どちらが優れているかではなく、いまの事業フェーズと「集客」「顧客リスト」のどちらを優先したいかで決まります</strong>。両者はこの2点が根本的に違うため、同じ商材でも向き不向きが大きく変わるからです。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            本記事では、両者の違いを<strong className="text-navy-900">「集客」と「顧客リスト」</strong>を軸に比較表で整理し、楽天が向くケース・自社ECが向くケース、そして多くの店舗にとって現実的な「併用という選択」までを、EC運営を支援してきた現場目線でまとめます。なお手数料率などの数値は改定されることがあるため、最新情報は必ず各サービス公式でご確認ください。本記事は特定の自社ECサービスの優劣を断定するものではなく、一般的な傾向の整理です。
          </p>

          {/* What you'll learn box */}
          <div className="bg-accent/5 border border-accent/20 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">この記事でわかること</p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex gap-2"><span className="text-accent font-bold shrink-0">・</span>楽天と自社ECの「集客」と「顧客リスト」の根本的な違い</li>
              <li className="flex gap-2"><span className="text-accent font-bold shrink-0">・</span>6つの観点での比較（集客・手数料の考え方・顧客データ・ブランディング・リピート・構築運用負荷）</li>
              <li className="flex gap-2"><span className="text-accent font-bold shrink-0">・</span>楽天が向くケース・自社ECが向くケースの見分け方</li>
              <li className="flex gap-2"><span className="text-accent font-bold shrink-0">・</span>「楽天で集客→自社ECでリピート」という併用の考え方</li>
              <li className="flex gap-2"><span className="text-accent font-bold shrink-0">・</span>自社はどう考えるかの超具体な判断チェック</li>
            </ul>
          </div>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#mechanism" className="hover:text-accent transition-colors">1. 楽天と自社ECは「集客」と「顧客リスト」が根本的に違う</a></li>
              <li><a href="#compare" className="hover:text-accent transition-colors">2. 6つの観点で比較する</a></li>
              <li><a href="#rakuten-fit" className="hover:text-accent transition-colors">3. 楽天が向くケース</a></li>
              <li><a href="#own-fit" className="hover:text-accent transition-colors">4. 自社ECが向くケース</a></li>
              <li><a href="#both" className="hover:text-accent transition-colors">5. 併用という選択（楽天で集客→自社ECでリピート）</a></li>
              <li><a href="#check" className="hover:text-accent transition-colors">6. 自社はどう考えるか ── 判断チェック</a></li>
              <li><a href="#our-view" className="hover:text-accent transition-colors">7. 【独自】EC運営を支援してきた視点での勘所</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">8. よくある質問（FAQ）</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">9. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="mechanism" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. 楽天と自社ECは「集客」と「顧客リスト」が根本的に違う
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、両者の最大の違いは<strong className="text-navy-900">「集客を借りる楽天」か「集客を自前で育てる自社EC」か</strong>、そして<strong className="text-navy-900">「顧客リストをモールに預ける楽天」か「自社の資産として持つ自社EC」か</strong>の2点にあります。ここを取り違えると、どちらを選んでも空回りします。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              楽天市場は、モール自体に膨大な買い物客がいて、イベントや検索、ポイントを通じて<strong className="text-navy-900">「すでに集まっている人」に出会える</strong>のが最大の強みです。出店すれば、ゼロから人を呼ばなくても見つけてもらえる土台があります。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              一方、自社ECはサイトを作っただけでは人は来ません。広告・SEO・SNS・既存顧客への案内など、<strong className="text-navy-900">集客を自分で作る必要があります</strong>。その代わり、購入者のデータを自社の資産として持ち、関係の育て方や利益率、見せ方を自由にコントロールできます。
            </p>
            <p className="text-gray-700 leading-relaxed">
              第一原理に立ち返れば、事業者が本当に解きたいのは「いまの段階で、いちばん効率よく売れて、かつ将来の資産が残る売り方はどれか」です。そのためには、自社にいま足りないのが<strong className="text-navy-900">「集客の力」なのか、「自社で持てる顧客資産」なのか</strong>を見極めることが出発点になります。
            </p>
          </section>

          {/* Section 2 */}
          <section id="compare" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. 6つの観点で比較する
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、楽天と自社ECの違いは次の6観点に整理すると分かりやすくなります。<strong className="text-navy-900">どちらが上という話ではなく、性格が違う</strong>と捉えてください。手数料については、料率の数値ではなく「考え方」で比較します。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">観点</th>
                    <th className="px-4 py-3 text-left font-medium">楽天市場の傾向</th>
                    <th className="px-4 py-3 text-left font-medium">自社EC（自社サイト）の傾向</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["集客", "モールに集まる客に出会える（集客を借りる）", "広告・SEO・SNSで自分で集める（集客を育てる）"],
                    ["手数料の考え方", "集客力を含む費用。販促・ポイント原資込みの総コストで採算を見る", "料率は相対的に低めでも、集客コストを自前で負担する前提で見る"],
                    ["顧客データ", "モールのルールの範囲で活用。接点はモール経由が中心", "メール・購買履歴を自社資産として保有・活用できる"],
                    ["ブランディング", "モールの枠の中で世界観を作り込む", "サイト全体を自由に設計でき、体験をコントロールしやすい"],
                    ["リピート", "店舗単位で育てやすいが、関係はモールに紐づきやすい", "顧客リストを起点にメール・LINE等で直接育てやすい"],
                    ["構築・運用負荷", "出店すれば土台があり、立ち上げの初速を出しやすい", "構築・集客・運用を自前で組む必要があり、初速は出にくい"],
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
                ※手数料・各種料率は改定されることがあります。本記事ではあえて具体的な数値の断定を避けています。「自社ECは料率が低い＝安い」と単純化せず、<strong className="text-navy-900">「集客コストまで含めた総コストに対して、どれだけ利益と顧客資産が残るか」</strong>という考え方で見るのが本質です。最新の料率・条件は各サービス公式でご確認ください。
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section id="rakuten-fit" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. 楽天が向くケース
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、楽天が向くのは<strong className="text-navy-900">「まず売れる状態を早く作りたい」「自前の集客の土台がまだ弱い」</strong>ケースです。すでに人が集まっているモールの集客力と相性が良いからです。
            </p>
            <ul className="space-y-3 mb-6">
              {[
                "EC立ち上げ初期で、自社サイトにまだ集客の手段が乏しい事業",
                "広告やSEOに割けるリソースが限られ、まず初速を出したい事業",
                "イベントやポイントなど、モールの販促の波に乗りやすい商材",
                "ギフトや季節需要があり、モールの特集・検索と相性が良い商材",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-700 leading-relaxed">
              逆に、最初から顧客リストを自社で持って関係を育てたい、利益率や体験を細かくコントロールしたい、というニーズが強い場合は、楽天だけでは物足りなくなることがあります。楽天で売上を伸ばす全体像は、<Link href="/blog/rakuten-sales-improvement-guide" className="text-accent font-medium underline">楽天の売上改善ガイド</Link>もあわせてご覧ください。
            </p>
          </section>

          {/* Section 4 */}
          <section id="own-fit" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. 自社ECが向くケース
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、自社ECが向くのは<strong className="text-navy-900">「顧客リストを自社資産として持ちたい」「利益率やブランド体験をコントロールしたい」「すでに集客の手段がある」</strong>ケースです。自分で集客を作れる体制と相性が良いからです。
            </p>
            <ul className="space-y-3 mb-6">
              {[
                "リピート性が高く、顧客との関係を自社で長く育てたい商材",
                "SNSや既存ファン、指名検索など、すでに自前の集客チャネルを持つ事業",
                "世界観やブランド体験をサイト全体で表現したい事業",
                "定期購入や会員制など、自由な販売設計で利益を最適化したい事業",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-700 leading-relaxed">
              逆に、集客の手段がまだ整っていない段階で自社ECから始めると、人を呼ぶこと自体に時間とコストがかかり、立ち上がりが鈍くなりがちです。どの自社ECサービスを使うかという話以前に、「集客をどう作るか」をセットで考えることが、自社ECを成立させる前提になります。
            </p>
          </section>

          {/* Section 5 */}
          <section id="both" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. 併用という選択（楽天で集客→自社ECでリピート）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、多くの店舗にとって現実的な答えは「どちらか一方」ではなく、<strong className="text-navy-900">「楽天で新規を集め、自社ECでリピートを育てる」という併用</strong>です。両者の強みが、ちょうど補い合う関係にあるからです。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              楽天の強みは集客、自社ECの強みは顧客資産。<strong className="text-navy-900">まず人の集まる楽天で新しいお客様と出会い、その関係を自社ECで継続的に育てていく</strong>と、集客の初速と、長期で積み上がる顧客資産の両方を取りにいけます。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              ただし、最初から二正面で同時に立ち上げると、どちらも中途半端になりがちです。第一原理で考えると、最初にやるべきは<strong className="text-navy-900">「集客が回りやすい一方で、売れる型を作り切ること」</strong>。多くの場合は楽天で型と顧客接点を作り、運用が回り出してから自社ECへ広げる順番が、無駄が少なく失敗しにくくなります。
            </p>
            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">併用の進め方の目安：</strong>①集客の土台がある楽天で売れる型を作り切る → ②同梱物やメール・LINEなどで、お客様との接点を丁寧に作る → ③育った関係を自社ECのリピートへ広げる。「同時に均等」ではなく「集客で立ててから、資産化で二本目」が現実的です。なお各モール・サービスの規約の範囲で行ってください。
              </p>
            </div>
            <p className="text-gray-700 leading-relaxed">
              複数の販路を持つと運用負荷は一気に増えます。人手で抱え込まず仕組みで回す観点は、<Link href="/blog/rakuten-repeat-ltv-crm" className="text-accent font-medium underline">楽天のリピート・LTV・CRM設計</Link>もあわせてご覧ください。
            </p>
          </section>

          {/* Section 6 / 超具体チェック */}
          <section id="check" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. 自社はどう考えるか ── 判断チェック
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、自社がどちらを優先すべきかは<strong className="text-navy-900">「集客の土台・顧客資産の必要性・運用リソース・リピート性」の4点</strong>で大まかに判断できます。次の各問いに「楽天寄り／自社EC寄り」で答え、多いほうが当面の主戦場の目安です。
            </p>

            <div className="space-y-5 mb-8">
              {[
                {
                  num: "1",
                  axis: "集客の土台",
                  rakuten: "自前の集客手段がまだ弱く、まず初速がほしい",
                  own: "広告・SNS・既存顧客など集客手段を持っている",
                },
                {
                  num: "2",
                  axis: "顧客資産の必要性",
                  rakuten: "まずは売上づくりが優先で、資産化は後回しでよい",
                  own: "顧客リストを自社で持ち、長く育てたい",
                },
                {
                  num: "3",
                  axis: "運用リソース",
                  rakuten: "構築・集客を自前で組む余力は限られる",
                  own: "サイト構築・集客・運用に投資できる体制がある",
                },
                {
                  num: "4",
                  axis: "リピート性",
                  rakuten: "単発・新規との出会いがまず重要",
                  own: "繰り返し買われ、関係を直接育てたい",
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
                      <p className="text-xs text-navy-900 font-bold mb-1">自社EC寄り</p>
                      <p className="text-sm text-gray-700">{item.own}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">読み方：</strong>「楽天寄り」が多ければ楽天から、「自社EC寄り」が多ければ自社ECから着手するのが目安です。きれいに分かれず2対2で迷う場合は、<strong className="text-navy-900">集客の土台</strong>を優先軸にすると判断しやすくなります（集客の手段がまだ弱いなら、人が集まっている楽天で先に売れる状態を作るほうが、結果的に近道になりやすいため）。
              </p>
            </div>
            <p className="text-gray-700 leading-relaxed">
              なお、このチェックはあくまで当たりをつけるための簡易判断です。実際には商材の利益率や在庫体制、既存の集客状況も絡むため、迷う場合は両方を見てきた第三者に診てもらうのが確実です。<Link href="/contact" className="text-accent font-medium underline">無料相談</Link>では、自社の状況に合わせた進め方の見立てからお手伝いします。
            </p>
          </section>

          {/* Section 7 / 独自 */}
          <section id="our-view" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. 【独自】EC運営を支援してきた視点での勘所
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここからは一般論ではなく、当社がEC運営を支援してきた現場目線での<strong className="text-navy-900">定性的な勘所</strong>です。比較表だけでは見えにくい、実務で効く視点をお伝えします。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">勘所1：「集客が借りられるか」を最初の分かれ目にする</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              現場でいちばん効く判断軸は、手数料でもサービスの機能でもなく<strong className="text-navy-900">「いま、自前で人を集められるか」</strong>です。集める手段がまだ弱いなら、人が集まっている楽天で先に売れる状態を作るほうが速い。自前の集客がすでに回っているなら、顧客資産を貯められる自社ECが効いてきます。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">勘所2：併用するなら「楽天で集めて、リピートを自分の側に貯める」</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              両方を持つなら、楽天は新規との出会いの場、自社EC（や自社で持つCRM）はリピートを育てる場、と役割を分けるのが噛み合います。<strong className="text-navy-900">楽天で出会ったお客様との関係を、規約の範囲で丁寧に継続接点へつなぐ</strong>ことが、併用を「ただの二重運用」で終わらせない分かれ目です。
            </p>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg my-8">
              <p className="font-bold text-navy-900 mb-2">支援実績から（実際の現場より）</p>
              <p className="text-gray-700 leading-relaxed mb-3">
                ある日本茶の店舗を支援した際、「新規は獲れるのにリピートにつながらない（蛇口は開くが受け皿がない）」状態が課題でした。器具を初めて買ったお客様を、同梱物やステップ配信で次の購入へ丁寧につなぐ設計に切り替えたところ、<strong className="text-navy-900">広告への依存度を下げながら、売上を前年比プラスに伸ばす</strong>ことができました。新規の集客と、リピートの受け皿づくりは別物だと割り切り、それぞれに合った打ち手を当てたことがポイントです。
              </p>
              <Link href="/cases" className="text-accent font-medium underline">公開している事例はこちら</Link>
            </div>

            <h3 className="text-lg font-bold text-navy-900 mb-4">勘所3：販路を増やすほど、運用は仕組みで軽くする</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              楽天と自社ECを併用すると、データの集計やリピート施策の手間が一気に増えます。当社では自分たちの運用業務そのものを、データの自動集計やダッシュボード化などの仕組みに置き換えてきました。<strong className="text-navy-900">人手で二重に抱え込むのではなく、数字を見る・育てるところは仕組みに任せる</strong>と、併用しても運用が破綻しにくくなります。
            </p>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※ここで紹介しているのは当社の「考え方・勘所」であり、特定の店舗や企業の固有情報、特定の自社ECサービスの優劣評価ではありません。実際の判断は、商材・利益率・在庫体制・既存の集客状況など各社の状況を見て行います。リピートを起点に売上を積み上げた事例は<Link href="/cases" className="text-accent font-medium underline">導入事例</Link>もご覧ください。モール内での比較を整理したい場合は、<Link href="/blog/rakuten-vs-amazon" className="text-accent font-medium underline">楽天とAmazonの違い</Link>も判断材料になります。
              </p>
            </div>
          </section>

          {/* CTA inline */}
          <section className="mb-16">
            <div className="bg-navy-900 text-white rounded-xl p-8 text-center">
              <p className="text-lg font-bold mb-3">楽天と自社EC、どう進めるか迷っていませんか？</p>
              <p className="text-sm text-gray-300 leading-relaxed mb-6">
                いまの集客状況と目的から、楽天・自社EC・併用のどれが向くかの見立てと、最初の一手をご一緒します。両方を見てきた視点で、無理のない順番を整理します。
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
                  q: "楽天と自社ECは、結局どちらをやるべきですか？",
                  a: "どちらが優れているという話ではなく、いまの事業フェーズと目的によって向き不向きが分かれます。まず売れる状態を早く作りたい・集客の土台がまだ弱い段階では、最初から人が集まっている楽天が向きやすい傾向があります。一方で、顧客リストを自社の資産として持ちたい・利益率やブランド体験をコントロールしたい段階では自社ECが効いてきます。多くの店舗にとっては、どちらか一方ではなく「楽天で集客し、自社ECでリピートを育てる」という併用が現実的な答えになりやすいです。",
                },
                {
                  q: "楽天と自社ECでは集客の仕組みがどう違うのですか？",
                  a: "楽天はモール自体に膨大な買い物客がいて、イベントや検索、ポイントを通じて「すでに集まっている人」に出会える仕組みです。自社ECはサイトを作っただけでは人は来ず、広告・SEO・SNS・既存顧客への案内など、集客を自分で作る必要があります。集客を借りるのが楽天、集客を自前で育てるのが自社EC、という違いが出発点になります。",
                },
                {
                  q: "顧客リスト（顧客データ）は、楽天と自社ECでどう違いますか？",
                  a: "ここが両者の最も根本的な違いです。自社ECでは、購入者のメールアドレスや購買履歴を自社の資産として保有し、自由に活用できます。楽天はモールのルールの範囲内での活用になり、顧客との接点もモールの仕組みを通じる形が中心です。長期で「顧客との関係を自社で育てたい」なら、顧客リストを持てる自社ECの価値が大きくなります。",
                },
                {
                  q: "手数料は自社ECのほうが安いから、自社ECだけにすべきですか？",
                  a: "手数料率の体系は変わることがあり、本記事では具体的な数値の断定は控えています。ただし「自社ECは手数料が低い＝安い」と単純化するのは危険です。楽天の費用には集客の力が含まれており、自社ECはその集客コスト（広告・制作・運用）を自分で負担します。料率の高低だけでなく、集客コストまで含めた総コストに対してどれだけ利益と顧客資産が残るか、という考え方で比較してください。最新の料率・条件は各サービスの公式情報でご確認ください。",
                },
                {
                  q: "楽天と自社ECは両方やったほうが良いですか？",
                  a: "リソースに余裕があれば併用は有力ですが、初期はどちらか一方に集中したほうが成果は出やすい傾向があります。集客の土台がない段階で自社ECから始めると、人を呼ぶこと自体に時間がかかりがちです。多くの場合、まず楽天で売れる型と顧客接点を作り、そこで得た関係を自社ECのリピートへ広げる、という順番が現実的です。同時に二正面で立ち上げるより、片方を立ててから二本目に進むほうが失敗しにくくなります。",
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
              楽天と自社ECの違いを一言でいえば、<strong className="text-navy-900">「集客を借りる楽天」か「集客を自前で育て、顧客資産を持つ自社EC」か</strong>です。どちらが優れているかではなく、いまの事業フェーズと目的で向き不向きが決まります。集客の土台・顧客資産の必要性・運用リソース・リピート性の4点で当たりをつけ、多くの場合はまず楽天で売れる型と顧客接点を作り、その関係を自社ECのリピートへ広げる併用が、現実的で失敗しにくい順番です。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "根本の違い",
                    value: "集客を借りる楽天／集客を育て顧客資産を持つ自社EC",
                  },
                  {
                    label: "楽天が向く",
                    value: "初速がほしい・自前の集客がまだ弱いケース",
                  },
                  {
                    label: "自社ECが向く",
                    value: "顧客資産を持ちたい・集客手段が既にあるケース",
                  },
                  {
                    label: "併用の順番",
                    value: "楽天で集客→自社ECでリピートを育てる",
                  },
                  {
                    label: "判断軸",
                    value: "集客の土台・顧客資産・運用リソース・リピート性の4点",
                  },
                  {
                    label: "手数料の見方",
                    value: "料率の高低でなく集客コスト込みの総コストで比較（数値は公式で最新確認）",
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
                  slug: "rakuten-vs-amazon",
                  title: "楽天とAmazonの違いとは？自社はどちらに注力すべきかの判断基準｜EC運営の比較ガイド",
                },
                {
                  slug: "rakuten-repeat-ltv-crm",
                  title: "楽天のリピート率を上げてLTVを改善するCRM設計｜新規依存から抜け出す仕組みの作り方",
                },
                {
                  slug: "rakuten-sales-improvement-guide",
                  title: "楽天の売上を上げる方法【総合ガイド】｜アクセス×転換率×客単価×リピートで考える売上の上げ方",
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
