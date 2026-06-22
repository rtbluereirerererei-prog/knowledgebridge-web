import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "楽天店舗のLINE活用でリピートを増やす方法｜公式アカウントの位置づけと友だち増やしの手順",
  description:
    "楽天運営でLINE公式アカウントをどう活用すればリピートが増えるかを、現場目線の手順で解説。なぜLINEがリピートに効くか、楽天店舗での位置づけ、友だちの増やし方、配信・1対1対応の使い方、メルマガとの使い分けまで整理します。なお楽天店舗からLINEへの誘導は楽天の規約・仕様の制約がありうるため、可否・方法は楽天の最新ガイドラインで必ずご確認ください。",
  keywords: [
    "楽天 LINE 活用",
    "楽天 LINE 公式 EC",
    "楽天 LINE 公式アカウント",
    "楽天 リピート",
    "楽天 CRM LINE",
    "楽天 友だち追加",
  ],
  openGraph: {
    title: "楽天店舗のLINE活用でリピートを増やす方法｜位置づけ・友だち増やし・配信の手順",
    description:
      "楽天運営でLINE公式アカウントをどう活用すればリピートが増えるか。位置づけ、友だちの増やし方、配信・1対1対応、メルマガとの使い分けを手順で解説。楽天からLINEへの誘導は規約・仕様の制約がありうるため最新ガイドラインで必ずご確認ください。",
    type: "article",
    publishedTime: "2026-05-12",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://knowledge-bridge.co.jp/blog/rakuten-line-crm",
  headline:
    "楽天店舗のLINE活用でリピートを増やす方法｜公式アカウントの位置づけと友だち増やしの手順",
  datePublished: "2026-05-12",
  dateModified: "2026-05-12",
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
    "楽天運営でLINE公式アカウントをどう活用すればリピートが増えるかを、現場目線の手順で解説。なぜLINEがリピートに効くか、楽天店舗での位置づけ、友だちの増やし方、配信・1対1対応の使い方、メルマガとの使い分けまで整理します。楽天店舗からLINEへの誘導は楽天の規約・仕様の制約がありうるため、可否・方法は楽天の最新ガイドラインで必ずご確認ください。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/rakuten-line-crm",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "楽天店舗からLINE公式アカウントへ友だちを誘導してもいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "楽天店舗からLINEなど外部サービスへの誘導は、楽天の規約・仕様によって可否や方法に制約がありうる領域です。本記事では断定を避けています。実際に導線を設ける前に、必ず楽天の最新ガイドラインやRMSのヘルプ、楽天の担当窓口で、何がどこまで認められているかをご確認ください。規約は変わることがあるため、過去に問題なかった方法でも、その都度の確認をおすすめします。",
      },
    },
    {
      "@type": "Question",
      name: "楽天運営でLINEとメルマガはどう使い分ければいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "役割で分けるのが基本です。メルマガは到達できる相手が広く、長めの情報やイベント告知を一斉に届けるのに向きます。LINEは開封されやすく、短い告知や1対1のやり取りに向きます。どちらかに寄せるより、まずメルマガで全体に届け、LINEは反応の早い層やリピーター向けの接点として重ねる、という併用が現実的です。詳しくは本文の使い分けの章をご覧ください。",
      },
    },
    {
      "@type": "Question",
      name: "LINEの友だちはどうやって増やせばいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "考え方は「すでに買ってくれた人に、買ったあとのタイミングで案内する」ことです。たとえば商品に同梱する案内物や、購入後の連絡の中で、友だち追加の価値（次回に使える特典や、サポートが受けやすいなど）を一言添えます。ただし楽天店舗の画面やメールから外部への誘導は規約・仕様の制約がありうるため、どの場所で・どんな形で案内できるかは楽天の最新ガイドラインで必ず確認してから設計してください。",
      },
    },
    {
      "@type": "Question",
      name: "LINEの配信は週に何回くらいが適切ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "回数そのものより「ブロックされない頻度と内容か」で考えます。LINEは通知が届きやすい分、頻度が高すぎたり売り込みばかりだと、すぐブロックや非表示につながります。目安としては、イベントや入荷など相手に意味のあるタイミングに絞り、毎回「受け取って良かった」と思える内容にすることを優先します。最適な頻度は商材やお客様層で変わるため、ブロック率や開封の反応を見ながら調整してください。",
      },
    },
    {
      "@type": "Question",
      name: "LINEを始めても、すぐにリピートは増えますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "LINEは「友だちを集める」段階と「集めた友だちがリピートする」段階の両方が回り始めて、はじめて効果が見えます。導入してすぐに売上が大きく動くより、購入後の接点として少しずつ友だちが増え、配信や1対1対応を通じて再購入が積み上がる、という育て方が現実的です。本記事では今日できる第一歩から、リピートの受け皿として機能させるまでの手順を整理しています。",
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
              リピート・CRM
            </span>
            <time dateTime="2026-05-12" className="text-gray-400">
              2026.05.12
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            楽天店舗のLINE活用でリピートを増やす方法｜
            <br className="hidden md:inline" />
            公式アカウントの位置づけと、友だち増やし・配信の手順
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            楽天店舗でリピートを増やしたいとき、LINE公式アカウントは有力な接点です。結論として、LINEは<strong className="text-navy-900">「すでに買ってくれた人とつながり続け、もう一度買ってもらうための受け皿」</strong>として位置づけると効果が出やすくなります。新規集客の道具ではなく、リピートの土台と考えるのが出発点です。
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            本記事では、<strong className="text-navy-900">なぜLINEがリピートに効くのか、楽天運営でどう位置づけるか、友だちの増やし方、配信・1対1対応の活かし方、メルマガとの使い分け</strong>までを、楽天運営支援の現場目線で手順として整理します。
          </p>

          {/* 規約ヘッジ（最重要・冒頭で明示） */}
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-lg mb-10">
            <p className="text-sm font-bold text-navy-900 mb-2">先に大切な注意（必ずお読みください）</p>
            <p className="text-sm text-gray-700 leading-relaxed">
              楽天店舗からLINEなど外部サービスへ友だちを誘導することは、<strong className="text-navy-900">楽天の規約・仕様によって可否や方法に制約がありうる領域</strong>です。本記事は一般的な考え方を示すもので、具体的な可否を断定するものではありません。<strong className="text-navy-900">実際に導線を作る前に、必ず楽天の最新のガイドライン・規約、RMSのヘルプ、楽天の担当窓口で「何が・どこまで・どの形で」認められているかをご確認ください。</strong>規約は変わることがあるため、過去に問題なかった方法でも、その都度の確認をおすすめします。
            </p>
          </div>

          {/* What you'll learn box */}
          <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">この記事でわかること</p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>・なぜLINEが楽天店舗のリピートに効くのか</li>
              <li>・楽天運営でLINEをどう位置づけるか（集客ではなく受け皿）</li>
              <li>・友だちを増やす導線の考え方（規約の範囲で）</li>
              <li>・配信・1対1対応の活かし方と、避けたい使い方</li>
              <li>・メルマガとLINEの使い分け／今日できる第一歩</li>
            </ul>
          </div>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#why" className="hover:text-accent transition-colors">1. なぜLINEが楽天店舗のリピートに効くのか</a></li>
              <li><a href="#position" className="hover:text-accent transition-colors">2. 楽天運営でLINEをどう位置づけるか</a></li>
              <li><a href="#friends" className="hover:text-accent transition-colors">3. 友だちを増やす導線（規約の範囲で）</a></li>
              <li><a href="#broadcast" className="hover:text-accent transition-colors">4. 配信・1対1対応の活かし方</a></li>
              <li><a href="#vs-mail" className="hover:text-accent transition-colors">5. メルマガとLINEの使い分け</a></li>
              <li><a href="#rules" className="hover:text-accent transition-colors">6. 規約・最新確認の注意（最重要）</a></li>
              <li><a href="#first-step" className="hover:text-accent transition-colors">7. 今日できる第一歩</a></li>
              <li><a href="#know-how" className="hover:text-accent transition-colors">8. 当社が現場で重視するLINE運用の勘所</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">9. よくある質問（FAQ）</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">10. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="why" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. なぜLINEが楽天店舗のリピートに効くのか
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、LINEがリピートに効く理由は<strong className="text-navy-900">「届きやすく、開かれやすく、会話に近い」</strong>からです。リピートは「買ってくれた人を忘れない・忘れられない」ことから始まります。その点でLINEは、メールより手元で開かれやすい接点になりえます。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              第一原理に立ち返ると、店舗が本当に解きたいのは「一度きりの購入で終わらせず、もう一度買ってもらう」ことです。そのためには、購入後につながり続けられる場所が要ります。LINEは日常的に開かれるアプリの中にあるため、再購入のきっかけ（入荷・季節・特典）を、相手の生活の近いところに置けます。
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              LINEがリピートに向く理由を整理すると、次の3点に集約されます。
            </p>
            <ul className="space-y-3 mb-6">
              {[
                "開封・反応が得やすい：プッシュ通知が届き、短い案内でも目に触れやすい",
                "1対1の会話に近い：問い合わせやお礼のやり取りで関係が深まりやすい",
                "リピーターと相性が良い：一度買った人ほど友だちになってもらいやすい",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-700 leading-relaxed">
              一方で、LINEは「友だちになってもらって初めて使える」点が前提です。新規のお客様をいきなり集める道具ではなく、<strong className="text-navy-900">すでに接点のある人を逃さないための道具</strong>だと捉えると、役割がはっきりします。リピート全体の設計は、<Link href="/blog/rakuten-repeat-ltv-crm" className="text-accent font-medium underline">楽天のリピート・LTVを伸ばすCRMの基本</Link>もあわせてご覧ください。
            </p>
          </section>

          {/* Section 2 */}
          <section id="position" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. 楽天運営でLINEをどう位置づけるか
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、LINEは楽天運営の中で<strong className="text-navy-900">「購入後のリピート導線の受け皿」</strong>として位置づけるのが効果的です。集客・販売の主戦場は楽天店舗のまま、LINEは「買ってくれた人とつながり続ける場所」と役割を限定します。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              よくある失敗は、LINEを「もう一つの集客チャネル」と考えてしまうことです。友だちがいない状態でいくら配信機能を整えても、届く相手がいません。順番としては、<strong className="text-navy-900">①楽天で買ってもらう → ②購入後に友だちになってもらう → ③配信・1対1で再購入につなげる</strong>、という流れで考えます。
            </p>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">楽天店舗＝集客と販売の場 ／ LINE＝買った人とつながり、もう一度買ってもらう場</strong>
              </p>
            </div>

            <p className="text-gray-700 leading-relaxed">
              なお、この位置づけを実装する前提として、<strong className="text-navy-900">楽天店舗からLINEへ誘導する各導線が、楽天の規約・仕様で認められる形かどうかの確認が欠かせません</strong>。どの場所で・どんな形なら案内できるかは楽天側の取り決めに従う必要があるため、設計と確認はセットで進めてください（詳細は第6章）。
            </p>
          </section>

          {/* Section 3 */}
          <section id="friends" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. 友だちを増やす導線（規約の範囲で）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、友だちは<strong className="text-navy-900">「買ってくれた人に、買ったあとのタイミングで、価値を添えて案内する」</strong>と増えやすくなります。やみくもに数を追うより、リピートしてくれる可能性が高い人に絞って案内するほうが、後の配信が効きます。
            </p>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-lg mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">重要：</strong>以下は「考え方」です。楽天店舗の画面・メール・同梱物から外部（LINE）へ誘導できるかは、<strong className="text-navy-900">楽天の規約・仕様による制約がありうる</strong>領域です。どの導線を・どの形で使えるかは、必ず楽天の最新ガイドラインで確認してから実装してください。ここに挙げた例も、実施可否はその確認結果に従ってください。
              </p>
            </div>

            <h3 className="text-lg font-bold text-navy-900 mb-4">案内するタイミングの考え方</h3>
            <ul className="space-y-3 mb-8">
              {[
                "購入直後（注文後の連絡など、楽天で認められる範囲の接点）",
                "商品到着の前後（届く期待が高く、案内に目が向きやすい）",
                "同梱物（商品に同封する案内物。形式が規約に沿うか要確認）",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="text-lg font-bold text-navy-900 mb-4">「価値を添える」案内文の作り方</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              友だち追加は「相手にとっての得」があると進みます。次のような、受け取る側のメリットを一言で添えます。
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "次回に使える特典（クーポンや優待。内容・告知方法は規約に沿う形で）",
                "入荷・再販・季節商品のいち早いお知らせ",
                "使い方・お手入れ・困ったときの相談がしやすいこと",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm font-bold text-navy-900 mb-2">友だち増やしのチェックリスト</p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>□ その導線（画面・メール・同梱物）が楽天の規約・仕様で認められる形か確認したか</li>
                <li>□ 案内するのは「買ってくれた人」中心になっているか</li>
                <li>□ 友だちになる「相手のメリット」を一言で示せているか</li>
                <li>□ 追加の手間が最小か（QRや一手で完了する導線か／可否は要確認）</li>
                <li>□ 追加直後に届く最初のメッセージ（あいさつ）を用意したか</li>
              </ul>
            </div>
          </section>

          {/* Section 4 */}
          <section id="broadcast" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. 配信・1対1対応の活かし方
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、LINEは<strong className="text-navy-900">「配信（みんなへ）」と「1対1（その人へ）」を分けて使う</strong>と効果が出ます。配信で再購入のきっかけを作り、1対1で関係を深める。この2つを役割で分けるのが基本です。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">配信（みんなへ届ける）の活かし方</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              配信は「相手にとって意味のあるタイミング」に絞ります。売り込みの連投はブロックを招くため、次のような場面に限定すると効きます。
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "イベント時（楽天のセールやキャンペーンに合わせた一言）",
                "入荷・再販・季節商品のお知らせ",
                "リピーター向けの特典案内（内容・表現は規約に沿う形で）",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="text-lg font-bold text-navy-900 mb-4">1対1対応（その人へ向き合う）の活かし方</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              LINEの強みは、会話に近い1対1のやり取りができることです。使い方・サイズ・お手入れなどの相談に丁寧に答えると、それ自体が次の購入につながります。問い合わせ対応は「コスト」ではなく「リピートのきっかけ」と捉えると、力の入れどころが変わります。
            </p>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                避けたい使い方は<strong className="text-navy-900">「毎日の売り込み連投」「全員に同じ案内を高頻度で送る」</strong>こと。LINEは届きやすい分、煩わしいと感じられた瞬間にブロックされます。<strong className="text-navy-900">「受け取って良かった」と思える内容か</strong>を毎回の基準にしてください。
              </p>
            </div>
            <p className="text-gray-700 leading-relaxed">
              なお、最初の購入で良い体験を作ることも、友だちを増やしリピートにつなげる土台です。レビューを通じた信頼づくりは、<Link href="/blog/rakuten-review-strategy" className="text-accent font-medium underline">楽天のレビュー獲得・対応の戦略</Link>もあわせてご覧ください。
            </p>
          </section>

          {/* Section 5 */}
          <section id="vs-mail" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. メルマガとLINEの使い分け
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、メルマガとLINEは<strong className="text-navy-900">どちらかに寄せるのではなく、役割で重ねて使う</strong>のが現実的です。両者は届き方も読まれ方も違うため、片方の代わりにはなりません。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">観点</th>
                    <th className="px-4 py-3 text-left font-medium">メルマガ</th>
                    <th className="px-4 py-3 text-left font-medium">LINE</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["届く相手", "広く一斉に届けやすい", "友だちになった人に限られる"],
                    ["開かれ方", "埋もれやすいが情報量を載せられる", "通知が届きやすく短文向き"],
                    ["向く内容", "長めの告知・特集・複数商品", "短い告知・入荷・1対1の相談"],
                    ["主な役割", "全体への定期的なお知らせ", "リピーターとの近い接点"],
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
              使い分けの基本形は、<strong className="text-navy-900">「メルマガで全体に届け、LINEは反応の早い層・リピーター向けの近い接点として重ねる」</strong>こと。同じ告知でも、メルマガでは詳しく、LINEでは要点を短く、と出し分けると重複感が出ません。
            </p>
            <p className="text-gray-700 leading-relaxed">
              なお本記事は「LINE」に特化しています。メルマガ単体の作り方や配信設計、リピート施策の全体像は本記事の範囲外です。リピート全体の組み立ては<Link href="/blog/rakuten-repeat-ltv-crm" className="text-accent font-medium underline">楽天のリピート・LTVを伸ばすCRMの基本</Link>を参照し、LINEはその中の一つの接点として位置づけてください。
            </p>
          </section>

          {/* Section 6 / 規約ヘッジ（最重要・独立章） */}
          <section id="rules" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. 規約・最新確認の注意（最重要）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、<strong className="text-navy-900">楽天店舗からLINEへの誘導は、楽天の規約・仕様によって可否や方法に制約がありうる</strong>ため、実装前の確認が欠かせません。本記事の内容は一般的な考え方であり、具体的な可否を保証・断定するものではありません。
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              特に、次の点は店舗ごと・時期ごとに取り扱いが異なりうるため、必ずご自身で最新情報を確認してください。
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "店舗ページ・商品ページ上での外部サービスへの誘導表記が認められるか",
                "注文確認メールなど楽天経由の連絡に外部誘導を含めてよいか",
                "同梱物（チラシ・カード等）での案内に制約があるか",
                "クーポン・特典の告知方法に決まりがあるか",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-lg">
              <p className="text-sm font-bold text-navy-900 mb-2">確認先の目安</p>
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">楽天の最新の出店規約・ガイドライン、RMS内のヘルプ・お知らせ、楽天の担当窓口（ECC等）</strong>で、「自店の場合に何がどこまで認められるか」をその都度確認してください。規約は改定されることがあるため、<strong className="text-navy-900">過去に問題なかった方法でも、施策を始める前に再確認する</strong>のが安全です。判断に迷う場合は、自己判断で進めず楽天側に確認することをおすすめします。
              </p>
            </div>
          </section>

          {/* Section 7 */}
          <section id="first-step" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. 今日できる第一歩
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、今日できる第一歩は<strong className="text-navy-900">「規約を確認し、受け皿を1つ用意し、買ってくれた人に案内する」</strong>の3つだけです。完璧な仕組みは要りません。小さく始めて、反応を見ながら育てます。
            </p>

            {[
              {
                num: "1",
                title: "楽天の規約・仕様を確認する",
                body: "まず、自店の場合に「どの場所で・どんな形でLINEへ案内してよいか」を、楽天の最新ガイドライン・RMSヘルプ・担当窓口で確認します。ここを飛ばして導線を作らないことが、何よりの第一歩です。",
              },
              {
                num: "2",
                title: "受け皿（公式アカウントと最初のあいさつ）を整える",
                body: "公式アカウントを用意し、友だち追加直後に届く最初のメッセージ（あいさつと、何が届くか）を1通だけ作ります。空のアカウントに友だちを集めても再購入には繋がりません。受け皿を先に作ります。",
              },
              {
                num: "3",
                title: "買ってくれた人に、価値を添えて案内する",
                body: "確認した規約の範囲で、購入後のタイミングに「次回に使える特典」「入荷のお知らせ」などのメリットを一言添えて案内します。新規ではなく、まず既存のお客様から。少数でも友だちが増え始めたら、配信と1対1対応を試していきます。",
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
                この3つができれば、LINEは「とりあえず作ったアカウント」ではなく<strong className="text-navy-900">「リピートの受け皿」</strong>として動き始めます。あとは反応を見ながら、配信のタイミングと内容を少しずつ磨いていくだけです。
              </p>
            </div>
          </section>

          {/* Section 8 / Original + 実績コールアウト */}
          <section id="know-how" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              8. 当社が現場で重視するLINE運用の勘所
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここからは一般論ではなく、当社が支援現場で実際に意識している、<strong className="text-navy-900">LINEを「リピートの受け皿」として機能させるための勘所（定性的な見方）</strong>です。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">当社が大切にしているLINE運用の見方</h3>
            {[
              {
                num: "1",
                title: "友だちの数より「買った人の割合」を見る",
                body: "私たちは友だちの総数を追いません。大切なのは、その中に「実際に買ってくれた人」がどれだけいるかです。買った人中心の友だちは、配信や1対1が再購入につながりやすいからです。",
              },
              {
                num: "2",
                title: "LINE単体で考えず、購入後の流れ全体で設計する",
                body: "私たちはLINEを単独の施策にしません。同梱物・購入後の連絡・配信を一本の流れとして設計し、LINEはその中の「つながり続ける接点」として置きます。点ではなく線で考えると、受け皿が機能します。",
              },
              {
                num: "3",
                title: "送る前に「規約で大丈夫か」を必ず確認する",
                body: "私たちは導線を作る前に、必ず楽天側の取り決めを確認します。良かれと思った案内が規約に触れると、店舗そのものに影響しかねないからです。攻めの前に、確認を欠かしません。",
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

            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※ここで紹介しているのは当社の「考え方・見方」であり、具体的な設定値や個別店舗の固有情報、楽天の規約解釈そのものは含みません。実際の可否は楽天の最新情報をご確認ください。CRM設計から日々の運用までご一緒した事例は、<Link href="/cases" className="text-accent font-medium underline">導入事例</Link>をご覧ください。
              </p>
            </div>

            {/* 実績コールアウト（事例04：日本茶/ギフト・同梱物×ステップ配信×LINE） */}
            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg my-8">
              <p className="font-bold text-navy-900 mb-2">支援実績から（実際の現場より）</p>
              <p className="text-gray-700 leading-relaxed mb-3">
                ある日本茶・ギフト系の店舗を支援した際、「新規は獲れるのにリピートにつながらない（蛇口は開くのに受け皿がない）」という状態でした。そこで、商品に同梱する案内物・購入後のステップ配信・LINEでの接点を一本の流れとして組み合わせ、買ってくれた人がもう一度買う「受け皿」を作りました。結果として、広告への依存度を下げながら、後継商品のリピートが伸びて売上を前年比でプラスに伸ばすことができました。LINEを単独ではなく、購入後の流れの一部として設計したことが効きました。
              </p>
              <p className="text-gray-700 leading-relaxed text-sm mb-3">
                ※社名は伏せ、数値は概数・定性で記載しています。具体的な施策可否は楽天の最新規約に従って実施しています。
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
                  q: "楽天店舗からLINE公式アカウントへ友だちを誘導してもいいですか？",
                  a: "楽天店舗からLINEなど外部サービスへの誘導は、楽天の規約・仕様によって可否や方法に制約がありうる領域です。本記事では断定を避けています。実際に導線を設ける前に、必ず楽天の最新ガイドラインやRMSのヘルプ、楽天の担当窓口で、何がどこまで認められているかをご確認ください。規約は変わることがあるため、過去に問題なかった方法でも、その都度の確認をおすすめします。",
                },
                {
                  q: "楽天運営でLINEとメルマガはどう使い分ければいいですか？",
                  a: "役割で分けるのが基本です。メルマガは到達できる相手が広く、長めの情報やイベント告知を一斉に届けるのに向きます。LINEは開封されやすく、短い告知や1対1のやり取りに向きます。どちらかに寄せるより、まずメルマガで全体に届け、LINEは反応の早い層やリピーター向けの接点として重ねる、という併用が現実的です。詳しくは本文の使い分けの章をご覧ください。",
                },
                {
                  q: "LINEの友だちはどうやって増やせばいいですか？",
                  a: "考え方は「すでに買ってくれた人に、買ったあとのタイミングで案内する」ことです。たとえば商品に同梱する案内物や、購入後の連絡の中で、友だち追加の価値（次回に使える特典や、サポートが受けやすいなど）を一言添えます。ただし楽天店舗の画面やメールから外部への誘導は規約・仕様の制約がありうるため、どの場所で・どんな形で案内できるかは楽天の最新ガイドラインで必ず確認してから設計してください。",
                },
                {
                  q: "LINEの配信は週に何回くらいが適切ですか？",
                  a: "回数そのものより「ブロックされない頻度と内容か」で考えます。LINEは通知が届きやすい分、頻度が高すぎたり売り込みばかりだと、すぐブロックや非表示につながります。目安としては、イベントや入荷など相手に意味のあるタイミングに絞り、毎回「受け取って良かった」と思える内容にすることを優先します。最適な頻度は商材やお客様層で変わるため、ブロック率や開封の反応を見ながら調整してください。",
                },
                {
                  q: "LINEを始めても、すぐにリピートは増えますか？",
                  a: "LINEは「友だちを集める」段階と「集めた友だちがリピートする」段階の両方が回り始めて、はじめて効果が見えます。導入してすぐに売上が大きく動くより、購入後の接点として少しずつ友だちが増え、配信や1対1対応を通じて再購入が積み上がる、という育て方が現実的です。本記事では今日できる第一歩から、リピートの受け皿として機能させるまでの手順を整理しています。",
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
              楽天店舗のLINE活用は、<strong className="text-navy-900">「買ってくれた人とつながり続け、もう一度買ってもらう受け皿」</strong>として位置づけるのが鉄則です。新規集客の道具ではなく、リピートの土台。買った人に価値を添えて案内して友だちを増やし、配信と1対1対応で関係を深め、メルマガとは役割で重ねる。そして何より、<strong className="text-navy-900">楽天店舗から外部への誘導は規約・仕様の制約がありうるため、実装前に必ず楽天の最新ガイドラインで可否・方法を確認する</strong>こと。これがLINE活用の出発点です。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { label: "位置づけ", value: "集客ではなくリピートの受け皿" },
                  { label: "友だち増やし", value: "買った人に価値を添えて案内する" },
                  { label: "配信と1対1", value: "意味あるタイミングに絞り、関係を深める" },
                  { label: "メルマガと", value: "代替ではなく役割で重ねて使う" },
                  { label: "最重要", value: "外部誘導の可否は楽天の最新規約で必ず確認" },
                  { label: "第一歩", value: "規約確認→受け皿→既存客へ案内の順" },
                ].map((item) => (
                  <div key={item.label} className="bg-white rounded-lg p-4 border border-gray-100">
                    <p className="text-xs text-accent font-bold mb-1">{item.label}</p>
                    <p className="text-sm text-gray-700">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Inline CTA */}
          <section className="mb-16">
            <div className="bg-navy-900 text-white rounded-xl p-8">
              <p className="text-lg font-bold mb-3">LINEを「作っただけ」で終わらせていませんか？</p>
              <p className="text-sm text-gray-300 leading-relaxed mb-6">
                規約に沿った導線設計から、購入後の流れとLINEを一本につなぐリピートの受け皿づくりまで、店舗の状況に合わせて伴走します。まずはお気軽にご相談ください。
              </p>
              <Link
                href="/contact"
                className="inline-block bg-accent text-white font-medium px-6 py-3 rounded-lg hover:opacity-90 transition-opacity text-sm"
              >
                無料で相談する →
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
                  slug: "rakuten-repeat-ltv-crm",
                  title: "楽天のリピート率を上げてLTVを改善するCRM設計｜新規依存から抜け出す仕組みの作り方",
                },
                {
                  slug: "rakuten-review-strategy",
                  title: "楽天でレビューを増やす方法と低評価への対応｜コピペで使える依頼文・返信テンプレ集",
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
