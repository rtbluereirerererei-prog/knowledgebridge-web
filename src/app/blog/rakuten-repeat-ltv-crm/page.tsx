import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "楽天のリピート率を上げてLTVを改善するCRM設計｜新規依存から抜け出す仕組みの作り方",
  description:
    "楽天市場でリピート率を上げ、LTVを改善するためのCRM設計を解説。新規だけでは利益が残らない構造、リピート率とLTVの基本、同梱物・フォロー・メルマガ/LINE・レビュー依頼の型、ファン化、自己診断の進め方まで実務目線でまとめます。",
  keywords: [
    "楽天 リピート率 上げる",
    "楽天 LTV 改善",
    "楽天 CRM",
    "楽天 リピーター 増やす",
    "楽天 顧客 ファン化",
    "楽天 メルマガ LINE",
  ],
  openGraph: {
    title:
      "楽天のリピート率を上げてLTVを改善するCRM設計｜新規依存から抜け出す仕組みの作り方",
    description:
      "楽天市場でリピート率を上げ、LTVを改善するCRM設計を解説。新規依存の構造、リピート率とLTVの基本、リピートを生む施策の型、ファン化、自己診断の進め方までまとめます。",
    type: "article",
    publishedTime: "2026-04-22",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "楽天のリピート率を上げてLTVを改善するCRM設計｜新規依存から抜け出す仕組みの作り方",
  datePublished: "2026-04-22",
  dateModified: "2026-04-22",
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
    "楽天市場でリピート率を上げ、LTVを改善するためのCRM設計を解説。新規だけでは利益が残らない構造、リピート率とLTVの基本、同梱物・フォロー・メルマガ/LINE・レビュー依頼の型、ファン化、自己診断の進め方まで実務目線でまとめます。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/rakuten-repeat-ltv-crm",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "楽天でリピート率を上げるには、まず何から始めればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "いきなりメルマガやLINEを始める前に、まず「一度買ってくれたお客様に、購入後どんな体験が届いているか」を棚卸ししてください。同梱物・サンクスメール・フォローの有無を確認し、抜けているところから順に埋めるのが、コストをかけずに着手できる出発点です。",
      },
    },
    {
      "@type": "Question",
      name: "リピート率とLTVは何が違うのですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "リピート率は「一度買ったお客様のうち、もう一度買ってくれた人の割合」です。LTV（顧客生涯価値）は「一人のお客様が取引の期間を通じて、合計でどれだけ買ってくれるか」を金額で表したものです。リピート率が上がるとLTVも上がりやすく、両者は連動して動く関係にあります。",
      },
    },
    {
      "@type": "Question",
      name: "楽天ではメルマガやLINEで再購入を促せますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "楽天には店舗からお客様へ案内を届ける仕組みがあり、再購入のきっかけづくりに活用できます。ただし利用できる機能・配信のルール・条件は変わることがあるため、実際に使う前にRMSの最新の案内で利用可否や条件を必ずご確認ください。仕組みに頼り切る前に「何を伝えれば再び買いたくなるか」という中身の設計が先になります。",
      },
    },
    {
      "@type": "Question",
      name: "レビュー依頼はリピートにつながりますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "レビュー依頼は、お客様と接点をもう一度持つきっかけになり、丁寧なお礼や使い方の案内とセットにすることで再購入の入り口にもなります。レビュー自体も新規のお客様の判断材料になるため、リピートと新規の両面に効きやすい施策です。依頼の文面やタイミングは店舗ごとに調整するのがおすすめです。",
      },
    },
    {
      "@type": "Question",
      name: "リピート施策は自分でやるのと、プロに任せるのとどちらがいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "同梱物の見直しやサンクスメールの整備など、最初の一歩は自店でも始められます。一方で、購入後の体験を一連の流れとして設計し、継続的に回す仕組みづくりは手間がかかり、後回しになりがちです。自店で土台を作りつつ、設計や運用の型づくりでプロを使うと、無理なく続けやすくなります。当社の無料相談では、現状に合った進め方からご一緒します。",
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
              リピート・LTV・CRM
            </span>
            <time dateTime="2026-04-22" className="text-gray-400">
              2026.04.22
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            楽天のリピート率を上げてLTVを改善するCRM設計｜
            <br className="hidden md:inline" />
            新規依存から抜け出す「もう一度買われる」仕組みの作り方
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            楽天で売上を伸ばそうとすると、つい広告や新規集客に意識が向きがちです。けれど、<strong className="text-navy-900">広げた新規をリピートにつなげる仕組み</strong>がないと、利益はなかなか残りません。一度買ってくれたお客様にもう一度買っていただく ── この「リピート率」と「LTV（顧客生涯価値）」をどう設計するかが、安定して伸びる店舗とそうでない店舗を分けます。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            本記事では、なぜ新規だけでは利益が残らないのかという構造から、リピート率とLTVの基本、<strong className="text-navy-900">リピートを生むCRMの具体的な型（同梱物・フォロー・メルマガ/LINE・レビュー依頼）、ファン化、そしてどこから始めるかの自己診断</strong>までを、楽天運営支援の現場目線で整理します。
          </p>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#why-new-only" className="hover:text-accent transition-colors">1. なぜ新規だけでは利益が残らないのか</a></li>
              <li><a href="#basics" className="hover:text-accent transition-colors">2. リピート率とLTVの基本（用語をやさしく）</a></li>
              <li><a href="#crm-design" className="hover:text-accent transition-colors">3. リピートを生むCRM設計の型</a></li>
              <li><a href="#fan" className="hover:text-accent transition-colors">4. ファン化 ── お客様が「顔を持つ」状態へ</a></li>
              <li><a href="#where-to-start" className="hover:text-accent transition-colors">5. どこから始めるか（自己診断）</a></li>
              <li><a href="#our-knack" className="hover:text-accent transition-colors">6. 楽天実運営で効いたリピート施策の勘所</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">7. よくある質問（FAQ）</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">8. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="why-new-only" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. なぜ新規だけでは利益が残らないのか
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論から言うと、新規集客は<strong className="text-navy-900">「最もコストがかかる売上の作り方」</strong>だからです。広告費・クーポン・ポイント原資をかけて新しいお客様を呼んでも、その一回の購入で利益を取り切るのは簡単ではありません。
            </p>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">新規だけで回す ＝ 集客コストを毎回ゼロから払い続ける</strong>。リピートは、一度払った集客コストを「2回目・3回目の購入」で回収していく構造です。
              </p>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              第一原理に立ち返ると、店舗が本当に解きたいのは「売上を増やす」ことではなく、<strong className="text-navy-900">「利益を残しながら売上を続ける」</strong>ことです。新規だけに頼る状態は、いわば穴の空いたバケツに水を注ぎ続けるようなもので、注ぐ量（広告費）を止めた瞬間に売上も止まってしまいます。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              一方、リピートしてくれるお客様は、すでにあなたの店舗・商品を知っています。改めて認知させる広告費がいらず、購入までの心理的なハードルも低い。だから、同じ売上でもリピート由来のほうが利益が残りやすいのです。
            </p>
            <p className="text-gray-700 leading-relaxed">
              なお、「集客はできているのに売れない」「アクセスはあるのに伸びない」という構造的な悩みがある場合は、リピート以前に入口側の見直しが必要なこともあります。あわせて<Link href="/blog/rakuten-traffic-no-sales" className="text-accent font-medium underline">アクセスはあるのに売れない原因</Link>もご覧ください。
            </p>
          </section>

          {/* Section 2 */}
          <section id="basics" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. リピート率とLTVの基本（用語をやさしく）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              リピートの話を進める前に、よく出てくる2つの言葉を、できるだけかんたんな言い方で整理しておきます。むずかしく考える必要はありません。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">用語</th>
                    <th className="px-4 py-3 text-left font-medium">かんたんな意味</th>
                    <th className="px-4 py-3 text-left font-medium">店舗での見方</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["リピート率", "一度買ったお客様のうち、もう一度買ってくれた人の割合", "高いほど、新規を呼んだあとに売上が積み上がりやすい"],
                    ["LTV（顧客生涯価値）", "一人のお客様が、付き合いの間に合計でいくら買ってくれるか", "高いほど、新規一人を獲得するためにかけられるコストの上限が上がる"],
                    ["購入頻度", "一定期間に何回買ってくれるか", "高めると、同じお客様からの年間売上が増える"],
                    ["離脱（休眠）", "一度買ったきり戻ってこない状態", "ここを減らすことが、リピート率改善の半分を占める"],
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
              ざっくり言えば、<strong className="text-navy-900">リピート率は「もう一度買ってくれる割合」、LTVは「一人のお客様が生涯でいくら買ってくれるか」</strong>です。この2つは連動していて、リピート率が上がるとLTVも上がりやすくなります。
            </p>
            <p className="text-gray-700 leading-relaxed">
              大事なのは、これらを完璧に計算することよりも、<strong className="text-navy-900">「一度買ったお客様が戻ってこない状態を放置していないか」</strong>に気づくことです。数字の精緻化は後回しでよく、まずは「リピートの仕組みがあるか・ないか」を見るところから始めれば十分です。
            </p>
          </section>

          {/* Section 3 */}
          <section id="crm-design" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. リピートを生むCRM設計の型
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、リピートは<strong className="text-navy-900">「購入後にどんな体験を届けるか」</strong>を設計することで生まれます。CRMというと難しく聞こえますが、要は「買ってくれたお客様と、もう一度つながる仕組み」のことです。代表的な4つの型を整理します。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">施策</th>
                    <th className="px-4 py-3 text-left font-medium">ねらい</th>
                    <th className="px-4 py-3 text-left font-medium">届けるタイミングの目安</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["同梱物（同封チラシ・お礼カード）", "開封時の体験を高め、次回の案内を手元に残す", "商品到着のとき"],
                    ["購入後フォロー（サンクス・使い方案内）", "不安を解消し「買ってよかった」を作る", "購入直後〜到着後すぐ"],
                    ["メルマガ/LINEなどの再接触", "再購入のきっかけと情報を届け続ける", "購入後〜定期的に"],
                    ["レビュー依頼", "接点を持ち直し、満足を言葉にしてもらう", "使い始めたころ"],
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

            <h3 className="text-lg font-bold text-navy-900 mb-4">1. 同梱物 ── いちばん確実に「次」を渡せる接点</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              お礼カードや次回案内のチラシは、商品と一緒に必ずお客様の手元に届く、もっとも確実な接点です。デジタルの配信と違って見てもらえる確率が高く、開封時の印象も大きく左右します。「買ってよかった」と感じてもらう一言と、次にまた選んでもらうきっかけを、紙一枚に込められます。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">2. 購入後フォロー ── 「買ってよかった」を作る</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              注文・発送のお知らせに加えて、使い方の案内や「困ったときの連絡先」を伝えるだけで、お客様の不安はぐっと減ります。最初の購入体験が良ければ、次の購入につながりやすくなります。逆に、買ったあと何の連絡もないと、お客様の記憶からも店舗が消えてしまいます。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">3. メルマガ/LINEなどの再接触</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              楽天には、店舗からお客様へ案内を届ける仕組みがあり、再購入のきっかけづくりに使えます。ただし、<strong className="text-navy-900">利用できる機能・配信のルール・条件は変わることがある</strong>ため、実際に使う際はRMSの最新の案内で利用可否や条件を必ずご確認ください。大切なのは仕組みそのものより、「何を伝えれば、また買いたくなるか」という中身の設計です。売り込み一辺倒ではなく、役立つ情報やお客様にとっての価値を届ける姿勢が、結果的にリピートにつながります。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">4. レビュー依頼 ── リピートと新規の両方に効く</h3>
            <p className="text-gray-700 leading-relaxed">
              レビュー依頼は、お客様ともう一度接点を持つきっかけになります。丁寧なお礼や使い方の案内とセットにすれば再購入の入り口になり、書いてもらったレビューは新規のお客様の判断材料にもなります。リピートと新規の両面に効きやすい施策です。レビューの集まりやアクセスの活かし方は、<Link href="/blog/rakuten-sales-not-growing-causes" className="text-accent font-medium underline">楽天で売上が伸びない原因</Link>とも関わってきます。
            </p>
          </section>

          {/* Section 4 */}
          <section id="fan" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. ファン化 ── お客様が「顔を持つ」状態へ
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              リピート施策の先にあるのが「ファン化」です。結論として、ファン化とは<strong className="text-navy-900">「お客様にとって、あなたの店舗が"その他大勢の中の一つ"ではなくなる状態」</strong>を指します。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              多くの店舗にとって、お客様は「注文番号」でしかありません。逆もまた同じで、お客様にとっても店舗は「たまたま安かった店」のひとつです。この関係のままだと、もっと安い店が出れば、お客様はすぐにそちらへ移ってしまいます。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              ファン化とは、この関係を<strong className="text-navy-900">「顔の見える関係」に近づけていく</strong>ことです。お客様の側に「またこの店で買いたい」という気持ちが芽生え、店舗の側も「どんなお客様が、何を求めて買ってくれているか」が見えてくる。価格だけで選ばれる状態から、価格以外の理由でも選ばれる状態へ移していく取り組みと言えます。
            </p>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">ファン化のサイン</strong>：「指名買い」が増える／レビューに店舗への言及が出る／問い合わせが「相談」のトーンになる。こうした変化が、価格競争から一歩抜け出している証拠です。
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section id="where-to-start" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. どこから始めるか（自己診断）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、リピート施策は<strong className="text-navy-900">「いま抜けているところ」から順に埋める</strong>のが、コストをかけずに効かせるコツです。次のチェックで、自店の現在地を確認してください。当てはまらない（＝できていない）項目が、最初に着手すべきところです。
            </p>

            <ul className="space-y-3 mb-8">
              {[
                "商品に、お礼や次回案内の同梱物を一枚でも入れている",
                "購入後に、お礼や使い方を伝えるフォローを届けている",
                "メルマガ/LINEなど、再びお客様とつながる手段を持っている（利用条件は要確認）",
                "レビュー依頼を、丁寧なお礼とセットで行っている",
                "「一度買ったきり戻ってこないお客様」がどれくらいいるか、感覚でも把握している",
                "リピートしてくれる常連のお客様が、誰なのかイメージできる",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <p className="text-gray-700 leading-relaxed mb-6">
              チェックがつかない項目が多いほど、リピートの「取りこぼし」が大きいということです。<strong className="text-navy-900">まずは上から一つずつ</strong>。同梱物やフォローのように、明日からでも始められるものから手をつけるのが現実的です。
            </p>
            <p className="text-gray-700 leading-relaxed">
              なお、こうした購入後の体験づくりは、運用を続けられる体制があってこそ効いてきます。属人化せずに回す体制の作り方は、<Link href="/blog/rakuten-ai-insourcing" className="text-accent font-medium underline">楽天運営をAIで内製化する考え方</Link>もあわせて参考にしてください。
            </p>
          </section>

          {/* Section 6 */}
          <section id="our-knack" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. 楽天実運営で効いたリピート施策の勘所
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここからは一般論ではなく、当社が楽天店舗の運営支援の現場で実際に大切にしている、リピート施策の<strong className="text-navy-900">勘所（考え方）</strong>です。具体的な設定値や個別店舗の固有情報は含みませんが、現場で繰り返し効いた感触のあるポイントを共有します。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">私たちが大切にしている3つの勘所</h3>
            {[
              {
                num: "1",
                title: "「新規施策」より先に「取りこぼし」を止める",
                body: "広告を増やす前に、まず一度買ったお客様が戻ってこない理由を潰します。穴を塞がずに水を注いでも、利益は残りません。リピートの取りこぼしを止めるほうが、新規を増やすより効きが速いことが多いと感じています。",
              },
              {
                num: "2",
                title: "売り込みより「買ってよかった」を先に作る",
                body: "再接触の手段を持っても、毎回セール告知ばかりだとお客様は離れます。先に「この店で買ってよかった」という体験を作るほうが、結果的に再購入につながりやすい。順番が逆になっている店舗ほど、伸びしろが大きい印象です。",
              },
              {
                num: "3",
                title: "一斉配信より「同じ施策を続ける」",
                body: "凝った仕掛けを一度やって終わるより、同梱物やフォローのような地味な接点を欠かさず続けるほうが効きます。リピートは積み重ねで生まれるため、続けられる形に落とし込むことを最優先にしています。",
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
              共通しているのは、<strong className="text-navy-900">「派手な一発」より「続けられる仕組み」を選ぶ</strong>という姿勢です。リピートは一回のキャンペーンでは作れず、購入後の体験を一連の流れとして設計し、淡々と回し続けることでしか積み上がりません。だからこそ私たちは、続けられる型に落とし込むことを何より重視しています。
            </p>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※ここで紹介しているのは私たちの「考え方・勘所」であり、具体的な数値や個別店舗の固有情報は含みません。実際の設計は、店舗ごとの商材・客層・体制を見て行います。リピートの仕組みを整えたことで、広告に頼り切らない売上の土台ができた支援先もあります。具体的な事例は<Link href="/cases" className="text-accent font-medium underline">導入事例</Link>をご覧ください。
              </p>
            </div>
          </section>

          {/* 支援実績コールアウト */}
          <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg my-8"><p className="font-bold text-navy-900 mb-2">支援実績から（実際の現場より）</p><p className="text-sm text-gray-700 leading-relaxed mb-3">京都ブランドの日本茶店舗（中堅規模）では、急須など器具を初めて買ったお客様を茶葉の2回目購入へ繋ぐ設計に切り替え、同梱物・購入後のステップメール・LINEを組み合わせて再購入の受け皿を整えました。その結果、広告への依存度を下げながら売上を前年比プラスに伸ばせた手応えがあります。ギフトスイーツの店舗でも、購入後フォローとレビュー催促をセットで続けたことでリピート比率が高まり、毎日売上が立つ常時稼働の状態に変わりました。<Link href="/cases" className="text-accent font-medium underline">公開している事例はこちら</Link></p></div>

          {/* Mid CTA */}
          <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-16">
            <p className="text-sm text-gray-700 leading-relaxed">
              「自店はどのリピート施策から手をつけるべきか」を整理したい方へ。購入後の体験とCRMの現状を一緒に棚卸しするところから、<Link href="/contact" className="text-accent font-medium underline">無料相談</Link>で対応しています。お気軽にご相談ください。
            </p>
          </div>

          {/* Section 7 / FAQ */}
          <section id="faq" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. よくある質問（FAQ）
            </h2>

            <div className="space-y-4">
              {[
                {
                  q: "楽天でリピート率を上げるには、まず何から始めればいいですか？",
                  a: "いきなりメルマガやLINEを始める前に、まず「一度買ってくれたお客様に、購入後どんな体験が届いているか」を棚卸ししてください。同梱物・サンクスメール・フォローの有無を確認し、抜けているところから順に埋めるのが、コストをかけずに着手できる出発点です。",
                },
                {
                  q: "リピート率とLTVは何が違うのですか？",
                  a: "リピート率は「一度買ったお客様のうち、もう一度買ってくれた人の割合」です。LTV（顧客生涯価値）は「一人のお客様が取引の期間を通じて、合計でどれだけ買ってくれるか」を金額で表したものです。リピート率が上がるとLTVも上がりやすく、両者は連動して動く関係にあります。",
                },
                {
                  q: "楽天ではメルマガやLINEで再購入を促せますか？",
                  a: "楽天には店舗からお客様へ案内を届ける仕組みがあり、再購入のきっかけづくりに活用できます。ただし利用できる機能・配信のルール・条件は変わることがあるため、実際に使う前にRMSの最新の案内で利用可否や条件を必ずご確認ください。仕組みに頼り切る前に「何を伝えれば再び買いたくなるか」という中身の設計が先になります。",
                },
                {
                  q: "レビュー依頼はリピートにつながりますか？",
                  a: "レビュー依頼は、お客様と接点をもう一度持つきっかけになり、丁寧なお礼や使い方の案内とセットにすることで再購入の入り口にもなります。レビュー自体も新規のお客様の判断材料になるため、リピートと新規の両面に効きやすい施策です。依頼の文面やタイミングは店舗ごとに調整するのがおすすめです。",
                },
                {
                  q: "リピート施策は自分でやるのと、プロに任せるのとどちらがいいですか？",
                  a: "同梱物の見直しやサンクスメールの整備など、最初の一歩は自店でも始められます。一方で、購入後の体験を一連の流れとして設計し、継続的に回す仕組みづくりは手間がかかり、後回しになりがちです。自店で土台を作りつつ、設計や運用の型づくりでプロを使うと、無理なく続けやすくなります。当社の無料相談では、現状に合った進め方からご一緒します。",
                },
              ].map((item, i) => (
                <div key={i} className="border border-gray-200 rounded-lg p-5">
                  <p className="text-sm text-navy-900 font-bold mb-2">Q. {item.q}</p>
                  <p className="text-sm text-gray-700 leading-relaxed">A. {item.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 8 / Summary */}
          <section id="summary" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              8. まとめ
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              楽天で利益を残しながら伸ばす鍵は、<strong className="text-navy-900">「新規を増やす」より先に「もう一度買われる仕組みを作る」</strong>ことです。新規だけに頼る状態は、広告を止めた瞬間に売上も止まる構造を抱えています。リピート率とLTVの基本をおさえ、同梱物・購入後フォロー・メルマガ/LINE・レビュー依頼という購入後の体験を設計し、価格以外の理由で選ばれる「ファン化」へつなげていく。まずは自己診断で抜けているところを一つずつ埋めるところから始めれば十分です。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "前提",
                    value: "新規だけでは集客コストを払い続け、利益が残りにくい",
                  },
                  {
                    label: "基本用語",
                    value: "リピート率は再購入の割合、LTVは生涯での購入額",
                  },
                  {
                    label: "CRMの型",
                    value: "同梱物・購入後フォロー・メルマガ/LINE・レビュー依頼",
                  },
                  {
                    label: "ファン化",
                    value: "価格以外の理由で選ばれる「顔の見える関係」へ",
                  },
                  {
                    label: "始め方",
                    value: "自己診断で抜けている接点を上から一つずつ埋める",
                  },
                  {
                    label: "続けるコツ",
                    value: "派手な一発より、続けられる仕組みを優先する",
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
                  title: "楽天で売上が伸びない原因とは？よくあるつまずきと改善の考え方",
                },
                {
                  slug: "rakuten-sales-improvement-guide",
                  title: "楽天の売上を改善する方法｜伸ばすための基本ステップと優先順位",
                },
                {
                  slug: "rakuten-traffic-no-sales",
                  title: "楽天でアクセスはあるのに売れない原因｜転換率を見直す視点",
                },
                {
                  slug: "rakuten-ai-insourcing",
                  title: "楽天運営をAIで内製化する｜外注に頼り切らない運用体制の作り方",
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
