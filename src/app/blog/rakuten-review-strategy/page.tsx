import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "楽天でレビューを増やす方法と低評価への対応｜コピペで使える依頼文・返信テンプレ集",
  description:
    "楽天市場でレビューを増やす方法と低評価への対応を解説。レビューが転換と検索に効く理由、規約の範囲で増やす仕組み（同梱・フォローメール・依頼タイミング）、コピペで使える依頼文と低評価返信のテンプレ、やってはいけない依頼、チェックリストまで実務目線でまとめます。",
  keywords: [
    "楽天 レビュー 増やす 方法",
    "楽天 低評価 対応",
    "楽天 レビュー 依頼",
    "楽天 レビュー 返信",
    "楽天 レビュー テンプレート",
    "楽天 悪い口コミ 対応",
  ],
  openGraph: {
    title:
      "楽天でレビューを増やす方法と低評価への対応｜コピペで使える依頼文・返信テンプレ集",
    description:
      "楽天でレビューを増やす方法と低評価への対応を解説。規約の範囲で増やす仕組み、コピペで使える依頼文・返信テンプレ、やってはいけない依頼、チェックリストまでまとめます。",
    type: "article",
    publishedTime: "2026-04-26",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "楽天でレビューを増やす方法と低評価への対応｜コピペで使える依頼文・返信テンプレ集",
  datePublished: "2026-04-26",
  dateModified: "2026-04-26",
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
    "楽天市場でレビューを増やす方法と低評価への対応を解説。レビューが転換と検索に効く理由、規約の範囲で増やす仕組み、コピペで使える依頼文・返信テンプレ、やってはいけない依頼、チェックリストまで実務目線でまとめます。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/rakuten-review-strategy",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "楽天でレビューを増やすには、まず何から始めればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "個別にお願いを頑張る前に、まず「お願いする仕組み」を作ってください。同梱物にレビュー依頼を入れる、購入後に届くフォローメールで依頼する、依頼するタイミングを商品が手元に届いたあとに合わせる、の3つを整えると、毎回の手作業に頼らず安定して依頼が回ります。なお依頼の方法はガイドラインで定められている範囲で行い、対価や特典を条件にする誘導は避けてください。",
      },
    },
    {
      "@type": "Question",
      name: "レビュー依頼で割引やポイントを渡すのは問題ありますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "「レビューを書くこと」を条件に対価・特典を渡してレビューを誘導する行為は、規約で制限されている場合があります。条件付きの誘導は避け、丁寧なお礼や使い方の案内など、対価を条件にしない形での依頼にとどめるのが安全です。施策化の前に、必ず楽天の最新ガイドライン（RMSの案内）で可否と条件をご確認ください。",
      },
    },
    {
      "@type": "Question",
      name: "低評価レビューが付いてしまいました。まず何をすべきですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "削除や反論を考える前に、まず事実確認と一次対応を優先してください。何が起きたか（不良・遅延・期待とのズレなど）を確認し、お詫びとお客様への具体的な対応を提示します。そのうえで、ほかの閲覧者も読む前提で、感情的にならず誠実な返信を残すことが、転換率の毀損を最小化する近道です。",
      },
    },
    {
      "@type": "Question",
      name: "低評価レビューは削除できますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "レビューの削除可否や申請の条件は、規約・ガイドラインで定められた範囲に限られ、内容によっては対応が難しい場合があります。明らかな規約違反・誹謗中傷などに該当するかは個別判断になるため、削除を検討する前に楽天の最新の案内で対象と手順を確認してください。多くのケースでは、削除を待つより誠実な返信で挽回するほうが現実的です。",
      },
    },
    {
      "@type": "Question",
      name: "レビュー対応を自分でやるのと、プロに任せるのはどちらがいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "依頼文や返信文の型づくり、フォローメールの整備など、最初の一歩は自店でも始められます。一方で、依頼の仕組みを運用に組み込み、低評価の傾向を分析して再発防止まで回す設計は手間がかかり、後回しになりがちです。自店で土台を作りつつ、型づくりと運用設計でプロを使うと無理なく続けられます。当社の無料相談では、現状に合った進め方からご一緒します。",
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
              レビュー・口コミ対策
            </span>
            <time dateTime="2026-04-26" className="text-gray-400">
              2026.04.26
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            楽天でレビューを増やす方法と低評価への対応｜
            <br className="hidden md:inline" />
            コピペで使える依頼文・返信テンプレ集
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            楽天でレビューを増やしたいなら、頑張って個別にお願いするより<strong className="text-navy-900">「お願いが自動で回る仕組み」を先に作る</strong>のが結論です。そして低評価が付いたときは、削除や反論ではなく<strong className="text-navy-900">誠実な一次対応と返信</strong>が、転換率の毀損をいちばん小さく抑えます。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            本記事では、レビューが転換と検索に効く理由から、<strong className="text-navy-900">規約の範囲でレビューを増やす仕組み、コピペで使える依頼文・低評価返信のテンプレ、やってはいけない依頼</strong>までを、楽天運営支援の現場目線で整理します。なお楽天のレビューに関するルール（依頼での対価・特典の扱いなど）は変わることがあるため、施策化の前に必ず楽天の最新ガイドライン（RMSの案内）でご確認ください。
          </p>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#why" className="hover:text-accent transition-colors">1. なぜレビューが転換と検索に効くか</a></li>
              <li><a href="#system" className="hover:text-accent transition-colors">2. レビューを増やす仕組みの作り方（手順）</a></li>
              <li><a href="#templates" className="hover:text-accent transition-colors">3. 依頼文の作り方（コピペで使える型）</a></li>
              <li><a href="#low-rating" className="hover:text-accent transition-colors">4. 低評価への対応手順（返信テンプレ）</a></li>
              <li><a href="#dont" className="hover:text-accent transition-colors">5. やってはいけないレビュー依頼</a></li>
              <li><a href="#checklist" className="hover:text-accent transition-colors">6. 今日からできるチェックリスト</a></li>
              <li><a href="#knack" className="hover:text-accent transition-colors">7. 【当社視点】レビュー改善の勘所</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">8. よくある質問（FAQ）</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">9. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="why" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. なぜレビューが転換と検索に効くか
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論から言うと、レビューは<strong className="text-navy-900">「買うかどうかの判断材料」と「店舗の販売実績」の両方</strong>に効くため、転換率（CVR）と楽天内検索の両面に影響します。だから後回しにせず、仕組みで取り組む価値があります。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              初めての買い物客は、商品ページの説明だけでは確信が持てません。実際に買った人の声があると不安が下がり、買う後押しになります。レビューの数と質は、ページに来た人がどれだけ買うか（転換率）に直結します。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              さらに、レビューは販売実績の積み上がりとも連動します。レビューが付くということは売れているということでもあり、売れ筋として評価されると、楽天内検索での見え方にも良い影響が出ることがあると言われています。逆にレビューが減ったり低評価が増えたりすると、転換が落ち、流入にも響く悪循環に入ることがあります。
            </p>
            <p className="text-gray-700 leading-relaxed">
              第一原理に立ち返ると、お客様が本当に知りたいのは「これは自分にとって失敗しない買い物か」です。レビューはその不安に答える材料です。なお、流入はあるのに売上が伸びない状態については、<Link href="/blog/rakuten-traffic-no-sales" className="text-accent font-medium underline">アクセスはあるのに売れない原因の切り分け</Link>もあわせてご覧ください。
            </p>
          </section>

          {/* Section 2 */}
          <section id="system" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. レビューを増やす仕組みの作り方（手順）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、レビューは「お願いを頑張る」のではなく、<strong className="text-navy-900">お願いが毎回自動で届く仕組み</strong>にすると安定して増えます。次の手順で組み立ててください。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">手順</th>
                    <th className="px-4 py-3 text-left font-medium">やること</th>
                    <th className="px-4 py-3 text-left font-medium">ねらい</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["1", "同梱物にレビュー依頼を入れる", "商品が届いた瞬間に、自然な形で依頼を目に入れる"],
                    ["2", "購入後フォローメールで依頼する", "手作業に頼らず、全注文に同じ依頼を届ける"],
                    ["3", "依頼のタイミングを「到着後」に合わせる", "使ってみた感想が書ける時期に依頼する"],
                    ["4", "書きやすい依頼文にする", "何を書けばいいか迷わせず、投稿のハードルを下げる"],
                    ["5", "依頼方法を規約の範囲に保つ", "対価・特典での誘導を避け、安全に続ける"],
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

            {[
              {
                num: "1",
                title: "同梱物にレビュー依頼を入れる",
                body: "商品に同梱するお礼カードやチラシに、レビュー依頼の一文を入れます。「商品が届いた瞬間」は気持ちが前向きになりやすく、依頼が目に入りやすいタイミングです。デザインに凝るより、まず一文を必ず入れることが先決です。",
              },
              {
                num: "2",
                title: "購入後フォローメールで依頼する",
                body: "楽天には購入後にお客様へ案内を届ける仕組みがあります（利用できる機能・条件は変わることがあるため、RMSの最新案内でご確認ください）。これを使い、全注文に同じ依頼文を自動で届けると、手作業に頼らず依頼が回ります。",
              },
              {
                num: "3",
                title: "依頼のタイミングを「商品到着後」に合わせる",
                body: "買った直後ではなく、商品が手元に届き、使ってみた頃に依頼が届くようにします。感想が書ける状態で依頼するほうが、投稿してもらいやすく、内容も具体的になります。",
              },
              {
                num: "4",
                title: "書きやすい依頼文にする",
                body: "「ご感想をお聞かせください」だけだと手が止まります。後述の型のように、書く観点（使い心地・どんな場面で使ったかなど）を軽く示すと、お客様が迷わず書けます。",
              },
              {
                num: "5",
                title: "依頼方法を規約の範囲に保つ",
                body: "「レビューを書くこと」を条件に割引やポイントを渡す誘導は、規約で制限されている場合があります。対価を条件にしない、丁寧な依頼にとどめてください。仕組み化の前に、必ず楽天の最新ガイドラインで可否を確認します。",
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
                ポイントは<strong className="text-navy-900">「依頼を仕組みに埋め込む」</strong>こと。同梱とフォローメールに依頼文を一度しっかり作り込めば、あとは全注文に自動で届きます。レビューを増やすのは根性ではなく段取りです。
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section id="templates" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. 依頼文の作り方（コピペで使える型）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、依頼文は<strong className="text-navy-900">「お礼 → お願い → 書く観点の提示」</strong>の順で作ると、お客様が迷わず書けます。以下はそのままコピペして、自店の商品名や言い回しに合わせて調整できる型です。<strong className="text-navy-900">対価や特典を条件にする表現は入れていません</strong>。利用前に楽天の最新ガイドラインで依頼方法の可否をご確認ください。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">テンプレA：同梱カード用（短文）</h3>
            <div className="bg-gray-50 rounded-lg p-6 mb-8 border border-gray-200">
              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
{`このたびは当店をご利用いただき、誠にありがとうございます。
商品はいかがでしたでしょうか。

もしよろしければ、お使いになったご感想を
レビューでお聞かせいただけますと、たいへん励みになります。
（「使い心地」「どんな場面で使ったか」など、一言でもうれしいです）

今後もご満足いただける商品をお届けできるよう努めてまいります。`}
              </p>
            </div>

            <h3 className="text-lg font-bold text-navy-900 mb-4">テンプレB：フォローメール用（標準）</h3>
            <div className="bg-gray-50 rounded-lg p-6 mb-8 border border-gray-200">
              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
{`〇〇様

先日は当店で【商品名】をお買い上げいただき、ありがとうございました。
商品はもうお手元に届きましたでしょうか。

実際にお使いになって気づいたことがございましたら、
ぜひレビューでお聞かせください。
書く内容に迷われる場合は、下記のような観点が書きやすいかと思います。

・どんな目的・場面で使われたか
・使ってみて感じた良かった点／気になった点
・どんな方におすすめできそうか

いただいたご感想は、これからの商品づくりや
ほかのお客様の参考にさせていただきます。
今後ともどうぞよろしくお願いいたします。`}
              </p>
            </div>

            <h3 className="text-lg font-bold text-navy-900 mb-4">テンプレC：丁寧め・ギフト商材向け</h3>
            <div className="bg-gray-50 rounded-lg p-6 mb-6 border border-gray-200">
              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
{`〇〇様

このたびは大切な贈り物に当店の【商品名】をお選びいただき、
心より御礼申し上げます。

お贈りになった先での反応や、ご自身でお使いになったご感想など、
レビューでお聞かせいただけましたら幸いです。
これからご検討される方にとって、実際に贈られた方の声は
何よりの参考になります。

末筆ながら、〇〇様のますますのご健勝をお祈り申し上げます。`}
              </p>
            </div>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">配慮点：</strong>依頼は「お願い」であって強制ではありません。何度も催促しない、対価を条件にしない、星の数を指定しない、の3点を守ると、規約の範囲で安心して使えます。文面は自店の言葉づかいに合わせて整えてください。
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section id="low-rating" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. 低評価への対応手順（返信テンプレ）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、低評価対応は<strong className="text-navy-900">「一次対応 → 誠実な返信 → 再発防止」</strong>の順で進めます。返信は書いた本人だけでなく、これから買う閲覧者も読みます。<strong className="text-navy-900">挽回のチャンス</strong>と捉え、感情的にならず対応するのが鉄則です。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">手順</th>
                    <th className="px-4 py-3 text-left font-medium">やること</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["1. 事実確認", "不良・遅延・期待とのズレなど、何が起きたかを社内で確認する"],
                    ["2. 一次対応", "必要なら交換・返金などの具体的な対応を、まずお客様に提示する"],
                    ["3. 返信", "お詫び＋事実＋対応を、閲覧者も読む前提で誠実に残す"],
                    ["4. 再発防止", "同じ原因のレビューが続かないよう、運用・表記・梱包を見直す"],
                  ].map((row) => (
                    <tr key={row[0]} className="border-t border-gray-200">
                      <td className="px-4 py-3 text-navy-900 font-medium">{row[0]}</td>
                      <td className="px-4 py-3 text-gray-700">{row[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="text-lg font-bold text-navy-900 mb-4">返信テンプレ①：商品の不具合・品質への低評価</h3>
            <div className="bg-gray-50 rounded-lg p-6 mb-8 border border-gray-200">
              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
{`このたびはご不便をおかけし、誠に申し訳ございません。
お届けした商品にご期待に沿えない点があったとのこと、
真摯に受け止めております。

お手数をおかけしますが、当店までご連絡いただけましたら、
状況を確認のうえ、交換・返金などの対応をご案内いたします。
今回いただいたご指摘は、品質管理の見直しに役立ててまいります。
貴重なお声をありがとうございました。`}
              </p>
            </div>

            <h3 className="text-lg font-bold text-navy-900 mb-4">返信テンプレ②：配送遅延・梱包への低評価</h3>
            <div className="bg-gray-50 rounded-lg p-6 mb-8 border border-gray-200">
              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
{`このたびはお届けの件でご不快な思いをおかけし、
申し訳ございませんでした。

配送・梱包につきましては、いただいたご指摘をもとに
社内で原因を確認し、改善に取り組んでまいります。
お急ぎのところご迷惑をおかけしましたこと、重ねてお詫び申し上げます。
今後はより安心してお受け取りいただけるよう努めてまいります。`}
              </p>
            </div>

            <h3 className="text-lg font-bold text-navy-900 mb-4">返信テンプレ③：期待とのズレ・誤解による低評価</h3>
            <div className="bg-gray-50 rounded-lg p-6 mb-6 border border-gray-200">
              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
{`このたびはご感想をお寄せいただき、ありがとうございます。
ご期待に沿いきれなかった点があり、申し訳ございませんでした。

商品の仕様や使い方につきまして、ご不明な点がございましたら、
当店までお気軽にお問い合わせください。
いただいたお声をもとに、商品ページの説明も
よりわかりやすくなるよう見直してまいります。`}
              </p>
            </div>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">返信の型：</strong>「お詫び」→「事実の受け止め」→「具体的な対応・改善」の3点で構成すると、閲覧者にも誠実さが伝わります。反論・言い訳・お客様への非難は逆効果です。個人情報を返信に書かないことにも注意してください。
              </p>
            </div>

            <p className="text-gray-700 leading-relaxed">
              なお、明らかな規約違反・誹謗中傷などに該当する場合、レビューの削除を申請できることがありますが、対象や手順はガイドラインで定められた範囲に限られます。削除可否は楽天の最新の案内でご確認ください。多くのケースでは、削除を待つより誠実な返信で挽回するほうが現実的です。低評価が続く背景には、商品ページ側の説明不足が隠れていることもあります。<Link href="/blog/rakuten-product-page-guide" className="text-accent font-medium underline">商品ページの作り方</Link>もあわせてご確認ください。
            </p>
          </section>

          {/* Section 5 */}
          <section id="dont" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. やってはいけないレビュー依頼
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、レビューを増やしたいあまり<strong className="text-navy-900">規約に触れる依頼をすると、短期の数字より大きな信用とアカウントを失う</strong>恐れがあります。次のような依頼は避けてください。
            </p>

            <ul className="space-y-3 mb-8">
              {[
                "「レビューを書いたら割引・ポイント・おまけ」など、対価・特典を条件にして誘導する",
                "「★5でお願いします」のように、評価の点数を指定・誘導する",
                "低評価を書いた人にだけ何かを提示し、評価の変更・削除を求める",
                "自店スタッフや関係者が、購入者を装ってレビューを書く",
                "同じお客様に何度も繰り返し催促する",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">×</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <p className="text-gray-700 leading-relaxed mb-6">
              これらは「レビューの公平性をゆがめる行為」として、規約で制限されている場合があります。対価を条件にした誘導は特に注意が必要です。<strong className="text-navy-900">依頼はあくまで「お願い」にとどめ、見返りで操作しない</strong>のが原則です。
            </p>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※レビューに関するルール（依頼方法・対価の扱い・削除条件など）は変わることがあり、本記事は一般的な考え方をまとめたものです。具体的に何が可能・不可かは、施策化の前に必ず楽天の最新ガイドライン（RMSの案内）でご確認ください。判断に迷う場合は、無理に進めず確認を優先してください。
              </p>
            </div>
          </section>

          {/* Section 6 */}
          <section id="checklist" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. 今日からできるチェックリスト
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、まずは次のリストを上から埋めていけば、規約の範囲でレビューが増える仕組みと、低評価に動じない体制が整います。
            </p>

            <ul className="space-y-3 mb-8">
              {[
                "同梱物にレビュー依頼の一文が入っているか",
                "購入後フォローメールで依頼ができているか（利用可否はRMSで確認）",
                "依頼のタイミングが「商品到着後」に合っているか",
                "依頼文に「書く観点」が示され、書きやすくなっているか",
                "対価・特典を条件にした誘導になっていないか",
                "低評価が付いたときの一次対応・返信の型が用意されているか",
                "低評価の原因（不良・遅延・説明不足）を記録・分類できているか",
                "同じ原因の再発を防ぐ見直しが回っているか",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <p className="text-gray-700 leading-relaxed">
              一度に全部やろうとせず、上から一つずつで構いません。依頼の仕組みと返信の型さえ用意できれば、あとは運用に乗せるだけです。
            </p>
          </section>

          {/* Section 7 / Unique */}
          <section id="knack" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. 【当社視点】レビュー改善の勘所
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここからは一般論ではなく、当社が支援現場で実際に大切にしている、レビュー改善の<strong className="text-navy-900">勘所（考え方）</strong>です。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              私たちがレビュー案件で最初に見るのは、依頼文の巧拙ではありません。<strong className="text-navy-900">「依頼が全注文に届く仕組みになっているか」</strong>です。レビューが増えない店舗の多くは、文面が悪いのではなく、そもそも依頼が一部のお客様にしか届いていません。仕組みの穴を埋めるだけで、依頼数は安定します。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">私たちが大切にしている3つの勘所</h3>
            {[
              {
                num: "1",
                title: "低評価は「宝の地図」として読む",
                body: "低評価は痛いものですが、商品・梱包・説明のどこに穴があるかを最も正直に教えてくれます。返信して終わりにせず、原因を分類し、ページや運用の改善材料として扱います。",
              },
              {
                num: "2",
                title: "返信は「書いた人」より「読む人」に向ける",
                body: "低評価への返信は、これから買う閲覧者が読みます。誠実な対応が一つあるだけで、低評価の印象は和らぎます。反論ではなく、見ている人の不安を下げる返信を意識します。",
              },
              {
                num: "3",
                title: "規約は守るほど長く効く",
                body: "対価で誘導すれば一時的に数は増えるかもしれませんが、信用とアカウントのリスクを抱えます。私たちは規約の範囲で続けられる仕組みだけを設計します。最終確認は必ず楽天の最新ガイドラインに当てます。",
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
              この「仕組みで集め、低評価から学び、規約の範囲で続ける」考え方は、地味ですが効きます。だからこそ私たちは、依頼文や返信文の下書きを<Link href="/blog/rakuten-ai-insourcing" className="text-accent font-medium underline">AIに下書きさせて人が最終確認するハイブリッド</Link>で効率化しつつ、規約に触れる表現が混じらないよう最終判断は必ず人が握る、と決めています。レビューはリピートとも地続きで、<Link href="/blog/rakuten-repeat-ltv-crm" className="text-accent font-medium underline">リピート率・LTVを上げるCRM設計</Link>とあわせて回すと効果が高まります。依頼の仕組みづくりや低評価対応の型化からご一緒できますので、お気軽に<Link href="/contact" className="text-accent font-medium underline">ご相談</Link>ください。
            </p>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※ここで紹介しているのは私たちの「考え方・型」であり、具体的な設定値や個別店舗の固有情報は含みません。実際の支援は店舗ごとの状況を見て行います。レビューの仕組みづくりと低評価対応の型化で、口コミの印象が改善した支援例もあります。具体的な事例は<Link href="/cases" className="text-accent font-medium underline">導入事例</Link>をご覧ください。
              </p>
            </div>
          </section>

          {/* 支援実績コールアウト */}
          <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg my-8"><p className="font-bold text-navy-900 mb-2">支援実績から（実際の現場より）</p><p className="text-sm text-gray-700 leading-relaxed mb-3">私たちはレビューを「集める」だけでなく「読み解く」ことも実際に行っています。美容ドリンクでは楽天レビューを数百件単位でテーマ分類し、高評価レビューの多くが「リピート」に言及していること、購入の決め手が配合量の数値よりも「味＝続けやすさ」であることを一次データから掴みました。寝具カテゴリーでも競合レビューを千件超の規模で分析し、購入満足の最大要因が「暖かさ」だと分かりました。こうしたレビュー分析を商品ページや依頼文の改善に還元しています。<Link href="/cases" className="text-accent font-medium underline">公開している事例はこちら</Link></p></div>

          {/* Section 8 / FAQ */}
          <section id="faq" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              8. よくある質問（FAQ）
            </h2>

            <div className="space-y-4">
              {[
                {
                  q: "楽天でレビューを増やすには、まず何から始めればいいですか？",
                  a: "個別にお願いを頑張る前に、まず「お願いする仕組み」を作ってください。同梱物にレビュー依頼を入れる、購入後に届くフォローメールで依頼する、依頼するタイミングを商品が手元に届いたあとに合わせる、の3つを整えると、毎回の手作業に頼らず安定して依頼が回ります。なお依頼の方法はガイドラインで定められている範囲で行い、対価や特典を条件にする誘導は避けてください。",
                },
                {
                  q: "レビュー依頼で割引やポイントを渡すのは問題ありますか？",
                  a: "「レビューを書くこと」を条件に対価・特典を渡してレビューを誘導する行為は、規約で制限されている場合があります。条件付きの誘導は避け、丁寧なお礼や使い方の案内など、対価を条件にしない形での依頼にとどめるのが安全です。施策化の前に、必ず楽天の最新ガイドライン（RMSの案内）で可否と条件をご確認ください。",
                },
                {
                  q: "低評価レビューが付いてしまいました。まず何をすべきですか？",
                  a: "削除や反論を考える前に、まず事実確認と一次対応を優先してください。何が起きたか（不良・遅延・期待とのズレなど）を確認し、お詫びとお客様への具体的な対応を提示します。そのうえで、ほかの閲覧者も読む前提で、感情的にならず誠実な返信を残すことが、転換率の毀損を最小化する近道です。",
                },
                {
                  q: "低評価レビューは削除できますか？",
                  a: "レビューの削除可否や申請の条件は、規約・ガイドラインで定められた範囲に限られ、内容によっては対応が難しい場合があります。明らかな規約違反・誹謗中傷などに該当するかは個別判断になるため、削除を検討する前に楽天の最新の案内で対象と手順を確認してください。多くのケースでは、削除を待つより誠実な返信で挽回するほうが現実的です。",
                },
                {
                  q: "レビュー対応を自分でやるのと、プロに任せるのはどちらがいいですか？",
                  a: "依頼文や返信文の型づくり、フォローメールの整備など、最初の一歩は自店でも始められます。一方で、依頼の仕組みを運用に組み込み、低評価の傾向を分析して再発防止まで回す設計は手間がかかり、後回しになりがちです。自店で土台を作りつつ、型づくりと運用設計でプロを使うと無理なく続けられます。当社の無料相談では、現状に合った進め方からご一緒します。",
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
              楽天のレビュー対策の鉄則は、<strong className="text-navy-900">「増やすのは仕組みで、低評価は誠実な返信で」</strong>です。同梱・フォローメール・到着後の依頼タイミングを整えれば、根性に頼らずレビューは安定して増えます。低評価が付いても、一次対応と誠実な返信で挽回でき、原因を分類すれば再発防止の材料になります。対価で誘導する依頼は規約に触れる恐れがあるため避け、施策化の前に必ず楽天の最新ガイドラインで確認してください。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "効く理由",
                    value: "レビューは転換率と楽天内検索の両方に影響する",
                  },
                  {
                    label: "増やし方",
                    value: "同梱・フォローメール・到着後の依頼を仕組みにする",
                  },
                  {
                    label: "依頼文",
                    value: "お礼→お願い→書く観点の順。対価は条件にしない",
                  },
                  {
                    label: "低評価対応",
                    value: "一次対応→誠実な返信→再発防止の順で進める",
                  },
                  {
                    label: "返信の型",
                    value: "お詫び→事実の受け止め→具体的な対応・改善",
                  },
                  {
                    label: "守ること",
                    value: "対価誘導・点数指定はしない。最新ガイドラインで確認",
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
                  slug: "rakuten-traffic-no-sales",
                  title: "楽天でアクセスはあるのに売れない原因と改善の切り分け方",
                },
                {
                  slug: "rakuten-repeat-ltv-crm",
                  title: "楽天のリピート率を上げてLTVを改善するCRM設計｜新規依存から抜け出す仕組みの作り方",
                },
                {
                  slug: "rakuten-product-page-guide",
                  title: "楽天の商品ページの作り方｜転換率を上げる構成と改善の進め方",
                },
                {
                  slug: "rakuten-ai-insourcing",
                  title: "楽天運営でAIを使った内製化の進め方｜人が最終判断するハイブリッド運用",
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
