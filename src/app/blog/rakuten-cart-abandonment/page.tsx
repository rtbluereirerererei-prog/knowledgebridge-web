import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "楽天のかご落ち対策｜購入直前の離脱を減らす、かご〜決済の見直し手順",
  description:
    "楽天で商品をかごに入れたのに購入直前で離脱される「かご落ち」を減らす対策を解説。送料・配送日・支払い方法・会員登録の手間・最後の不安という主な離脱要因ごとに、確認ポイントと対策を対で整理し、かご〜決済の見直し手順とチェックリストまでまとめます。",
  keywords: [
    "楽天 かご落ち 対策",
    "楽天 購入直前 離脱",
    "楽天 買い物かご 離脱",
    "楽天 カート 離脱 改善",
    "楽天 決済 離脱",
    "楽天 かご落ち 減らす",
  ],
  openGraph: {
    title: "楽天のかご落ち対策｜購入直前の離脱を減らす、かご〜決済の見直し手順",
    description:
      "楽天で購入直前に離脱される「かご落ち」を減らす対策。送料・配送日・支払い方法・会員登録の手間・最後の不安という離脱要因ごとに、確認ポイントと対策を対で整理し、見直し手順とチェックリストまでまとめます。",
    type: "article",
    publishedTime: "2026-05-06",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://knowledge-bridge.co.jp/blog/rakuten-cart-abandonment",
  headline:
    "楽天のかご落ち対策｜購入直前の離脱を減らす、かご〜決済の見直し手順",
  datePublished: "2026-05-06",
  dateModified: "2026-05-06",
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
    "楽天で商品をかごに入れたのに購入直前で離脱される「かご落ち」を減らす対策を解説。送料・配送日・支払い方法・会員登録の手間・最後の不安という主な離脱要因ごとに、確認ポイントと対策を対で整理し、かご〜決済の見直し手順とチェックリストまでまとめます。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/rakuten-cart-abandonment",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "楽天のかご落ちとは何ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "かご落ちとは、買い物かご（カート）に商品を入れたのに、購入を完了せずに離脱してしまうことです。商品ページを見て興味を持った買い物客が、かごに入れたあと、送料や配送日、支払い方法、会員登録の手間、最後の不安などをきっかけに、注文確定の手前で離れてしまう状態を指します。商品ページの良し悪しよりも、かごから決済までの「最後のひと押し」の設計が影響しやすい領域です。",
      },
    },
    {
      "@type": "Question",
      name: "なぜ商品をかごに入れたのに、購入直前で離脱するのですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "かごに入れる時点では「買うかもしれない」段階で、まだ完全には決め切っていないからです。かごに入れたあとに、想定より送料が高い、いつ届くか分からない、使いたい支払い方法がない、入力の手間が多い、本当に大丈夫かという最後の不安が残る、といった引っかかりが一つでも出ると、買い物客はそこで手を止めて離脱します。購入直前の離脱は「買う気がなかった」のではなく、最後の不安や手間を解消し切れなかったために起きることが多いです。",
      },
    },
    {
      "@type": "Question",
      name: "送料や支払い方法の設定は、どこで確認すればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "楽天の送料・配送・支払い方法に関する設定や仕様はRMSの管理画面で確認・変更します。ただし設定項目の名称や、利用できる支払い方法・配送に関する仕様は変わることがあるため、最新の内容は必ずRMSの管理画面とヘルプでご確認ください。本記事では「何を確認し、どう見直すか」という考え方を示しています。具体的な設定可否は店舗の契約内容によっても変わるため、自店舗の現状をRMSで確認したうえで判断してください。",
      },
    },
    {
      "@type": "Question",
      name: "かご落ち対策は、何から手をつければいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "まずは送料と配送日の見せ方から確認することをおすすめします。購入直前で気になりやすいのは「結局いくら払うのか」「いつ届くのか」で、ここが不明確だと手が止まりやすいためです。送料・配送日が分かりやすく伝わっているかを確認したうえで、支払い方法の選択肢、入力や会員登録の手間、最後の不安を解く情報の順に見直すと、効率よく引っかかりを減らせます。記事内のチェックリストを上から確認するのが手早い進め方です。",
      },
    },
    {
      "@type": "Question",
      name: "アクセスはあるのに売れない問題と、かご落ちは違うのですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "重なる部分はありますが、本記事はより手前ではなく「買い物かご〜決済までの直前離脱」に絞っています。アクセスはあるのに売れない（転換率が上がらない）問題は、商品ページや価格の見せ方、レビューなど購入を決める前の段階も含む広い話です。一方でかご落ちは、すでにかごに入れて「買う一歩手前」まで進んだ人の離脱に限定しています。転換率全般の見直しはアクセスはあるのに売れない原因の記事を、かご以降の最後のひと押しは本記事を、と役割を分けて読むと整理しやすくなります。",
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
              商品ページ・CVR
            </span>
            <time dateTime="2026-05-06" className="text-gray-400">
              2026.05.06
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            楽天のかご落ち対策｜
            <br className="hidden md:inline" />
            購入直前の離脱を減らす、かご〜決済の見直し手順
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            商品をかごに入れてもらえているのに、購入直前で離脱されてしまう。この「かご落ち」は、結論として<strong className="text-navy-900">買い物かご〜決済までの「最後のひと押し」を見直す</strong>ことで減らせます。商品ページを大きく作り直す前に、まず確認したい領域です。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            本記事では、<strong className="text-navy-900">なぜ購入直前で離脱が起きるのか、主な離脱要因ごとの「確認ポイント×対策」、かご〜決済の見直し手順、今日できるチェックリスト</strong>を、楽天運営支援の現場目線で整理します。なお、楽天の送料・配送・支払い方法などの仕様は変わることがあるため、設定の可否は必ずRMSでご確認ください。
          </p>

          {/* What you'll learn box */}
          <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">この記事でわかること</p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>・かご落ち（購入直前の離脱）とは何か</li>
              <li>・なぜかごに入れたのに購入直前で離れてしまうのか</li>
              <li>・主な離脱要因ごとの「確認ポイント×対策」</li>
              <li>・かご〜決済を見直す手順と、今日できるチェックリスト</li>
              <li>・離脱後のフォローの考え方（規約の範囲で）</li>
            </ul>
          </div>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#what" className="hover:text-accent transition-colors">1. かご落ちとは（購入直前の離脱）</a></li>
              <li><a href="#why" className="hover:text-accent transition-colors">2. なぜ購入直前で離脱するのか</a></li>
              <li><a href="#factors" className="hover:text-accent transition-colors">3. 主な離脱要因と「確認ポイント×対策」</a></li>
              <li><a href="#steps" className="hover:text-accent transition-colors">4. かご〜決済の見直し手順</a></li>
              <li><a href="#followup" className="hover:text-accent transition-colors">5. 離脱後のフォローの考え方（規約の範囲で）</a></li>
              <li><a href="#checklist" className="hover:text-accent transition-colors">6. 今日できるチェックリスト</a></li>
              <li><a href="#know-how" className="hover:text-accent transition-colors">7. 当社が現場で重視するかご落ちの勘所</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">8. よくある質問（FAQ）</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">9. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="what" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. かご落ちとは（購入直前の離脱）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、かご落ちとは<strong className="text-navy-900">買い物かご（カート）に商品を入れたのに、注文を確定せずに離脱すること</strong>です。商品ページで興味を持ち、かごに入れるところまでは進んだのに、最後の決済の手前で離れてしまう状態を指します。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここで大切なのは、かご落ちは<strong className="text-navy-900">「買う一歩手前」まで来た人の離脱</strong>だという点です。商品に興味がなかったわけでも、ページが響かなかったわけでもありません。かごに入れた＝購入の意思がかなりある人が、最後の引っかかりで手を止めている。だからこそ、小さな見直しで取り戻せる余地があります。
            </p>
            <p className="text-gray-700 leading-relaxed">
              なお本記事は<strong className="text-navy-900">「買い物かご〜決済までの直前離脱」に限定</strong>しています。そもそもアクセスはあるのに売れない（転換率が上がらない）という、もっと手前を含む広い話は<Link href="/blog/rakuten-traffic-no-sales" className="text-accent font-medium underline">楽天でアクセスはあるのに売れない原因</Link>をご覧ください。本記事は、その中でも「かごに入れた後」に絞って深掘りします。
            </p>
          </section>

          {/* Section 2 */}
          <section id="why" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. なぜ購入直前で離脱するのか
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、購入直前の離脱は<strong className="text-navy-900">「かごに入れた時点では、まだ買うと決め切っていない」</strong>ために起きます。かごは「買うかもしれない」という仮置きの段階で、注文確定までの間に出てくる引っかかりが、最後の判断を逆向きに傾けます。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              第一原理に立ち返ると、買い物客が注文を確定するのは<strong className="text-navy-900">「払う総額」「届く時期」「払い方」「手間」「不安」のすべてが許容範囲に収まったとき</strong>だけです。逆に言えば、このうちどれか一つでも引っかかると、人は「やっぱり後で」と手を止めます。そして「後で」のほとんどは戻ってきません。
            </p>
            <p className="text-gray-700 leading-relaxed">
              つまりかご落ちは、買う気の有無ではなく<strong className="text-navy-900">「最後の引っかかりを一つずつ消せているか」</strong>の問題です。次の章では、その引っかかり＝主な離脱要因を分解し、それぞれに「確認ポイント」と「対策」を対で整理します。
            </p>
          </section>

          {/* Section 3 */}
          <section id="factors" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. 主な離脱要因と「確認ポイント×対策」
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、購入直前の離脱要因は<strong className="text-navy-900">「送料／配送日／支払い方法の少なさ／会員登録・入力の手間／最後の不安」</strong>の5つに整理できます。要因ごとに「何を確認するか」と「どう対策するか」を対にして見ていきます。
            </p>

            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※楽天の送料・配送・支払い方法に関する設定項目や仕様は変わることがあります。各対策が自店舗で設定可能かどうかは、必ずRMSの管理画面とヘルプで最新の内容をご確認ください。本記事は「どこを見て、何を直すか」の考え方を示すものです。
              </p>
            </div>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">離脱要因</th>
                    <th className="px-4 py-3 text-left font-medium">確認ポイント</th>
                    <th className="px-4 py-3 text-left font-medium">対策</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["送料", "送料が分かりにくい／想定より高く見える", "送料の条件を早い段階で明示し、必要なら送料込み価格や条件の見せ方を見直す"],
                    ["配送日", "いつ届くか分からない／急ぎに応えられない", "目安となる配送・出荷の考え方を分かりやすく伝え、特急の希望に触れる導線を整える"],
                    ["支払い方法の少なさ", "使いたい支払い方法が選べない", "RMSで利用可能な支払い方法を確認し、対応範囲を広げられないか検討する"],
                    ["会員登録・入力の手間", "入力項目が多い／手間に感じる", "不要な手間がないか見直し、迷いやすい箇所を分かりやすくする"],
                    ["最後の不安", "返品・問い合わせ先など最後の安心材料が見えない", "返品や問い合わせの考え方を、決済に近い場所からも辿れるようにする"],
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

            <h3 className="text-lg font-bold text-navy-900 mb-4">送料・配送日：「結局いくらで、いつ届くか」を早く伝える</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              購入直前でいちばん気になるのが「結局いくら払うのか」と「いつ届くのか」です。送料や配送日が分かりにくいと、買い物客は不安なまま手を止めます。条件はできるだけ早い段階で、分かりやすく伝わるようにしておくのが基本です。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">支払い方法・会員登録の手間：選べない・面倒で離れさせない</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              使いたい支払い方法が選べない、入力の手間が多いと感じると、買い物客はそこで離れます。利用できる支払い方法の範囲はRMSで確認し、広げられないかを検討します。入力まわりも、不要な手間や迷いやすい箇所がないかを見直します。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">最後の不安：返品・問い合わせの安心材料を近くに置く</h3>
            <p className="text-gray-700 leading-relaxed">
              「もし合わなかったら」「困ったらどこに聞けば」という最後の不安が残ると、決め切れません。返品や問い合わせに関する考え方を、決済に近い場所からも辿れるようにしておくと、最後のひと押しになります。なお、商品ページ本体の作り込み（写真・説明・レビューの見せ方）は<Link href="/blog/rakuten-product-page-guide" className="text-accent font-medium underline">楽天の売れる商品ページの作り方</Link>で詳しく解説しています。
            </p>
          </section>

          {/* Section 4 */}
          <section id="steps" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. かご〜決済の見直し手順
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、かご〜決済の見直しは<strong className="text-navy-900">「自分で買ってみる → 引っかかりを書き出す → 影響の大きい順に直す」</strong>の3ステップで進めると、無駄なく効きます。いきなり全部を変えるのではなく、引っかかりを一つずつ消していきます。
            </p>

            {[
              {
                num: "1",
                title: "自分で買い物客として、かご〜決済をたどる",
                body: "まずは自分自身が買い物客になり、商品をかごに入れてから注文確定の直前まで実際にたどってみます。送料はいつ分かるか、配送日は伝わるか、支払い方法は足りるか、入力は面倒でないか、最後に不安は残らないか。頭で考えるより、通しで体験するほうが引っかかりに気づけます。",
              },
              {
                num: "2",
                title: "引っかかった箇所をすべて書き出す",
                body: "たどる中で「ん？」と手が止まった箇所を、小さなことでもすべて書き出します。前章の5つの要因（送料／配送日／支払い方法／手間／不安）に当てはめて並べると、どの要因に偏っているかが見えてきます。感覚ではなく、引っかかりの一覧という形にするのがポイントです。",
              },
              {
                num: "3",
                title: "影響の大きい順に、一つずつ直す",
                body: "書き出した引っかかりを、影響が大きそうな順に並べ替えて上から直します。多くの場合、送料と配送日の分かりにくさが上位に来ます。一度に全部を変えず、一つ直すごとに数字の動きを見ると、何が効いたかが分かり、次の判断がしやすくなります。設定の可否はRMSで確認しながら進めます。",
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
                ポイントは<strong className="text-navy-900">「一度に全部直さない」</strong>ことです。引っかかりを一つずつ消し、そのつど数字を見る。遠回りに見えて、何が効いたかが分かるぶん、いちばん速く改善できます。
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section id="followup" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. 離脱後のフォローの考え方（規約の範囲で）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、離脱後のフォローは<strong className="text-navy-900">「離脱を後追いするより、離脱を生まないかご設計を優先する」</strong>のが基本です。フォロー施策は、楽天やモールの規約・ガイドラインの範囲でできることに限られるため、まずは入口の引っかかりを減らすほうが確実です。
            </p>
            <div className="bg-gray-50 rounded-xl p-6 mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※かご落ちした人への個別の追客や通知が、どこまで・どのような形で行えるかは、楽天市場の規約やメール・販促に関するガイドラインによって定められています。施策を検討する際は、必ず最新の規約・ガイドラインをRMS等でご確認のうえ、その範囲で行ってください。本記事では特定の手法の可否を断定しません。
              </p>
            </div>
            <p className="text-gray-700 leading-relaxed">
              規約の範囲でできる広い意味でのフォローとして、レビュー依頼やメルマガなどを通じた関係づくり、再訪してもらえる関係性の構築といった、リピート・CRMの設計も有効です。一度の離脱を取り戻すより、また来てもらえる店にするほうが土台が安定します。考え方は<Link href="/blog/rakuten-repeat-ltv-crm" className="text-accent font-medium underline">楽天のリピート率・LTVを上げるCRM</Link>もあわせてご覧ください。
            </p>
          </section>

          {/* Section 6 */}
          <section id="checklist" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. 今日できるチェックリスト
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、まずは<strong className="text-navy-900">自店舗のかご〜決済を、買い物客の目で上から確認する</strong>のが最速の一歩です。次のチェックリストを、実際に自分で買い物しながら一つずつ確認してください。
            </p>

            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <ul className="space-y-3 text-sm text-gray-700">
                {[
                  "送料の条件が、かごに入れる前後で分かりやすく伝わっているか",
                  "「結局いくら払うか」の総額が、決済前に把握できるか",
                  "いつ届くか（配送日・出荷の目安）が伝わっているか",
                  "急ぎの買い物客が「間に合うか」を判断できる情報があるか",
                  "使いたい支払い方法が一通りそろっているか（RMSで対応範囲を確認）",
                  "入力や登録に、不要な手間・迷いやすい箇所がないか",
                  "返品・交換の考え方が、決済に近い場所からも辿れるか",
                  "問い合わせ先が分かりやすく、最後の不安を解けるか",
                  "スマホで一通り操作して、途中で手が止まる箇所がないか",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-accent font-bold shrink-0">☐</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-gray-700 leading-relaxed">
              すべてに自信を持って「はい」と言えなければ、そこが改善の余地です。一つずつ潰していけば、購入直前の離脱は着実に減らせます。チェックの過程で迷う箇所があれば、設定の可否はRMSで確認しながら進めてください。
            </p>
          </section>

          {/* Section 7 / Original */}
          <section id="know-how" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. 当社が現場で重視するかご落ちの勘所
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここからは一般論ではなく、当社が支援現場で実際に意識している、<strong className="text-navy-900">かご落ちを見るときの「勘所」（定性的な見方）</strong>です。同じかご〜決済を見ても、どこに目を留めるかで気づきの量は変わります。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">当社が大切にしているかご落ちの見方</h3>
            {[
              {
                num: "1",
                title: "「自分で買ってみる」を最初に必ずやる",
                body: "私たちは数字を見るより先に、必ず自分で買い物客として通しで購入を体験します。机上で要因を並べるより、実際に手を止めた箇所のほうが、本当の引っかかりだからです。違和感が出た瞬間をそのままメモする、という順番を崩しません。",
              },
              {
                num: "2",
                title: "送料と配送日の「分かりにくさ」を最優先で疑う",
                body: "離脱要因は5つありますが、私たちはまず送料と配送日から疑います。購入直前にいちばん気になるのが「総額」と「届く時期」で、ここが曖昧なまま他を直しても効きにくいからです。最後のひと押しは、まずこの2点が分かりやすいかで決まると考えています。",
              },
              {
                num: "3",
                title: "一度に直さず、一つずつ効果を確かめる",
                body: "私たちは引っかかりをまとめて直すことを避けます。一度に変えると、何が効いたのか分からなくなり、再現できないからです。一つ直してはかごまわりの動きを見て、効いた手を一つずつ確かめる。この積み重ねが、店舗に残るノウハウになります。",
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
              この「まず自分で買い、送料と配送日を疑い、一つずつ確かめる」という見方は、習慣にするまでは手間がかかります。だからこそ当社では、定型の確認は仕組みに任せ、<strong className="text-navy-900">人は「どこで手が止まるか、なぜ止まるか」を読むことに集中する</strong>体制を大切にしています。かご落ちの勘所は、店舗ごとの購入導線を一緒にたどる中でこそ磨かれます。
            </p>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※ここで紹介しているのは当社の「考え方・見方」であり、具体的な設定値や個別店舗の固有情報は含みません。実際の見直しは店舗ごとのかご〜決済を見て行います。購入導線の見直しからご一緒した事例は、<Link href="/cases" className="text-accent font-medium underline">導入事例</Link>をご覧ください。
              </p>
            </div>
          </section>

          <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg my-8"><p className="font-bold text-navy-900 mb-2">支援実績から（実際の現場より）</p>
            <p className="text-sm text-gray-700 leading-relaxed mb-3">
              値下げのできない高単価ブランドで、価格はそのままに「実質値引き」として総額の納得感を作り直したところ、転換率が約3倍まで改善した事例があります。相場より高い価格帯の商品でも、総額と購入直前の不安の見せ方を整えるだけで、セール時の転換率が数倍に動きました。いずれも、新しい施策を足したのではなく「払う総額と最後の不安が、買う前に分かるか」という引っかかりを一つずつ消したことが効いています。
            </p>
            <Link href="/cases" className="text-accent font-medium underline">公開している事例はこちら</Link></div>

          {/* Section 8 / FAQ */}
          <section id="faq" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              8. よくある質問（FAQ）
            </h2>

            <div className="space-y-4">
              {[
                {
                  q: "楽天のかご落ちとは何ですか？",
                  a: "かご落ちとは、買い物かご（カート）に商品を入れたのに、購入を完了せずに離脱してしまうことです。商品ページを見て興味を持った買い物客が、かごに入れたあと、送料や配送日、支払い方法、会員登録の手間、最後の不安などをきっかけに、注文確定の手前で離れてしまう状態を指します。商品ページの良し悪しよりも、かごから決済までの「最後のひと押し」の設計が影響しやすい領域です。",
                },
                {
                  q: "なぜ商品をかごに入れたのに、購入直前で離脱するのですか？",
                  a: "かごに入れる時点では「買うかもしれない」段階で、まだ完全には決め切っていないからです。かごに入れたあとに、想定より送料が高い、いつ届くか分からない、使いたい支払い方法がない、入力の手間が多い、本当に大丈夫かという最後の不安が残る、といった引っかかりが一つでも出ると、買い物客はそこで手を止めて離脱します。購入直前の離脱は「買う気がなかった」のではなく、最後の不安や手間を解消し切れなかったために起きることが多いです。",
                },
                {
                  q: "送料や支払い方法の設定は、どこで確認すればいいですか？",
                  a: "楽天の送料・配送・支払い方法に関する設定や仕様はRMSの管理画面で確認・変更します。ただし設定項目の名称や、利用できる支払い方法・配送に関する仕様は変わることがあるため、最新の内容は必ずRMSの管理画面とヘルプでご確認ください。本記事では「何を確認し、どう見直すか」という考え方を示しています。具体的な設定可否は店舗の契約内容によっても変わるため、自店舗の現状をRMSで確認したうえで判断してください。",
                },
                {
                  q: "かご落ち対策は、何から手をつければいいですか？",
                  a: "まずは送料と配送日の見せ方から確認することをおすすめします。購入直前で気になりやすいのは「結局いくら払うのか」「いつ届くのか」で、ここが不明確だと手が止まりやすいためです。送料・配送日が分かりやすく伝わっているかを確認したうえで、支払い方法の選択肢、入力や会員登録の手間、最後の不安を解く情報の順に見直すと、効率よく引っかかりを減らせます。記事内のチェックリストを上から確認するのが手早い進め方です。",
                },
                {
                  q: "アクセスはあるのに売れない問題と、かご落ちは違うのですか？",
                  a: "重なる部分はありますが、本記事はより手前ではなく「買い物かご〜決済までの直前離脱」に絞っています。アクセスはあるのに売れない（転換率が上がらない）問題は、商品ページや価格の見せ方、レビューなど購入を決める前の段階も含む広い話です。一方でかご落ちは、すでにかごに入れて「買う一歩手前」まで進んだ人の離脱に限定しています。転換率全般の見直しはアクセスはあるのに売れない原因の記事を、かご以降の最後のひと押しは本記事を、と役割を分けて読むと整理しやすくなります。",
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
              楽天のかご落ちは、買う気がなかったから起きるのではありません。鉄則は<strong className="text-navy-900">「かごに入れた人の最後の引っかかりを、一つずつ消す」</strong>ことです。離脱要因は送料・配送日・支払い方法・会員登録や入力の手間・最後の不安の5つ。まず自分で買い物客として通しでたどり、引っかかりを書き出し、影響の大きい順に一つずつ直す。離脱後のフォローを後追いするより、離脱を生まないかご設計を優先する。これだけで、購入直前の離脱は着実に減らせます。設定の可否はRMSで確認しながら進めてください。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "かご落ちとは",
                    value: "かごに入れたのに購入直前で離脱すること",
                  },
                  {
                    label: "離脱の本質",
                    value: "買う気の有無でなく、最後の引っかかりの問題",
                  },
                  {
                    label: "主な離脱要因",
                    value: "送料・配送日・支払い方法・手間・最後の不安",
                  },
                  {
                    label: "見直し手順",
                    value: "自分で買う→引っかかりを書き出す→順に直す",
                  },
                  {
                    label: "まず疑う",
                    value: "送料と配送日の分かりにくさを最優先で確認",
                  },
                  {
                    label: "離脱後より入口",
                    value: "後追いより、離脱を生まないかご設計を優先",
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

          {/* Inline CTA */}
          <section className="mb-16">
            <div className="bg-navy-900 text-white rounded-xl p-8">
              <p className="text-lg font-bold mb-3">かごには入るのに、購入直前で離脱されていませんか？</p>
              <p className="text-sm text-gray-300 leading-relaxed mb-6">
                かご〜決済の引っかかりを店舗の状況に合わせて洗い出し、どこから直すかを一緒に設計します。まずはお気軽にご相談ください。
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
                  slug: "rakuten-traffic-no-sales",
                  title: "楽天でアクセスはあるのに売れない原因｜転換率(CVR)が上がらない時に見直す4つの壁",
                },
                {
                  slug: "rakuten-product-page-guide",
                  title: "売れる楽天商品ページの作り方｜ファーストビュー・訴求順・スマホ最適化の手順",
                },
                {
                  slug: "rakuten-repeat-ltv-crm",
                  title: "楽天のリピート率を上げてLTVを改善するCRM設計｜新規依存から抜け出す仕組みの作り方",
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
