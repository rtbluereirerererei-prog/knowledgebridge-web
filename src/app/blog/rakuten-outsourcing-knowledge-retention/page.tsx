import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "楽天運営を外注しても「ノウハウが社内に残らない」問題と、その解き方｜外注卒業・自走できる関係の作り方",
  description:
    "楽天運営を外注しているのにノウハウが社内に残らない——その構造的な理由と本当のリスク、「払い続ける関係」と「ノウハウが残る関係」の見分け方チェックリスト、外注を卒業前提で使う設計（型・SOP・判断基準を社内に渡す）までまとめます。",
  keywords: [
    "楽天 運営代行 ノウハウ 残らない",
    "楽天 外注 依存 脱却",
    "楽天 運営代行 ノウハウ",
    "楽天 外注 卒業",
    "楽天 運営代行 自走",
    "楽天 代行 やめたい",
  ],
  openGraph: {
    title: "楽天運営を外注しても「ノウハウが社内に残らない」問題と、その解き方",
    description:
      "楽天運営を外注しているのにノウハウが社内に残らない構造的な理由と、本当のリスク、外注を卒業前提で使う設計（型・SOP・判断基準を社内に渡す）までまとめます。",
    type: "article",
    publishedTime: "2026-04-17",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "楽天運営を外注しても「ノウハウが社内に残らない」問題と、その解き方｜外注卒業・自走できる関係の作り方",
  datePublished: "2026-04-17",
  dateModified: "2026-04-17",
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
    "楽天運営を外注しているのにノウハウが社内に残らない——その構造的な理由と本当のリスク、「払い続ける関係」と「ノウハウが残る関係」の見分け方チェックリスト、外注を卒業前提で使う設計までまとめます。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/rakuten-outsourcing-knowledge-retention",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "楽天運営を外注すると、ノウハウは社内に残らないものですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "外注そのものが悪いわけではありません。残らないのは「判断の根拠や施策の履歴が社外にだけ蓄積される設計」になっているときです。逆に、なぜその施策をしたかという判断基準や手順を社内に渡してもらえる関係なら、外注していてもノウハウは社内に残ります。問題は丸投げか否かではなく、知識が誰の側に貯まる設計かです。",
      },
    },
    {
      "@type": "Question",
      name: "ノウハウが残らないと、具体的に何が困りますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "主に3つです。値上げや条件変更を打診されても自社で判断する物差しがなく逆らいにくいこと、担当者が抜けると運営が回らなくなること、そして自社の勘（何が効くかの感覚）が育たず、いつまでも外部に依存し続けることです。いずれも「自社で意思決定できない」状態に行き着きます。",
      },
    },
    {
      "@type": "Question",
      name: "今の外注先が「ノウハウが残る関係」かどうか、どう見分ければいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "施策の理由（なぜそうしたか）を聞いて説明があるか、手順書やレポートが自社の手元に残るか、自社の担当者が見て学べる場があるか、を確認してください。成果物だけが届き判断の根拠がブラックボックスのままなら、払い続ける関係に傾いている可能性があります。本記事のチェックリストもご活用ください。",
      },
    },
    {
      "@type": "Question",
      name: "外注をやめて内製化したいですが、いきなり全部は不安です。",
      acceptedAnswer: {
        "@type": "Answer",
        text: "一気に切り替える必要はありません。型・手順書（SOP）・判断基準を一つずつ社内に移し、自社でできる範囲を少しずつ広げていく進め方が現実的です。最近はAIを下書きや定型作業に使い、人が判断を担う形で内製の負担を下げる方法もあります。卒業を前提に段階移管するのが、失敗しにくいやり方です。",
      },
    },
    {
      "@type": "Question",
      name: "「外注が要らなくなる」のがゴールという支援は、ビジネスとして成り立つのですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "当社はそう考えて支援しています。店舗が本当に解きたいのは「外注を続けること」ではなく「自社で楽天運営を回せるようになること」だからです。型と判断基準を社内に残し、当社が要らなくなる状態を目指す——その過程で必要な伴走に価値があると考えています。詳しくは無料相談でお話しします。",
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
              外注・内製化の考え方
            </span>
            <time dateTime="2026-04-17" className="text-gray-400">
              2026.04.17
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            楽天運営を外注しても「ノウハウが社内に残らない」問題と、その解き方｜
            <br className="hidden md:inline" />
            外注を“卒業”できる関係の作り方
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            楽天の運営を外注して数年、売上はそれなりに回っている。けれど<strong className="text-navy-900">「自社には何も残っていない」</strong>——毎年ゼロから外注先に頼り、契約を切ったら何も分からなくなる。そんな不安を感じたことはないでしょうか。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            これは担当者の怠慢でも、外注先が悪いわけでもなく、多くの場合<strong className="text-navy-900">「ノウハウが社外にだけ貯まる構造」</strong>になっているために起きます。本記事では、なぜノウハウが社内に残らないのかという構造、それが招く本当のリスク、「払い続ける関係」と「ノウハウが残る関係」の見分け方、そして外注を卒業前提で使う設計までを、楽天運営支援の現場目線で整理します。
          </p>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#every-year-zero" className="hover:text-accent transition-colors">1. 「外注しているのに、なぜか毎年ゼロから」</a></li>
              <li><a href="#why-not-retained" className="hover:text-accent transition-colors">2. なぜノウハウが社内に残らないのか（構造）</a></li>
              <li><a href="#real-risk" className="hover:text-accent transition-colors">3. ノウハウが残らないことの本当のリスク</a></li>
              <li><a href="#checklist" className="hover:text-accent transition-colors">4. 「払い続ける関係」と「残る関係」の見分け方</a></li>
              <li><a href="#graduation-design" className="hover:text-accent transition-colors">5. 外注を“卒業”前提で使う設計</a></li>
              <li><a href="#our-belief" className="hover:text-accent transition-colors">6. 当社の考え方 ──「当社が要らなくなるのがゴール」</a></li>
              <li><a href="#signs" className="hover:text-accent transition-colors">7. 関係を見直すべきサイン</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">8. よくある質問（FAQ）</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">9. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="every-year-zero" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. 「外注しているのに、なぜか毎年ゼロから」
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論から言うと、「外注しているのに毎年ゼロから」という感覚は、<strong className="text-navy-900">店舗の運営知識が社内ではなく社外に貯まっている</strong>サインです。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              施策は回っている。レポートも届く。それでも、なぜその価格にしたのか、なぜそのページ構成なのか、来期は何を変えるべきなのか——こうした<strong className="text-navy-900">「判断の中身」</strong>を社内の誰も説明できない。これが「残っていない」状態です。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここで大事なのは、これを「丸投げした自分が悪い」と責める話にしないことです。外注は経営判断として正しい選択肢ですし、丸投げ＝悪と決めつけるのも乱暴です。問題は善悪ではなく、<strong className="text-navy-900">知識がどちら側に貯まる設計になっているか</strong>という構造の話だ、と捉えると見通しが良くなります。
            </p>
            <p className="text-gray-700 leading-relaxed">
              第一原理に立ち返ると、店舗が本当に手に入れたいのは「外注を続けること」そのものではなく、<strong className="text-navy-900">自社で楽天運営を判断し続けられる力</strong>のはずです。その視点で、まず「なぜ残らないのか」を分解します。
            </p>
          </section>

          {/* Section 2 */}
          <section id="why-not-retained" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. なぜノウハウが社内に残らないのか（構造）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、ノウハウが残らないのは担当者の能力の問題ではなく、<strong className="text-navy-900">「判断基準と施策履歴が社外にだけ蓄積される構造」</strong>になっているからです。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              運営ノウハウは「成果物」そのものではありません。<strong className="text-navy-900">なぜその判断をしたのか（判断基準）</strong>と、<strong className="text-navy-900">いつ何を試して何が効いたか（施策履歴）</strong>の積み重ねです。ここが社内に流れてこないと、ページや広告という結果だけが届き、考え方は手元に残りません。

            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">残らない構造</th>
                    <th className="px-4 py-3 text-left font-medium">社内に届くもの</th>
                    <th className="px-4 py-3 text-left font-medium">社外に貯まるもの</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["成果物だけが納品される", "完成したページ・広告・レポート", "なぜその構成・価格にしたかの判断基準"],
                    ["施策の履歴が外部管理", "今月の数字", "何を試して何が効いたかの蓄積"],
                    ["やり取りが口頭・属人的", "都度の連絡", "手順や勘どころ（手順書になっていない）"],
                    ["自社担当が関与しない", "結果報告", "現場で判断する経験そのもの"],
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
              注意したいのは、これは外注先が情報を隠しているとは限らない、ということです。多くの場合、<strong className="text-navy-900">「判断基準や履歴を社内に渡す」工程が、最初から設計に入っていないだけ</strong>です。日々の運営は忙しく、わざわざ言語化して引き渡す手間は、契約に明記されていなければ自然と省かれます。
            </p>
            <p className="text-gray-700 leading-relaxed">
              つまり、残るか残らないかは「丸投げか否か」ではなく、<strong className="text-navy-900">知識を社内に渡す工程が設計されているか</strong>で決まります。標準化や手順化の考え方は<Link href="/blog/ec-standardization-guide" className="text-accent font-medium underline">EC業務の標準化</Link>もあわせてご覧ください。
            </p>
          </section>

          {/* Section 3 */}
          <section id="real-risk" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. ノウハウが残らないことの本当のリスク
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、ノウハウが残らない最大のリスクは「コストが増える」ことではなく、<strong className="text-navy-900">自社で意思決定できなくなる</strong>ことです。具体的には3つに整理できます。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">1. 値上げ・条件変更に逆らいにくくなる</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              判断基準が手元にないと、料金や条件の変更を打診されても、それが妥当かを自社で評価する物差しがありません。代えがきかない状態は、交渉力を弱めます。「言い値で続けるしかない」と感じるなら、依存が進んでいるサインです。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">2. 担当が抜けると運営が回らなくなる</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              外注先の担当者が交代したり、契約が終わったりした瞬間に、運営の勘どころが失われて止まってしまう——これは社内に手順や判断が残っていないことの直接的な帰結です。事業の継続性が、外部の一人に握られている状態とも言えます。引き継ぎの考え方は<Link href="/blog/rakuten-sales-drop-causes" className="text-accent font-medium underline">売上が下がった原因の特定手順</Link>のように、社内で数字を追える土台があるかにも関わります。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">3. 自社の「勘」が育たない</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              何が効いて何が効かないかの感覚は、判断を自分で繰り返すことでしか育ちません。結果だけを受け取る関係が続くと、何年たっても<strong className="text-navy-900">自社に勘が蓄積されず</strong>、外部に依存し続けることになります。これは目に見えにくい一方で、長期的にいちばん効いてくるリスクです。
            </p>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                3つに共通するのは、<strong className="text-navy-900">「自社で決められない」</strong>という一点です。コスト効率の高い外注であっても、意思決定の力まで外部に預けてしまうと、いざというときに動けません。
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section id="checklist" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. 「払い続ける関係」と「ノウハウが残る関係」の見分け方
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、両者は<strong className="text-navy-900">「判断の根拠と手順が、自社の手元に流れてくるか」</strong>で見分けられます。次のチェックリストで、今の関係がどちらに傾いているかを確認してください。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">確認ポイント</th>
                    <th className="px-4 py-3 text-left font-medium">残る関係の傾向</th>
                    <th className="px-4 py-3 text-left font-medium">払い続ける関係の傾向</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["施策の理由", "なぜそうしたか説明がある", "成果物だけが届く"],
                    ["手順・レポート", "自社の手元に残る形で渡される", "外部だけが持っている"],
                    ["自社担当の関与", "見て学べる場がある", "関与する余地がない"],
                    ["判断基準", "言語化され共有される", "ブラックボックスのまま"],
                    ["将来の自走", "卒業の道筋が会話に出る", "前提として話に出ない"],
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
              右側（払い続ける関係）が多くても、それが直ちに「悪い外注先」という意味ではありません。スポット的に成果物だけ欲しい場面もあります。大切なのは、<strong className="text-navy-900">自社がどちらを望んでいるかを自覚した上で関係を選ぶ</strong>ことです。
            </p>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                見極めの一言：<strong className="text-navy-900">「契約を切ったら、自社に何が残りますか？」</strong>。この問いに具体的に答えられるなら、ノウハウは社内に流れています。答えに詰まるなら、設計を見直す余地があります。
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section id="graduation-design" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. 外注を“卒業”前提で使う設計
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、ノウハウを残すには<strong className="text-navy-900">「最初から卒業（自走）を前提にして、型・SOP・判断基準を社内に渡す設計」</strong>にすることです。具体的には3つのステップで進めます。
            </p>

            {[
              {
                num: "1",
                title: "型（フォーマット）を社内に渡す",
                body: "ページ構成・広告設定・価格判断などを、その都度の感覚ではなく再現できる「型」にして共有してもらいます。型があれば、次に似た判断をするとき自社でも当てはめられます。",
              },
              {
                num: "2",
                title: "SOP（手順書）を残す",
                body: "「何を・どの順番で・どう確認するか」を手順書に落とします。口頭の勘どころが文書になると、担当が代わっても運営が止まりにくくなり、社内の誰が見ても再現できる状態に近づきます。",
              },
              {
                num: "3",
                title: "判断基準を言語化して引き継ぐ",
                body: "「なぜその施策を選ぶか」の物差し（どの数字を見て、どう決めるか）を言葉にして渡してもらいます。基準が手元にあれば、外注なしでも同じ軸で意思決定できるようになります。",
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
              ここで近年効いてくるのが<strong className="text-navy-900">AIとの組み合わせ</strong>です。型やSOPが整っていれば、定型作業や下書きをAIに任せ、人は判断に集中できます。これにより「内製は人手が足りないから無理」という壁が下がり、卒業のハードルが現実的になります。外注からの内製移管の考え方は<Link href="/blog/rakuten-ai-insourcing" className="text-accent font-medium underline">AIを活用した楽天運営の内製化</Link>もあわせてご覧ください。
            </p>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※「卒業前提」は、すぐに外注をやめることを意味しません。型・SOP・判断基準を一つずつ社内に移しながら、自社でできる範囲を段階的に広げる進め方が現実的です。なお、特定の担当者しか分からない状態を解く観点では<Link href="/blog/ec-personalization-problem" className="text-accent font-medium underline">EC運営の属人化を解消する実践ステップ</Link>も参考になります。
              </p>
            </div>
          </section>

          {/* Section 6 */}
          <section id="our-belief" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. 当社の考え方 ──「当社が要らなくなるのがゴール」
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここからは一般論ではなく、当社（ナレッジブリッジ）が支援の柱として大切にしている<strong className="text-navy-900">考え方そのもの</strong>です。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              私たちは、支援のゴールを「契約を続けてもらうこと」ではなく、<strong className="text-navy-900">「当社が要らなくなること（＝お店が自走できるようになること）」</strong>に置いています。社名のナレッジブリッジ（知識の橋）の通り、知識を当社側に貯め込むのではなく、<strong className="text-navy-900">お店側に橋渡しして残す</strong>ことを役割だと考えているからです。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              この考えに至ったのは、現場での一次経験からです。成果物だけを納品し続ける関係では、お店の数字は一時的に動いても、契約が終わった瞬間に元へ戻ってしまう場面を見てきました。逆に、<strong className="text-navy-900">判断基準を一緒に言語化し、手順を渡したお店ほど、私たちの関与が減っても自分たちで伸ばし続けられる</strong>。この差を繰り返し見たことが、この方針の出発点になっています。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">私たちが大切にしている3つの原則</h3>
            {[
              {
                num: "1",
                title: "判断の根拠を必ず渡す",
                body: "成果物だけでなく「なぜそうしたか」をセットで共有します。根拠が残れば、次の判断を自社でできるようになります。",
              },
              {
                num: "2",
                title: "型と手順を社内に置いていく",
                body: "属人的な勘を、再現できる型・手順に変えて社内に残します。担当が代わっても回る状態を目指します。",
              },
              {
                num: "3",
                title: "卒業を前提に伴走する",
                body: "ずっと頼ってもらうことではなく、頼らなくてよくなることをゴールに置きます。要らなくなる過程に必要な伴走に価値があると考えています。",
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
                ※ここで紹介しているのは私たちの「考え方・姿勢」であり、個別店舗の固有情報は含みません。実際の進め方は店舗ごとの状況に合わせて設計します。卒業を前提に伴走した結果、社内で運営を回せるようになった例もあります。具体的な事例は<Link href="/cases" className="text-accent font-medium underline">導入事例</Link>をご覧ください。
              </p>
            </div>
          </section>

          {/* Section 7 */}
          <section id="signs" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. 関係を見直すべきサイン
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、次のサインが出ているなら、今の外注の「使い方」を一度見直す価値があります。外注をやめる・続けるの二択ではなく、<strong className="text-navy-900">ノウハウが残る設計に切り替えられないか</strong>を考えるタイミングです。
            </p>

            <ul className="space-y-3 mb-8">
              {[
                "「契約を切ったら何が残るか」を社内で具体的に答えられない（知識が社外にだけある）",
                "なぜその施策をしたのか、社内の誰も理由を説明できない（判断の根拠が届いていない）",
                "外注先の担当が抜けたら運営が止まると感じる（事業継続が外部に依存している）",
                "値上げや条件変更に、妥当性を判断できず受け入れるしかない（物差しがない）",
                "何年たっても、自社の運営の勘が育っている実感がない（経験が蓄積されていない）",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <p className="text-gray-700 leading-relaxed">
              これらは「自社に知識が流れてきていない」サインです。早く設計を見直すほど、社内に残せるものは増えます。今の関係を続けたままノウハウを残す方法も含めて、外注卒業の地図づくりからご一緒できますので、お気軽に<Link href="/contact" className="text-accent font-medium underline">ご相談</Link>ください。
            </p>
          </section>

          {/* Section 8 / FAQ */}
          <section id="faq" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              8. よくある質問（FAQ）
            </h2>

            <div className="space-y-4">
              {[
                {
                  q: "楽天運営を外注すると、ノウハウは社内に残らないものですか？",
                  a: "外注そのものが悪いわけではありません。残らないのは「判断の根拠や施策の履歴が社外にだけ蓄積される設計」になっているときです。逆に、なぜその施策をしたかという判断基準や手順を社内に渡してもらえる関係なら、外注していてもノウハウは社内に残ります。問題は丸投げか否かではなく、知識が誰の側に貯まる設計かです。",
                },
                {
                  q: "ノウハウが残らないと、具体的に何が困りますか？",
                  a: "主に3つです。値上げや条件変更を打診されても自社で判断する物差しがなく逆らいにくいこと、担当者が抜けると運営が回らなくなること、そして自社の勘（何が効くかの感覚）が育たず、いつまでも外部に依存し続けることです。いずれも「自社で意思決定できない」状態に行き着きます。",
                },
                {
                  q: "今の外注先が「ノウハウが残る関係」かどうか、どう見分ければいいですか？",
                  a: "施策の理由（なぜそうしたか）を聞いて説明があるか、手順書やレポートが自社の手元に残るか、自社の担当者が見て学べる場があるか、を確認してください。成果物だけが届き判断の根拠がブラックボックスのままなら、払い続ける関係に傾いている可能性があります。本記事のチェックリストもご活用ください。",
                },
                {
                  q: "外注をやめて内製化したいですが、いきなり全部は不安です。",
                  a: "一気に切り替える必要はありません。型・手順書（SOP）・判断基準を一つずつ社内に移し、自社でできる範囲を少しずつ広げていく進め方が現実的です。最近はAIを下書きや定型作業に使い、人が判断を担う形で内製の負担を下げる方法もあります。卒業を前提に段階移管するのが、失敗しにくいやり方です。",
                },
                {
                  q: "「外注が要らなくなる」のがゴールという支援は、ビジネスとして成り立つのですか？",
                  a: "当社はそう考えて支援しています。店舗が本当に解きたいのは「外注を続けること」ではなく「自社で楽天運営を回せるようになること」だからです。型と判断基準を社内に残し、当社が要らなくなる状態を目指す——その過程で必要な伴走に価値があると考えています。詳しくは無料相談でお話しします。",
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
              楽天運営を外注しても「ノウハウが残らない」のは、丸投げの善悪ではなく<strong className="text-navy-900">知識が社外にだけ貯まる構造</strong>の問題です。残らないままだと、値上げに逆らいにくい・担当が抜けると回らない・自社の勘が育たない、という形で<strong className="text-navy-900">「自社で決められない」</strong>状態に行き着きます。解き方はシンプルで、<strong className="text-navy-900">卒業（自走）を前提に、型・SOP・判断基準を社内に渡す設計</strong>に切り替えること。AIと組み合わせれば内製のハードルも下げられます。今の外注を続けるかどうかの前に、まず「契約を切ったら何が残るか」を問い直してみてください。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "根本の構造",
                    value: "判断基準と施策履歴が社外にだけ貯まると残らない",
                  },
                  {
                    label: "捉え方",
                    value: "丸投げの善悪ではなく、知識が誰の側に貯まる設計かの問題",
                  },
                  {
                    label: "本当のリスク",
                    value: "値上げに逆らえない・担当が抜けると回らない・勘が育たない",
                  },
                  {
                    label: "見分け方",
                    value: "判断の根拠と手順が自社の手元に流れてくるか",
                  },
                  {
                    label: "解き方",
                    value: "卒業前提で型・SOP・判断基準を社内に渡す設計に",
                  },
                  {
                    label: "問い直す一言",
                    value: "「契約を切ったら、自社に何が残るか」",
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
                  slug: "rakuten-ai-insourcing",
                  title: "楽天運営のAI内製化とは｜商品ページ・RPP広告・月次レポートを人とAIのハイブリッドで型にする方法",
                },
                {
                  slug: "rakuten-sales-drop-causes",
                  title: "楽天で売上が急に下がった原因の特定手順｜まず見る順番と切り分けチェックフロー",
                },
                {
                  slug: "ec-standardization-guide",
                  title: "EC運用ルールを標準化するには？属人化を防ぐ仕組みの作り方",
                },
                {
                  slug: "ec-personalization-problem",
                  title: "EC運営が担当者依存になる原因とは？属人化を解消する実践ステップ",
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
