import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "楽天メルマガの効果的な書き方｜効かない理由と、開封される件名・売れる本文の作り方",
  description:
    "楽天メルマガが効かない理由と、効果を出す書き方を実務目線で解説。誰に・いつ・何を送るかの配信設計、開封される件名の作り方、本文と導線の組み立て、ステップ配信化、配信ルール・規約の注意点までを、件名テンプレや手順つきで整理。今日できる第一歩までまとめます。",
  keywords: [
    "楽天 メルマガ 効果",
    "楽天 メルマガ 書き方",
    "楽天 メールマガジン",
    "楽天 メルマガ 件名",
    "楽天 メルマガ ステップ配信",
    "楽天 CRM メルマガ",
  ],
  openGraph: {
    title: "楽天メルマガの効果的な書き方｜効かない理由と、開封される件名・売れる本文の作り方",
    description:
      "楽天メルマガが効かない理由と、効果を出す書き方を実務目線で解説。配信設計・件名・本文と導線・ステップ配信・規約の注意点までを、件名テンプレや手順つきで整理します。",
    type: "article",
    publishedTime: "2026-05-11",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://knowledge-bridge.co.jp/blog/rakuten-mail-marketing",
  headline:
    "楽天メルマガの効果的な書き方｜効かない理由と、開封される件名・売れる本文の作り方",
  datePublished: "2026-05-11",
  dateModified: "2026-05-11",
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
    "楽天メルマガが効かない理由と、効果を出す書き方を実務目線で解説。誰に・いつ・何を送るかの配信設計、開封される件名の作り方、本文と導線の組み立て、ステップ配信化、配信ルール・規約の注意点までを、件名テンプレや手順つきで整理します。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/rakuten-mail-marketing",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "楽天のメルマガは、どのくらいの頻度で送ればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "頻度よりも「送る理由があるか」で決めることをおすすめします。回数を増やしても、内容が薄いと開封されなくなり、解除も増えます。まずはセール・イベントの告知と、購入直後のお礼・使い方フォローなど、読み手にとって意味のある配信から始め、開封率や解除率の反応を見ながら本数を調整するのが安全です。配信の上限やルールはRMSの最新の案内に従ってください。",
      },
    },
    {
      "@type": "Question",
      name: "楽天メルマガの件名は、どう書けば開封されますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "件名は「自分に関係がある」と一目で分かることが最優先です。スマホで切れない前半に、誰向け・何が・いつまでを入れます。たとえば『【本日20時開始】◯◯ご愛用の方へ｜数量限定セット』のように、対象・内容・期限を前に置くと開封されやすくなります。記号の多用や誇大な表現は避け、開封後の本文と内容を一致させることが、長期的な開封率の維持につながります。",
      },
    },
    {
      "@type": "Question",
      name: "メルマガとLINEは、どちらを使えばいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "対立させる必要はなく、役割が違います。メルマガは1通あたりの情報量が多く、ストーリーや複数商品の紹介に向きます。LINEは到達が速く、短い即時告知やリマインドに向きます。本記事はメルマガの書き方に絞っています。新規からリピートまでをチャネル全体で設計する考え方は、リピート率を上げるCRM設計の記事もあわせてご覧ください。",
      },
    },
    {
      "@type": "Question",
      name: "ステップ配信（自動のシナリオ配信）は最初から作るべきですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "最初から完璧なシナリオを作る必要はありません。まずは『購入直後のお礼＋使い方』と『一定期間後の再購入のご案内』の2通だけを自動化するところから始めるのが現実的です。毎回手で送る配信のうち、内容がほぼ固定のものから順に自動化していくと、運用の負担を増やさずに取りこぼしを減らせます。",
      },
    },
    {
      "@type": "Question",
      name: "メルマガを送ると解除が増えるのが怖いです。どうすればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "解除はゼロにはできませんが、配信の質を上げると抑えられます。具体的には、対象を絞って関係のある人にだけ送る、件名と本文の内容を一致させる、回数より中身を優先する、の3点が有効です。配信ルールや表示義務、配信解除の導線などはRMSや関連法令の最新案内に従い、無理に送りすぎないことが結果的に効果を守ります。",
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
              CRM・リピート
            </span>
            <time dateTime="2026-05-11" className="text-gray-400">
              2026.05.11
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            楽天メルマガの効果的な書き方｜
            <br className="hidden md:inline" />
            効かない理由と、開封される件名・売れる本文の作り方
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            楽天のメルマガは「送っているのに効果が出ない」になりがちです。結論として、効くメルマガは才能ではなく設計でつくれます。<strong className="text-navy-900">「誰に・いつ・何を送るか」を決め、開封される件名と、行動につながる本文・導線をそろえる</strong>と、メルマガはリピートを生む仕組みに変わります。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            本記事では、<strong className="text-navy-900">楽天メルマガが効かない理由、配信設計、開封される件名と本文の書き方、ステップ配信化、配信ルールの注意点、今日できる第一歩</strong>までを、件名テンプレや手順つきで整理します。なお本記事は<strong className="text-navy-900">「メルマガ」に特化</strong>しています。新規からリピートまでのCRM全体設計は<Link href="/blog/rakuten-repeat-ltv-crm" className="text-accent font-medium underline">リピート率を上げるCRM設計</Link>を、LINEを含むチャネル全体は別記事をご覧ください。
          </p>

          {/* What you'll learn box */}
          <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">この記事でわかること</p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>・楽天メルマガが効かなくなる4つの理由</li>
              <li>・誰に・いつ・何を送るかの配信設計</li>
              <li>・開封される件名の作り方（テンプレつき）</li>
              <li>・行動につながる本文・導線の組み立て方</li>
              <li>・手作業をステップ配信に変える手順と、規約・ルールの注意点</li>
            </ul>
          </div>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#why" className="hover:text-accent transition-colors">1. 楽天メルマガが効かない理由</a></li>
              <li><a href="#design" className="hover:text-accent transition-colors">2. 配信設計（誰に・いつ・何を）</a></li>
              <li><a href="#subject" className="hover:text-accent transition-colors">3. 開封される件名の作り方</a></li>
              <li><a href="#body" className="hover:text-accent transition-colors">4. 本文・導線の作り方</a></li>
              <li><a href="#step" className="hover:text-accent transition-colors">5. 手作業をステップ配信に変える</a></li>
              <li><a href="#rule" className="hover:text-accent transition-colors">6. 配信ルール・規約で気をつけること</a></li>
              <li><a href="#firststep" className="hover:text-accent transition-colors">7. 今日できる第一歩</a></li>
              <li><a href="#know-how" className="hover:text-accent transition-colors">8. 当社が現場で重視するメルマガの勘所</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">9. よくある質問（FAQ）</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">10. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="why" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. 楽天メルマガが効かない理由
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、楽天メルマガが効かないのは<strong className="text-navy-900">「全員に・思いついた時に・お知らせを送っているだけ」だから</strong>です。効かない理由は、だいたい次の4つに集約されます。
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "全員に同じ内容を送っている（買ったばかりの人にも、ずっと買っていない人にも同じ）",
                "件名が「お知らせ」で止まっている（自分に関係があると思えず、開かれない）",
                "本文が情報の羅列で、次に何をすればいいかが書かれていない（行動の出口がない）",
                "送るタイミングが配信側の都合（在庫消化や月末）で、買い手の都合に合っていない",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-700 leading-relaxed mb-6">
              第一原理に立ち返ると、メルマガで本当にやりたいのは「もう一度買ってもらう」ことです。そのためには、<strong className="text-navy-900">相手の状況に合った内容を、開封される件名で、行動できる形で届ける</strong>必要があります。逆に言えば、この4つを直すだけで効果は変わります。
            </p>
            <p className="text-gray-700 leading-relaxed">
              なお、メルマガはリピート施策の一部です。新規・既存をまたいだ全体の仕組みづくりは<Link href="/blog/rakuten-repeat-ltv-crm" className="text-accent font-medium underline">楽天のリピート率を上げるCRM設計</Link>で扱っています。本記事はその中の「メルマガをどう書くか」に絞ります。
            </p>
          </section>

          {/* Section 2 */}
          <section id="design" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. 配信設計（誰に・いつ・何を）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、メルマガは書き始める前に<strong className="text-navy-900">「誰に・いつ・何を」を決める</strong>と効果が大きく変わります。文章のうまさより、宛先と中身のかみ合わせが先です。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">誰に（対象）</th>
                    <th className="px-4 py-3 text-left font-medium">いつ（タイミング）</th>
                    <th className="px-4 py-3 text-left font-medium">何を（内容）</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["買ったばかりの人", "購入直後〜数日後", "お礼・使い方・困ったときの連絡先"],
                    ["前回から間が空いた人", "リピート目安の時期", "再購入のご案内・買い忘れ防止"],
                    ["セールを待っている人", "イベント開始の直前", "対象商品・期限・お得な理由"],
                    ["まだ買っていない登録者", "登録直後", "初回限定の入口商品・店の強み"],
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
              ポイントは<strong className="text-navy-900">「全員に同じ内容を送らない」</strong>ことです。最初から細かく分ける必要はありません。まずは「買った直後の人」と「間が空いた人」の2つに分けるだけでも、内容のかみ合わせが上がり、開封と反応が変わります。
            </p>
            <p className="text-gray-700 leading-relaxed">
              「いつ送るか」は、配信側の都合ではなく<strong className="text-navy-900">買い手の行動を起点に</strong>決めます。たとえば消耗品なら「使い切る少し前」、ギフトなら「次の贈り物シーズンの手前」です。タイミングが合うと、同じ文章でも反応はまったく変わります。
            </p>
          </section>

          {/* Section 3 */}
          <section id="subject" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. 開封される件名の作り方
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、件名は<strong className="text-navy-900">「スマホで切れない前半に、誰向け・何が・いつまでを入れる」</strong>と開封されます。本文がどれだけ良くても、開かれなければゼロです。件名は最優先で作り込みます。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">件名づくりの4原則</h3>
            {[
              {
                num: "1",
                title: "前半20字に要点を寄せる",
                body: "スマホの一覧では件名の後半は切れて見えません。最も伝えたい「対象・内容・期限」を前半に置きます。長い前置きや店名の連呼は後ろに回します。",
              },
              {
                num: "2",
                title: "「自分ごと」だと一目で分かる",
                body: "「ご愛用の方へ」「前回◯◯をお選びの方へ」など、読み手が自分のことだと感じる言葉を入れます。全員宛の『お知らせ』は最も開かれません。",
              },
              {
                num: "3",
                title: "期限・数量で「今」開く理由を作る",
                body: "「本日20時開始」「24時間限定」「数量限定」など、後回しにできない理由を添えます。ただし毎回限定にすると効かなくなるため、使いどころは絞ります。",
              },
              {
                num: "4",
                title: "誇大表現・記号の多用を避ける",
                body: "感嘆符の連打や過剰なお得訴求は、迷惑メール扱いや不信につながります。開封後の本文と件名の内容を必ず一致させ、裏切らないことが長期の開封率を守ります。",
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

            <div className="bg-gray-50 rounded-xl p-6 mb-4">
              <p className="text-sm font-bold text-navy-900 mb-3">そのまま使える件名テンプレ（◯◯を自店に置き換え）</p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>・【本日20時開始】◯◯ご愛用の方へ｜数量限定セットのご案内</li>
                <li>・【あと24時間】前回お選びの◯◯、そろそろ無くなる頃では？</li>
                <li>・〈初回の方へ〉まず試したい◯◯｜送料無料クーポン同封</li>
                <li>・【ご購入ありがとうございます】◯◯を長く使うコツと困ったときの連絡先</li>
                <li>・〈ギフトシーズン前に〉去年人気だった◯◯、今年は早割でご用意</li>
              </ul>
            </div>
            <p className="text-gray-700 leading-relaxed">
              件名は1つに決め打ちせず、<strong className="text-navy-900">2案を少量で送り分けて開封率を比べる</strong>と、自店に合う型が見えてきます。勝った型を次回の土台にしていくと、件名は回すほど強くなります。
            </p>
          </section>

          {/* Section 4 */}
          <section id="body" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. 本文・導線の作り方
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、本文は<strong className="text-navy-900">「結論→理由→今すぐ押せるボタン」の順</strong>で、1通1メッセージに絞ると売れます。あれもこれも詰め込むほど、何もクリックされなくなります。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">売れる本文の基本構成</h3>
            <ul className="space-y-3 mb-8">
              {[
                "冒頭1〜2行で結論（何の案内か・読み手に何の得があるか）を言い切る",
                "次に理由・根拠を短く（人気の理由・期限・数量など）",
                "中盤に主役の商品を1つ（多くて2つ）に絞って紹介する",
                "ボタン（リンク）は目立つ位置に複数回。文末だけにしない",
                "最後に困ったときの連絡先と、配信解除の導線をきちんと置く",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-6">
              <p className="text-sm font-bold text-navy-900 mb-2">導線づくりの鉄則</p>
              <p className="text-sm text-gray-700 leading-relaxed">
                クリック先は、トップページではなく<strong className="text-navy-900">「その商品の購入ページ」に直接</strong>つなぎます。あと1クリック増えるごとに、人は離脱します。メルマガの仕事は「読ませる」ことではなく「買うページまで連れていく」ことです。
              </p>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              スマホで読む人がほとんどです。<strong className="text-navy-900">1文は短く、段落は数行で区切り、ボタンは指で押しやすい大きさ</strong>にします。画像が読み込まれなくても意味が通るよう、要点は文字でも書いておきます。
            </p>
            <p className="text-gray-700 leading-relaxed">
              本文でレビューや使用感を引用すると説得力が上がります。レビューを増やして引用に使う方法は<Link href="/blog/rakuten-review-strategy" className="text-accent font-medium underline">楽天でレビューを増やす方法と低評価への対応</Link>を、セール時の連動設計は<Link href="/blog/rakuten-event-strategy" className="text-accent font-medium underline">楽天イベント攻略</Link>をあわせてご覧ください。
            </p>
          </section>

          {/* Section 5 */}
          <section id="step" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. 手作業をステップ配信に変える
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、毎回手で送っている配信のうち<strong className="text-navy-900">「内容がほぼ固定のもの」から順に自動化（ステップ配信）する</strong>と、手間を増やさずに取りこぼしを減らせます。アルゴリズムの順番どおり、まず削って簡素にしてから自動化します。
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              最初に自動化すべきは、次の2通です。これだけで「買った後の放置」を止められます。
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "購入直後のお礼＋使い方フォロー（不安をなくし、レビューと再訪のきっかけを作る）",
                "リピート目安の時期に届く再購入のご案内（買い忘れを防ぎ、F2＝2回目購入につなげる）",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <div className="bg-gray-50 rounded-xl p-6 mb-6">
              <p className="text-sm font-bold text-navy-900 mb-3">ステップ配信化の手順</p>
              <ol className="space-y-2 text-sm text-gray-700 list-decimal list-inside">
                <li>毎月手で送っている配信を全部書き出す</li>
                <li>そのうち「内容がほぼ毎回同じ」ものに印を付ける</li>
                <li>印を付けたものから、上の2通を最優先で固定文面にする</li>
                <li>送るきっかけ（購入○日後など）を1つ決めて自動化する</li>
                <li>開封・クリック・解除を見て、文面とタイミングを微調整する</li>
              </ol>
            </div>

            <p className="text-gray-700 leading-relaxed">
              ステップ配信は「最初に完璧なシナリオ」を目指すと止まります。<strong className="text-navy-900">2通だけ動かして、効きを見ながら足していく</strong>のが続けるコツです。自動化の道具に何を使うかは、配信ルールの範囲で無理のないものを選びます。
            </p>
          </section>

          {/* Section 6 */}
          <section id="rule" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. 配信ルール・規約で気をつけること
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、メルマガは<strong className="text-navy-900">配信ルールと関連法令を守ること自体が「効果を守る」</strong>ことにつながります。送りすぎや表記の不備は、解除と信頼低下を招き、結果的に効果を下げます。
            </p>

            <div className="bg-gray-50 rounded-xl p-6 mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※楽天RMSのメルマガの仕様・配信上限・利用可能な機能や、配信に関する表示義務・配信解除の扱いなどのルールは変わることがあります。最新の内容は、必ずRMSの管理画面・公式ヘルプおよび関連法令の案内でご確認ください。本記事では普遍的に注意すべき考え方を示します。
              </p>
            </div>

            <ul className="space-y-3 mb-6">
              {[
                "送る相手の同意・配信解除の導線を、毎回きちんと用意する",
                "送信者が誰かを明確にし、件名と本文の内容を偽らない",
                "回数を増やしすぎない（同意があっても、頻度が高すぎると逆効果）",
                "RMSの配信上限・利用ルールの範囲で運用する",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-700 leading-relaxed">
              ルールは「制約」ではなく「長く読んでもらうための前提」です。守って送り続けられるリストこそが、いちばんの資産になります。
            </p>
          </section>

          {/* Section 7 */}
          <section id="firststep" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. 今日できる第一歩
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、今日やるべきことは<strong className="text-navy-900">「対象を2つに分け、件名を直し、購入後のお礼メールを1通作る」</strong>だけです。大きな仕組みは要りません。小さく始めて、反応を見て増やします。
            </p>
            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-6">
              <ol className="space-y-3 text-sm text-gray-700 list-decimal list-inside">
                <li><strong className="text-navy-900">対象を2つに分ける：</strong>「買った直後の人」と「間が空いた人」。まずはこれだけ。</li>
                <li><strong className="text-navy-900">次の配信の件名を直す：</strong>本記事のテンプレを使い、前半に対象・内容・期限を入れる。</li>
                <li><strong className="text-navy-900">購入後のお礼メールを1通作る：</strong>お礼＋使い方＋連絡先。これを自動で送る設定にする。</li>
              </ol>
            </div>
            <p className="text-gray-700 leading-relaxed">
              この3つは、どれも今日中に着手できます。完璧を待たず、まず1通送って反応を見る——それが、効くメルマガへの最短ルートです。
            </p>
          </section>

          {/* Section 8 / Original + 実績 */}
          <section id="know-how" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              8. 当社が現場で重視するメルマガの勘所
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここからは一般論ではなく、当社が支援現場で実際に意識している、<strong className="text-navy-900">メルマガの「勘所」</strong>です。同じ配信でも、どこに気を配るかで反応は変わります。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">当社が大切にしている考え方</h3>
            {[
              {
                num: "1",
                title: "メルマガ単体で完結させない",
                body: "私たちはメルマガを「受け皿」の一部として設計します。同梱物やLINEなど、買った後に再び出会う接点とつなげて初めて、再購入の流れができます。メルマガだけを磨いても、受け皿がなければ抜けてしまうからです。",
              },
              {
                num: "2",
                title: "新規を獲るより、買った人を逃さない",
                body: "私たちはまず「いま買ってくれた人を、次にどうつなぐか」を整えます。広告で新規を増やす前に、後ろの受け皿を作るほうが、同じ売上でも費用が軽くなるからです。",
              },
              {
                num: "3",
                title: "配信は『送る理由』があるときだけ",
                body: "回数のノルマで送ると、内容が薄くなり開封されなくなります。私たちは『この人に、いま、これを送る理由があるか』を毎回問い、理由のない配信は削ります。",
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
                ある日本茶の店舗を支援した際、「新規は獲れているのにリピートに繋がらない（蛇口は開くが受け皿がない）」状態が課題でした。そこで、急須や器具を買った新規のお客様を茶葉の2回目購入へつなぐ設計に切り替え、同梱物（試飲＋次回クーポン＋LINEのご案内）と、購入後の数日後に届くステップメルマガ、そしてLINEを「再購入の受け皿」として組み合わせました。結果として、<strong className="text-navy-900">広告への依存度を下げながら、売上を前年比でプラスに伸ばす</strong>ことができました。メルマガを単体で頑張るのではなく、同梱物・ステップ配信・LINEを一連の受け皿として設計したことがポイントです。
              </p>
              <Link href="/cases" className="text-accent font-medium underline">公開している事例はこちら</Link>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※ここで紹介しているのは当社の「考え方・見方」であり、概要・定性的な範囲での記述です。具体的な設計や個別店舗の固有情報は含みません。実際の配信設計は店舗ごとに行います。
              </p>
            </div>
          </section>

          {/* Inline CTA */}
          <section className="mb-16">
            <div className="bg-navy-900 text-white rounded-xl p-8">
              <p className="text-lg font-bold mb-3">メルマガは送っているのに、リピートに繋がっていませんか？</p>
              <p className="text-sm text-gray-300 leading-relaxed mb-6">
                誰に・いつ・何を送るかの設計から、件名・本文・ステップ配信、そして同梱物やLINEと連携した「受け皿づくり」まで、店舗の状況に合わせて一緒に組み立てます。まずはお気軽にご相談ください。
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
                  q: "楽天のメルマガは、どのくらいの頻度で送ればいいですか？",
                  a: "頻度よりも「送る理由があるか」で決めることをおすすめします。回数を増やしても、内容が薄いと開封されなくなり、解除も増えます。まずはセール・イベントの告知と、購入直後のお礼・使い方フォローなど、読み手にとって意味のある配信から始め、開封率や解除率の反応を見ながら本数を調整するのが安全です。配信の上限やルールはRMSの最新の案内に従ってください。",
                },
                {
                  q: "楽天メルマガの件名は、どう書けば開封されますか？",
                  a: "件名は「自分に関係がある」と一目で分かることが最優先です。スマホで切れない前半に、誰向け・何が・いつまでを入れます。たとえば『【本日20時開始】◯◯ご愛用の方へ｜数量限定セット』のように、対象・内容・期限を前に置くと開封されやすくなります。記号の多用や誇大な表現は避け、開封後の本文と内容を一致させることが、長期的な開封率の維持につながります。",
                },
                {
                  q: "メルマガとLINEは、どちらを使えばいいですか？",
                  a: "対立させる必要はなく、役割が違います。メルマガは1通あたりの情報量が多く、ストーリーや複数商品の紹介に向きます。LINEは到達が速く、短い即時告知やリマインドに向きます。本記事はメルマガの書き方に絞っています。新規からリピートまでをチャネル全体で設計する考え方は、リピート率を上げるCRM設計の記事もあわせてご覧ください。",
                },
                {
                  q: "ステップ配信（自動のシナリオ配信）は最初から作るべきですか？",
                  a: "最初から完璧なシナリオを作る必要はありません。まずは『購入直後のお礼＋使い方』と『一定期間後の再購入のご案内』の2通だけを自動化するところから始めるのが現実的です。毎回手で送る配信のうち、内容がほぼ固定のものから順に自動化していくと、運用の負担を増やさずに取りこぼしを減らせます。",
                },
                {
                  q: "メルマガを送ると解除が増えるのが怖いです。どうすればいいですか？",
                  a: "解除はゼロにはできませんが、配信の質を上げると抑えられます。具体的には、対象を絞って関係のある人にだけ送る、件名と本文の内容を一致させる、回数より中身を優先する、の3点が有効です。配信ルールや表示義務、配信解除の導線などはRMSや関連法令の最新案内に従い、無理に送りすぎないことが結果的に効果を守ります。",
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
              楽天メルマガは、送るほど効くわけではありません。鉄則は<strong className="text-navy-900">「誰に・いつ・何を送るかを決め、開封される件名と、行動につながる本文・導線をそろえる」</strong>ことです。全員宛の『お知らせ』をやめ、対象を分け、件名の前半に要点を置き、本文は1通1メッセージで購入ページへ直結させる。そして、内容が固定の配信からステップ配信に変えていく。配信ルールを守ることが、効果を長く守ることにもなります。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { label: "効かない理由", value: "全員に・思いつきで・お知らせを送っている" },
                  { label: "配信設計", value: "誰に・いつ・何を を先に決める" },
                  { label: "件名", value: "前半に対象・内容・期限を入れる" },
                  { label: "本文", value: "結論→理由→購入ページへ直結" },
                  { label: "自動化", value: "固定の配信からステップ配信に変える" },
                  { label: "第一歩", value: "対象2分割・件名修正・お礼メール1通" },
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
                  slug: "rakuten-repeat-ltv-crm",
                  title: "楽天のリピート率を上げてLTVを改善するCRM設計｜新規依存から抜け出す仕組みの作り方",
                },
                {
                  slug: "rakuten-review-strategy",
                  title: "楽天でレビューを増やす方法と低評価への対応｜コピペで使える依頼文・返信テンプレ集",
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
