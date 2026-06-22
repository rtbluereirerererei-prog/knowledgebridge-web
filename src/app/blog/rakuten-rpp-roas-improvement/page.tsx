import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "楽天RPP広告の費用対効果（ROAS）を上げる実践手順｜入札・キーワード・ページの直し方",
  description:
    "楽天RPP広告の費用対効果（ROAS）を上げる実践手順を解説。RPPの仕組み、ROASが合わない典型原因、入札と予算配分・除外と指定キーワード・ページ側CVRの改善という3つの手順、広告で頭打ちのときに見るべき構造の問題まで、楽天運営支援の現場目線でまとめます。",
  keywords: [
    "楽天 RPP 費用対効果",
    "RPP ROAS 上げ方",
    "楽天 RPP 広告 改善",
    "楽天 RPP 入札",
    "楽天 RPP キーワード",
    "楽天 広告 ROAS",
  ],
  openGraph: {
    title: "楽天RPP広告の費用対効果（ROAS）を上げる実践手順｜入札・キーワード・ページの直し方",
    description:
      "楽天RPP広告のROASを上げる実践手順を解説。RPPの仕組み、合わない典型原因、入札と予算配分・キーワード整理・ページ側CVRの3手順、広告で頭打ちのときの構造の見方までまとめます。",
    type: "article",
    publishedTime: "2026-04-20",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "楽天RPP広告の費用対効果（ROAS）を上げる実践手順｜入札・キーワード・ページの直し方",
  datePublished: "2026-04-20",
  dateModified: "2026-04-20",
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
    "楽天RPP広告の費用対効果（ROAS）を上げる実践手順を解説。RPPの仕組み、ROASが合わない典型原因、入札と予算配分・除外と指定キーワード・ページ側CVRの改善という3つの手順、広告で頭打ちのときに見るべき構造の問題までまとめます。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/rakuten-rpp-roas-improvement",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "RPPの費用対効果（ROAS）が合いません。まず何から見直せばいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "施策を増やす前に、まず「どの商品・どのキーワードが赤字で、どれが黒字か」を分けてください。RPPは商品やキーワード単位で効率が大きく異なります。全体のROASだけを見ても改善点は見えないため、効率の良い売れ筋に予算を寄せ、効率の悪いものから削るのが出発点です。",
      },
    },
    {
      "@type": "Question",
      name: "入札単価は高くすべきですか、下げるべきですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "一律に上げ下げするものではなく、商品・キーワードごとに「その流入が利益を生んでいるか」で判断します。利益が出ているところは露出を確保し、合わないところは入札を下げるか外す、というメリハリが基本です。なお入札の仕様や管理画面の項目は変更されることがあるため、設定前にRMSの最新の表示でご確認ください。",
      },
    },
    {
      "@type": "Question",
      name: "クリックは多いのに売れません。RPPの問題でしょうか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "クリックが多いのに売れない場合、広告そのものより着地先のページ（転換率＝CVR）に原因があることが多いです。価格・送料・レビュー・商品ページの分かりやすさを確認してください。CVRが低いままだと、入札を最適化しても費用対効果は上がりにくくなります。",
      },
    },
    {
      "@type": "Question",
      name: "除外キーワードは設定したほうがいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "意図しない検索語に広告が出て、クリックされても買われない場合は、その語を整理することで無駄なクリック費用を抑えられます。除外・指定の仕組みや設定方法は楽天の仕様により変わることがあるため、RMSの最新の管理画面で対応可能な範囲をご確認のうえ運用してください。",
      },
    },
    {
      "@type": "Question",
      name: "RPPを改善しても売上が頭打ちです。どうすればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "広告の調整で改善が止まる場合、流入の質や転換の構造など、広告の外側に伸び悩みの原因があることが多いです。広告は「すでにある需要を効率よく拾う」手段であり、ページやレビュー、商品設計といった土台が弱いと頭打ちになります。広告単体ではなく店舗全体の構造を見直すのが近道です。",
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
              広告運用・費用対効果
            </span>
            <time dateTime="2026-04-20" className="text-gray-400">
              2026.04.20
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            楽天RPP広告の費用対効果（ROAS）を上げる実践手順｜
            <br className="hidden md:inline" />
            入札・キーワード・ページを順番に直す
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            楽天RPP広告の費用対効果（ROAS）が合わないとき、最初にやるべきは「入札単価を一律に上げ下げすること」ではなく、<strong className="text-navy-900">どこが赤字で、どこが黒字かを切り分けること</strong>です。RPPは商品やキーワードによって効率が大きく異なり、全体のROASだけを見ても改善点は見えません。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            費用対効果を上げる手順には正しい順番があります。本記事では、<strong className="text-navy-900">RPPの仕組み、ROASが合わない典型原因、そして「入札と予算配分→キーワード整理→ページ側のCVR」という3つの改善手順</strong>を、楽天運営支援の現場目線で整理します。広告を直しても頭打ちになるときの見方まで踏み込みます。
          </p>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#what-is-rpp" className="hover:text-accent transition-colors">1. RPPとは（仕組みを平易に）</a></li>
              <li><a href="#why-roas-low" className="hover:text-accent transition-colors">2. ROASが合わない典型原因</a></li>
              <li><a href="#step1-bid" className="hover:text-accent transition-colors">3. 改善手順1：入札と予算配分（売れ筋に寄せる）</a></li>
              <li><a href="#step2-keyword" className="hover:text-accent transition-colors">4. 改善手順2：除外・指定キーワードの整理</a></li>
              <li><a href="#step3-cvr" className="hover:text-accent transition-colors">5. 改善手順3：広告だけでなくページ側（CVR）を直す</a></li>
              <li><a href="#ceiling" className="hover:text-accent transition-colors">6. 広告で頭打ちなら、構造の問題</a></li>
              <li><a href="#know-how" className="hover:text-accent transition-colors">7. 当社が見ている「RPP改善の勘所」</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">8. よくある質問（FAQ）</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">9. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="what-is-rpp" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. RPPとは（仕組みを平易に）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              RPP（楽天プロモーションプラットフォーム）は、楽天市場の検索結果などに自店の商品を広告として表示し、<strong className="text-navy-900">クリックされたときに費用が発生する</strong>クリック課金型の広告です。買い手が検索したキーワードに対して、関連する商品を露出できる仕組みと考えると分かりやすいです。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              費用対効果は、一般にROAS（広告経由の売上 ÷ 広告費）という指標で見ます。シンプルに言えば、<strong className="text-navy-900">「広告に1かけて、売上がいくら戻ってきたか」</strong>です。ここが利益ラインを下回っていると、売っても採算が合わない状態になります。
            </p>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">RPPの費用対効果 ＝ 広告経由の売上 ÷ 広告費（ROAS）</strong><br />
                クリックされて初めて費用が発生し、その流入が買い物につながって初めて売上になる。
              </p>
            </div>

            <p className="text-gray-700 leading-relaxed">
              ここで第一原理に立ち返ると、RPPで本当に解きたいのは「広告を回すこと」ではなく、<strong className="text-navy-900">利益が残る形で売上を増やすこと</strong>です。だからこそ、ROASを上げる作業は「無駄なクリック費用を削り、効率の良いところに寄せる」ことから始まります。なお、入札・課金・指標の表示方法など楽天側の仕様は変更されることがあるため、実際の設定はRMSの最新の管理画面でご確認ください。
            </p>
          </section>

          {/* Section 2 */}
          <section id="why-roas-low" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. ROASが合わない典型原因
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、RPPの費用対効果が合わない原因は<strong className="text-navy-900">「広告の出し方」と「着地先（ページ）」の2層</strong>に分けて考えると整理できます。多くの店舗は広告設定だけを触りがちですが、原因が着地先にあることも少なくありません。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">典型原因</th>
                    <th className="px-4 py-3 text-left font-medium">どの層の問題か</th>
                    <th className="px-4 py-3 text-left font-medium">主な見分け方</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["全商品に均等に広告費をかけている", "広告の出し方", "売れ筋も不振品も同じ扱いになっていないか"],
                    ["効率の悪いキーワードに費用が流れている", "広告の出し方", "クリックは多いのに売れない検索語がないか"],
                    ["入札単価が高すぎる／低すぎる", "広告の出し方", "利益を生むかで判断せず一律設定になっていないか"],
                    ["着地先ページのCVRが低い", "着地先（ページ）", "クリックは取れているのに購入に至らない"],
                    ["価格・送料・レビューで負けている", "着地先（ページ）", "競合と並べたとき相対的に選ばれにくい"],
                    ["そもそも広告依存が高すぎる", "構造の問題", "自然流入が育っておらず広告を止めると売上が消える"],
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
              よくある誤解は、「ROASが悪い＝入札が高すぎる」と短絡してしまうことです。実際には、<strong className="text-navy-900">クリックは取れているのに着地先で買われていない</strong>（CVRが低い）ケースが多く、その場合は入札をいくら下げても費用対効果は根本的には良くなりません。
            </p>
            <p className="text-gray-700 leading-relaxed">
              だからこそ、改善は順番が大切です。次章から「入札と予算配分→キーワード整理→ページ側のCVR」という順で進めます。広告全体の型づくりについては<Link href="/blog/ec-ad-operations-guide" className="text-accent font-medium underline">EC広告運用のKPI設計と週次改善</Link>もあわせてご覧ください。
            </p>
          </section>

          {/* Section 3 */}
          <section id="step1-bid" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. 改善手順1：入札と予算配分（売れ筋に寄せる）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、最初の一手は「全体に均等に出す」のをやめ、<strong className="text-navy-900">効率の良い売れ筋に予算を寄せる</strong>ことです。RPPは商品ごとに効率が大きく違うため、ここを直すだけで費用対効果が動きます。
            </p>

            {[
              {
                num: "1",
                title: "商品単位で黒字・赤字を分ける",
                body: "まず商品ごとに、広告費に対して売上・利益が出ているかを並べます。全体ROASではなく商品単位で見ることが肝心です。効率の良い商品と、費用だけ食って売れない商品が必ず分かれます。",
              },
              {
                num: "2",
                title: "効率の良い売れ筋に予算を寄せる",
                body: "利益を生んでいる商品の露出を確保し、効率の悪い商品の予算は絞ります。限られた広告費を、戻りの大きいところへ集中させる発想です。すべてに均等配分するのは、最も費用対効果を下げやすい設定です。",
              },
              {
                num: "3",
                title: "入札は「利益が出るか」で上下させる",
                body: "入札単価は一律ではなく、その商品・流入が利益を生んでいるかで判断します。利益が出ているところは露出を守り、合わないところは下げる。なお入札の仕様や上限・項目は変わることがあるため、設定前にRMSの最新表示で確認します。",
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
                第一原理で言えば、広告費は「需要を効率よく拾う燃料」です。<strong className="text-navy-900">同じ燃料なら、戻りの大きい場所にくべる</strong>。均等配分をやめて売れ筋に寄せることが、費用対効果改善の最初の一歩です。
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section id="step2-keyword" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. 改善手順2：除外・指定キーワードの整理
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、次にやるのは<strong className="text-navy-900">「買われない検索語への露出を減らし、買われる検索語に寄せる」</strong>キーワードの整理です。クリック費用は検索語の精度で大きく変わります。
            </p>

            {[
              {
                num: "1",
                title: "クリックされても買われない検索語を見つける",
                body: "クリックは集まっているのに購入につながっていない検索語を洗い出します。意図とズレた語（用途違い・別商品狙いの語など）に広告が出ていると、クリック費用だけが積み上がります。",
              },
              {
                num: "2",
                title: "無駄な露出を整理する（除外の活用）",
                body: "買われない検索語への露出を抑えることで、同じ予算でも効率の良い流入に回せます。除外・指定の仕組みや設定範囲は楽天の仕様により変わることがあるため、RMSの最新の管理画面で対応可能な方法を確認しながら整理します。",
              },
              {
                num: "3",
                title: "買われている検索語を太らせる",
                body: "逆に、しっかり買われている検索語は露出を守ります。削るだけでなく、効率の良い語に予算を寄せることがセットです。「無駄を削る」と「効くところを伸ばす」を同時に進めます。",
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
                ここでも考え方は同じです。<strong className="text-navy-900">「存在すべきでない露出」を最適化しても意味がない</strong>。まず買われない検索語への露出を削り、そのうえで効くキーワードを最適化するのが正しい順番です。
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section id="step3-cvr" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. 改善手順3：広告だけでなくページ側（CVR）を直す
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、入札とキーワードを整えても費用対効果が上がりきらないなら、原因は<strong className="text-navy-900">着地先ページの転換率（CVR）</strong>にあります。クリックは取れているのに買われていない状態です。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              RPPはあくまで「ページに人を連れてくる」までが役割です。そこから先、<strong className="text-navy-900">買うかどうかはページが決めます</strong>。同じ広告費でもCVRが上がれば、ROASはそのまま改善します。広告の前に、まず着地先を見るべき理由がここにあります。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">CVRが低いときに見る代表的なポイント</h3>
            <ul className="space-y-3 mb-8">
              {[
                "価格・送料が競合と並べたときに割高に見えていないか",
                "レビューの数・内容が、買う後押しになっているか",
                "商品ページの最初の画面で「何が・誰に・なぜ良いか」が伝わるか",
                "広告で見せた検索語の期待と、着地先の中身がズレていないか",
                "在庫・配送・購入導線でつまずく箇所がないか",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <p className="text-gray-700 leading-relaxed">
              特に見落としやすいのが、<strong className="text-navy-900">広告の検索語と着地先のズレ</strong>です。期待して来た買い手が「思っていたのと違う」と感じれば、すぐ離れます。広告とページは一続きで設計するもの、と捉えてください。アクセスはあるのに売上につながらない状態が続くなら、<Link href="/blog/rakuten-traffic-no-sales" className="text-accent font-medium underline">アクセスはあるのに売れない原因の切り分け</Link>もあわせてご覧ください。
            </p>
          </section>

          {/* Section 6 */}
          <section id="ceiling" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. 広告で頭打ちなら、構造の問題
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、入札・キーワード・ページを直しても費用対効果が頭打ちになるなら、原因は広告の外側、<strong className="text-navy-900">流入の質や転換の構造</strong>にあります。広告はあくまで「すでにある需要を効率よく拾う」手段だからです。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              広告依存が高い店舗ほど、ここで壁にぶつかります。広告を止めると売上が消える、増やしても採算が合わない、という状態は、<strong className="text-navy-900">自然流入やリピートという土台が育っていない</strong>サインです。広告で穴を埋め続けても、燃料費がかさむだけになります。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              第一原理で言えば、店舗が解きたいのは「広告のROASを上げること」ではなく「利益が残る形で売上を伸ばすこと」です。そう捉えると、広告だけを触り続けるのは、存在すべきでない構造を最適化しているに近い状態になります。
            </p>
            <p className="text-gray-700 leading-relaxed">
              広告が伸び悩む背景には、店舗全体の伸び悩み要因が重なっていることが多くあります。広告以外も含めた原因の見取り図は<Link href="/blog/rakuten-sales-not-growing-causes" className="text-accent font-medium underline">楽天で売上が伸びない原因の整理</Link>を、自社で運用体制を内製化していく観点は<Link href="/blog/rakuten-ai-insourcing" className="text-accent font-medium underline">楽天運営のAI内製化</Link>をあわせてご覧ください。
            </p>
          </section>

          {/* Section 7 */}
          <section id="know-how" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. 当社が見ている「RPP改善の勘所」
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここからは一般論ではなく、当社が楽天の実運営の現場で大切にしている、RPP改善の<strong className="text-navy-900">勘所（考え方）</strong>です。具体的な設定値や個別店舗の固有情報は含みません。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">私たちが大切にしている3つの勘所</h3>
            {[
              {
                num: "1",
                title: "全体ROASでなく「単位」で見る",
                body: "全体の費用対効果は、良い箇所と悪い箇所を平均して隠してしまいます。私たちは商品・キーワードという単位まで分けてから判断します。平均で安心せず、どこが利益を食っているかを名指しできる状態にすることを最優先にしています。",
              },
              {
                num: "2",
                title: "削ってから、最適化する",
                body: "効率の悪い露出をまず削り、そのうえで効くところを伸ばします。順番を逆にして、買われない流入の入札を細かく調整しても効果は限定的です。存在すべきでない露出を最適化しないこと、を徹底しています。",
              },
              {
                num: "3",
                title: "広告とページを一続きで見る",
                body: "広告だけを見ても、着地先で買われていなければ費用対効果は上がりません。私たちは広告の数字とページの転換を必ずセットで見て、原因が広告側か着地先側かを切り分けてから手を打ちます。",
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
                ※ここで紹介しているのは私たちの「考え方・ロジック」であり、具体的な入札値や個別店舗の固有情報は含みません。実際の改善は店舗ごとの数字を見て行います。広告の数字とページ側を切り分けて手を入れたことで、無駄なクリック費用が整理され、費用対効果の見通しが立った例もあります。具体的な事例は<Link href="/cases" className="text-accent font-medium underline">導入事例</Link>をご覧ください。
              </p>
            </div>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg my-8">
              <p className="font-bold text-navy-900 mb-2">支援実績から（実際の現場より）</p>
              <p className="text-gray-700 leading-relaxed mb-3">
                楽天内での認知が弱く新規獲得が伸び悩んでいた調味料事業の運用で、まず効率の悪い配信を削ってから勝ち筋のキーワード・商品へ集中させたことがあります。その結果、広告費を抑えつつ広告効率（ROAS）を大きく改善し、売上を前年比プラスに伸ばすことができました。先に無駄を削ってから最適化する、という順番がそのまま効いた現場でした。
              </p>
              <Link href="/cases" className="text-accent font-medium underline">公開している事例はこちら</Link>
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
                  q: "RPPの費用対効果（ROAS）が合いません。まず何から見直せばいいですか？",
                  a: "施策を増やす前に、まず「どの商品・どのキーワードが赤字で、どれが黒字か」を分けてください。RPPは商品やキーワード単位で効率が大きく異なります。全体のROASだけを見ても改善点は見えないため、効率の良い売れ筋に予算を寄せ、効率の悪いものから削るのが出発点です。",
                },
                {
                  q: "入札単価は高くすべきですか、下げるべきですか？",
                  a: "一律に上げ下げするものではなく、商品・キーワードごとに「その流入が利益を生んでいるか」で判断します。利益が出ているところは露出を確保し、合わないところは入札を下げるか外す、というメリハリが基本です。なお入札の仕様や管理画面の項目は変更されることがあるため、設定前にRMSの最新の表示でご確認ください。",
                },
                {
                  q: "クリックは多いのに売れません。RPPの問題でしょうか？",
                  a: "クリックが多いのに売れない場合、広告そのものより着地先のページ（転換率＝CVR）に原因があることが多いです。価格・送料・レビュー・商品ページの分かりやすさを確認してください。CVRが低いままだと、入札を最適化しても費用対効果は上がりにくくなります。",
                },
                {
                  q: "除外キーワードは設定したほうがいいですか？",
                  a: "意図しない検索語に広告が出て、クリックされても買われない場合は、その語を整理することで無駄なクリック費用を抑えられます。除外・指定の仕組みや設定方法は楽天の仕様により変わることがあるため、RMSの最新の管理画面で対応可能な範囲をご確認のうえ運用してください。",
                },
                {
                  q: "RPPを改善しても売上が頭打ちです。どうすればいいですか？",
                  a: "広告の調整で改善が止まる場合、流入の質や転換の構造など、広告の外側に伸び悩みの原因があることが多いです。広告は「すでにある需要を効率よく拾う」手段であり、ページやレビュー、商品設計といった土台が弱いと頭打ちになります。広告単体ではなく店舗全体の構造を見直すのが近道です。",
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
              楽天RPPの費用対効果を上げる鉄則は、<strong className="text-navy-900">「削ってから、効くところに寄せる」</strong>です。まず商品・キーワード単位で黒字と赤字を分け、効率の良い売れ筋に予算を寄せる。次に買われない検索語への露出を整理する。それでも上がらなければ着地先のページ（CVR）を直す。この順番で進めるのが近道です。そして、広告を直しても頭打ちになるなら、原因は広告の外側＝流入の質や転換の構造にあります。広告は需要を効率よく拾う手段であり、土台が弱いと頭打ちになります。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "RPPとは",
                    value: "検索結果などに商品を出すクリック課金型の広告",
                  },
                  {
                    label: "出発点",
                    value: "全体ROASでなく商品・キーワード単位で黒字赤字を分ける",
                  },
                  {
                    label: "手順1",
                    value: "入札と予算配分を効率の良い売れ筋に寄せる",
                  },
                  {
                    label: "手順2",
                    value: "買われない検索語を整理し効く語に寄せる",
                  },
                  {
                    label: "手順3",
                    value: "クリックは取れているなら着地先ページのCVRを直す",
                  },
                  {
                    label: "頭打ちの正体",
                    value: "原因は広告の外側＝流入の質と転換の構造",
                  },
                ].map((item) => (
                  <div key={item.label} className="bg-white rounded-lg p-4 border border-gray-100">
                    <p className="text-xs text-accent font-bold mb-1">{item.label}</p>
                    <p className="text-sm text-gray-700">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-gray-700 leading-relaxed mt-8">
              「どこが赤字で、どこに寄せるべきか」を自社の数字だけで切り分けるのは手間がかかります。広告の数字とページ側をセットで見た原因の切り分けからご一緒できますので、お気軽に<Link href="/contact" className="text-accent font-medium underline">ご相談</Link>ください。
            </p>
          </section>

          {/* Related */}
          <section className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              関連記事
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  slug: "ec-ad-operations-guide",
                  title: "EC広告運用の型を作る｜RPP・TDA・スポンサー広告で成果を出すKPI設計と週次改善",
                },
                {
                  slug: "rakuten-traffic-no-sales",
                  title: "楽天でアクセスはあるのに売れない｜転換率が低い原因の切り分け方",
                },
                {
                  slug: "rakuten-sales-not-growing-causes",
                  title: "楽天で売上が伸びない原因の整理｜どこから手をつけるかの見取り図",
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
