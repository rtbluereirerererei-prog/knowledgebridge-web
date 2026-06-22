import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "楽天コンサルは効果があるのか・元が取れるのか｜ROI（投資対効果）で判断する考え方",
  description:
    "「楽天コンサルは効果があるのか」「元が取れるのか」をROI（投資対効果）の視点で解説。何で回収するか・回収期間の見方、元が取れるケースと取れないケース、失敗しない依頼の仕方、AI内製化で費用が資産に変わる考え方、投資判断チェックリストまで、楽天運営支援の現場目線で整理します。",
  keywords: [
    "楽天 コンサル 効果 あるのか",
    "楽天 コンサル 元が取れる",
    "楽天 コンサル 費用対効果",
    "楽天 コンサル ROI",
    "楽天 運営代行 投資",
  ],
  openGraph: {
    title: "楽天コンサルは効果があるのか・元が取れるのか｜ROI（投資対効果）で判断する考え方",
    description:
      "「楽天コンサルは効果があるのか」「元が取れるのか」をROIの視点で解説。何で回収するか・回収期間、元が取れるケースと取れないケース、失敗しない依頼の仕方、AI内製化で費用が資産に変わる考え方、投資判断チェックリストまで実務目線で整理します。",
    type: "article",
    publishedTime: "2026-05-13",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://knowledge-bridge.co.jp/blog/rakuten-consul-roi",
  headline:
    "楽天コンサルは効果があるのか・元が取れるのか｜ROI（投資対効果）で判断する考え方",
  datePublished: "2026-05-13",
  dateModified: "2026-05-13",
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
    "「楽天コンサルは効果があるのか」「元が取れるのか」をROI（投資対効果）の視点で解説。何で回収するか・回収期間の見方、元が取れるケースと取れないケース、失敗しない依頼の仕方、AI内製化で費用が資産に変わる考え方、投資判断チェックリストまで、楽天運営支援の現場目線で整理します。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/rakuten-consul-roi",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "楽天コンサルは本当に効果があるのですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "「コンサルだから効果がある／ない」とは言い切れません。効果が出るかは、契約の中身（誰が何をどこまでやるか）と、自店の伸びしろがどこにあるかの組み合わせで決まります。アクセス・転換率・客単価・リピートのどこに伸びしろがあり、そこに支援の打ち手が噛み合えば効果は出やすく、逆に伸びしろのない部分に費用をかけても元は取りにくくなります。まずは「自店のどこを伸ばすために、誰に何を頼むのか」を具体化することが、効果の有無を判断する出発点です。",
      },
    },
    {
      "@type": "Question",
      name: "楽天コンサルの費用は、何で元を取るのですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "回収源は大きく2つに分けて考えると整理できます。1つは「増えた粗利」での回収（売上増×粗利率から、支援費用と広告費の増加分を引いた残り）。もう1つは「残ったノウハウ・仕組み」での回収（支援が終わったあとも自店に残る型・データ・運用体制）です。短期は前者、中長期は後者で見ます。短期の粗利増だけで判断すると、本来いちばん大きい「資産として残る価値」を見落としやすくなります。",
      },
    },
    {
      "@type": "Question",
      name: "元が取れるまで、どのくらいの期間を見ておけばいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "店舗の状態や打ち手によって変わるため一概には言えませんが、効果が数字に表れるまでには一定の期間がかかるのが普通です。商品ページや価格設計の改善は比較的早く転換率に表れることがある一方、SEOやリピートの仕組みづくりは積み上がるまで時間がかかります。重要なのは、契約前に「いつ・何の数字で回収を確認するか」を決めておくことです。回収の確認時点を決めずに始めると、効果の有無を感覚で判断してしまい、続けるべきか止めるべきかの判断が遅れます。",
      },
    },
    {
      "@type": "Question",
      name: "成果報酬型なら、元が取れないリスクはないのですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "成果報酬型でも、料率や対象範囲によっては想定より費用がかさむことがあるため、リスクがゼロになるわけではありません。料金体系（固定／成果報酬／併用）はそれぞれ向き不向きがあり、ROIで見るべきは「料金体系の名前」ではなく「増えた粗利に対して、支払う総額がどのくらいか」です。料金体系ごとの考え方は楽天運営代行・コンサルの費用相場と費用対効果の見方の記事で詳しく整理しています。",
      },
    },
    {
      "@type": "Question",
      name: "コンサル費用を「使い切り」にせず、資産として残すことはできますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "できます。鍵は、支援を「作業の代行」で終わらせず、運用の型・判断基準・データ・仕組みを自店に残す前提で関わることです。当社では、運用ノウハウをAIツールや手順に落とし込み、支援が終わっても社内に型とAI資産が残る『卒業できる支援』を実践しています。費用が一度きりの出費ではなく、その後も使える資産に変わると、長い目で見たROIは大きく変わります。考え方は楽天運営のAI内製化や、外注してもノウハウが社内に残らない問題の記事もあわせてご覧ください。",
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
              代行・外注／投資判断
            </span>
            <time dateTime="2026-05-13" className="text-gray-400">
              2026.05.13
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            楽天コンサルは効果があるのか・元が取れるのか｜
            <br className="hidden md:inline" />
            ROI（投資対効果）で判断する考え方
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            「楽天コンサルは効果があるのか」「払った費用の元が取れるのか」は、依頼を考えるとき誰もが最初にぶつかる不安です。結論として、コンサルは<strong className="text-navy-900">「効果がある／ない」で語るものではなく、ROI（投資対効果）で判断するもの</strong>です。費用を支出ではなく投資として見て、「何で・いつまでに回収するか」を決めれば、元が取れるかどうかは事前にかなり見極められます。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            本記事は<strong className="text-navy-900">「投資対効果（ROI）で、元が取れるかをどう判断するか」</strong>に絞って解説します。なお、代行の<Link href="/blog/rakuten-ec-agency-comparison" className="text-accent font-medium underline">選び方</Link>や<Link href="/blog/rakuten-agency-cost-guide" className="text-accent font-medium underline">費用相場</Link>、<Link href="/blog/rakuten-agency-marunage-failure" className="text-accent font-medium underline">丸投げの失敗</Link>は別記事で扱っています。本記事は重複を避け、投資判断の一点に集中します。
          </p>

          {/* What you'll learn box */}
          <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">この記事でわかること</p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>・「効果があるか」ではなくROI（投資対効果）で考える理由</li>
              <li>・楽天コンサルの費用を「何で・いつ回収するか」の見方</li>
              <li>・元が取れるケースと、取れないケースの分かれ目</li>
              <li>・失敗しない依頼の仕方（成果の定義と関わり方）</li>
              <li>・「卒業」で費用が資産に変わるという考え方</li>
              <li>・依頼前の投資判断チェックリスト</li>
            </ul>
          </div>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#mindset" className="hover:text-accent transition-colors">1. コンサルは「元が取れるのか」── 投資として見る</a></li>
              <li><a href="#roi" className="hover:text-accent transition-colors">2. ROIをどう見るか（何で回収するか・いつ回収するか）</a></li>
              <li><a href="#cases" className="hover:text-accent transition-colors">3. 元が取れるケース／取れないケース</a></li>
              <li><a href="#how-to-ask" className="hover:text-accent transition-colors">4. 失敗しない依頼の仕方（成果の定義と関わり方）</a></li>
              <li><a href="#graduation" className="hover:text-accent transition-colors">5. 「卒業」で費用が資産に変わる（AI内製化）</a></li>
              <li><a href="#checklist" className="hover:text-accent transition-colors">6. 依頼前の投資判断チェックリスト</a></li>
              <li><a href="#our-stance" className="hover:text-accent transition-colors">7. 当社が投資判断で大切にしていること</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">8. よくある質問（FAQ）</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">9. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="mindset" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. コンサルは「元が取れるのか」── 投資として見る
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、楽天コンサルは<strong className="text-navy-900">「効果があるかないか」ではなく「投資としてリターンが費用を上回るか」で判断する</strong>のが正しい見方です。「効果があるか」という問いは、答えが店舗の状況に左右されすぎて、はい・いいえでは答えられません。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              第一原理で考えると、コンサル費用は<strong className="text-navy-900">「消える出費」ではなく「リターンを生むための投資」</strong>です。投資である以上、判断材料は「投じた額に対して、いくら戻ってくるか（ROI）」の一点に絞れます。これは設備投資や広告費を判断するのと同じ考え方です。
            </p>
            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">ROI（投資対効果）＝ 得られたリターン ÷ 投じた費用</strong><br />
                楽天コンサルの場合は「増えた粗利＋残った資産（ノウハウ・仕組み）」を「支援費用＋増えた広告費など」で割って考えます。
              </p>
            </div>
            <p className="text-gray-700 leading-relaxed">
              この見方に切り替えると、不安は「効果があるか分からない」という漠然としたものから、<strong className="text-navy-900">「何で・いつ・いくら回収するのか」という具体的に検証できる問い</strong>に変わります。次章で、その回収の中身を分解します。
            </p>
          </section>

          {/* Section 2 */}
          <section id="roi" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. ROIをどう見るか（何で回収するか・いつ回収するか）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、楽天コンサルのリターンは<strong className="text-navy-900">「増えた粗利」と「残った資産」の2つで回収する</strong>と捉えると、元が取れるかを正しく見積もれます。売上の額面だけを見ると判断を誤りやすいため、この2軸で分けます。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">回収源①：増えた粗利（短期で見る）</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              短期の回収は「増えた粗利」で見ます。注意したいのは、<strong className="text-navy-900">売上増ではなく粗利増で見る</strong>こと。売上が伸びても、値引きや広告費の増加で粗利が残らなければ、元は取れていません。
            </p>
            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">短期の手残り ＝ （増えた売上 × 粗利率） −（支援費用 ＋ 増えた広告費）</strong><br />
                <span className="text-xs text-gray-500">※考え方を示す式です。実際の数値は店舗ごとに当てはめてください。</span>
              </p>
            </div>

            <h3 className="text-lg font-bold text-navy-900 mb-4">回収源②：残った資産（中長期で見る）</h3>
            <p className="text-gray-700 leading-relaxed mb-8">
              中長期の回収は「支援が終わったあとも自店に残るもの」で見ます。具体的には、<strong className="text-navy-900">運用の型・判断基準・蓄積されたデータ・自走できる体制</strong>です。これらは支援期間が終わっても効き続けるため、長い目で見たROIを大きく押し上げます。逆にここが何も残らない支援は、毎月の費用を払い続ける構造になりがちです。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">いつ回収するか（回収期間を決める）</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              回収の時間軸は打ち手によって異なります。下表のように、<strong className="text-navy-900">「早く効く打ち手」と「積み上がる打ち手」を分けて期待値を持つ</strong>と、途中で「効いていない」と早合点せずに済みます。
            </p>
            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">打ち手の種類</th>
                    <th className="px-4 py-3 text-left font-medium">効き方の傾向</th>
                    <th className="px-4 py-3 text-left font-medium">回収を見る軸</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["価格設計・商品ページ改善", "比較的早く転換率に表れやすい", "短期の粗利増"],
                    ["広告（RPPなど）の最適化", "無駄を削れば早く効くが運用継続が前提", "短期の粗利増＋運用の型"],
                    ["SEO・検索順位づくり", "積み上がるまで時間がかかる", "中長期の集客資産"],
                    ["リピート・CRMの仕組み", "顧客が育つほど効いてくる", "中長期のLTV・残る仕組み"],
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
              ポイントは、契約前に<strong className="text-navy-900">「いつ・何の数字で回収を確認するか」を先に決めておく</strong>ことです。回収の確認時点を決めずに始めると、続けるべきか止めるべきかの判断が遅れ、元を取りそこねます。料金体系ごとの費用の考え方は<Link href="/blog/rakuten-agency-cost-guide" className="text-accent font-medium underline">費用相場と費用対効果の見方</Link>もあわせてご覧ください。
            </p>
          </section>

          {/* Section 3 */}
          <section id="cases" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. 元が取れるケース／取れないケース
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、元が取れるかどうかは<strong className="text-navy-900">「伸びしろのある場所に、噛み合った打ち手を、自店も関わって投じられるか」</strong>で分かれます。同じ費用でも、この条件を満たすかどうかでROIは大きく変わります。
            </p>

            <div className="grid gap-6 sm:grid-cols-2 mb-8">
              <div className="border border-gray-200 rounded-lg p-6">
                <p className="text-sm font-bold text-navy-900 mb-4">元が取れやすいケース</p>
                <ul className="space-y-3 text-sm">
                  {[
                    "伸びしろが明確（アクセスはあるのに転換率が低い、未着手の打ち手が残っている等）",
                    "粗利率が確保でき、売上増が手残りに変わりやすい",
                    "成果の定義と回収の確認時点を、契約前に決めている",
                    "自店も判断に関わり、ノウハウを受け取る姿勢がある",
                  ].map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-accent font-bold shrink-0">○</span>
                      <span className="text-gray-700 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border border-gray-200 rounded-lg p-6">
                <p className="text-sm font-bold text-navy-900 mb-4">元が取れにくいケース</p>
                <ul className="space-y-3 text-sm">
                  {[
                    "そもそも伸びしろのない部分に費用をかけている",
                    "売上は増えても値引き・広告増で粗利が残らない",
                    "「お任せ」で丸投げし、何が成果かを決めていない",
                    "支援が終わると何も残らず、費用を払い続ける構造になっている",
                  ].map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-gray-400 font-bold shrink-0">×</span>
                      <span className="text-gray-700 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              特に分かれ目になりやすいのが<strong className="text-navy-900">「伸びしろの見極め」</strong>です。アクセスは十分あるのに転換率で詰まっている店舗は、ページや価格設計の改善が転換率に直結しやすく、投じた費用が手残りに変わりやすい傾向があります。一方、伸びしろがどこにあるかを特定しないまま費用をかけると、効きにくい場所に投資してしまいます。
            </p>
            <p className="text-gray-700 leading-relaxed">
              「丸投げ」が元を取りにくい理由と回避法は<Link href="/blog/rakuten-agency-marunage-failure" className="text-accent font-medium underline">楽天運営代行に丸投げして失敗するパターン</Link>で、依頼先タイプごとの向き不向きは<Link href="/blog/rakuten-ec-agency-comparison" className="text-accent font-medium underline">運営代行の選び方</Link>で詳しく扱っています。
            </p>
          </section>

          {/* Section 4 */}
          <section id="how-to-ask" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. 失敗しない依頼の仕方（成果の定義と関わり方）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、元が取れる依頼にするには<strong className="text-navy-900">「成果を数字で定義する」「関わり方を決める」「残すものを決める」</strong>の3つを契約前に握ることが要です。これらは依頼側が主導して決められる、ROIを左右する変数です。
            </p>

            {[
              {
                num: "1",
                title: "成果を数字で定義する",
                body: "「売上を伸ばす」ではなく、「どの数字を・いつまでに・どこまで」を合意します。転換率なのか、特定商品の売上なのか、広告の費用対効果なのか。回収を確認する数字と時点を決めておくと、効いているかを感覚ではなく数字で判断でき、続ける・止めるの意思決定が速くなります。",
              },
              {
                num: "2",
                title: "関わり方を決める（丸投げにしない）",
                body: "成果が出る支援ほど、依頼側の関与が要ります。商品知識・在庫・価格の意思決定は店舗側にしかできないからです。どこまでを任せ、どこは自店が判断するかの線引きを決めると、すれ違いによる手戻り（＝見えないコスト）が減り、実質ROIが上がります。",
              },
              {
                num: "3",
                title: "残すもの（資産）を決める",
                body: "支援が終わったあと自店に何を残すかを、最初に決めます。運用の型・判断基準・データ・手順が残れば、費用は使い切りではなく資産になります。「作業を代行してもらう」だけで終わらせず、「やり方ごと受け取る」前提で関わると、長期のROIが大きく変わります。",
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
                この3つは、支援会社の良し悪し以前に、<strong className="text-navy-900">依頼側がROIをコントロールするためのレバー</strong>です。ここを決めずに始めると、同じ費用・同じ支援会社でも、元が取れるかどうかが運任せになります。
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section id="graduation" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. 「卒業」で費用が資産に変わる（AI内製化）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、楽天コンサルのROIを最大化する鍵は<strong className="text-navy-900">「卒業」できる支援を選ぶこと</strong>です。支援が終わってもノウハウと仕組みが社内に残れば、費用は毎月消える出費ではなく、その後も効き続ける資産に変わります。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここで効くのが<strong className="text-navy-900">AI内製化</strong>という考え方です。運用の判断や定型作業をAIツールや手順に落とし込んでおけば、支援期間が終わっても、その型は自店に残って動き続けます。「ずっと外注し続ける」のではなく「いずれ自走できる状態を作る」ことを前提にすると、長期で見たときの投資対効果は根本的に変わります。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              逆に、卒業を想定しない支援は、やめた瞬間に運用が止まり、何も残りません。これは「外注してもノウハウが社内に残らない」という、多くの店舗がぶつかる構造的な問題です。詳しくは<Link href="/blog/rakuten-outsourcing-knowledge-retention" className="text-accent font-medium underline">外注してもノウハウが社内に残らない問題と解き方</Link>、AIを使って自走できる型にする具体策は<Link href="/blog/rakuten-ai-insourcing" className="text-accent font-medium underline">楽天運営のAI内製化</Link>をご覧ください。
            </p>
            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                投資判断のチェックポイントとして、「この支援は、終わったあとに自店へ何を残すのか」を必ず確認してください。残るものが多いほど、同じ費用でもROIは高くなります。
              </p>
            </div>
          </section>

          {/* Section 6 */}
          <section id="checklist" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. 依頼前の投資判断チェックリスト
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、依頼前に次のチェックがそろえば、<strong className="text-navy-900">「元が取れるか」をかなりの精度で事前に判断できます</strong>。感覚ではなく、この項目に「はい」で答えられるかで見極めてください。
            </p>
            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <ul className="space-y-3 text-sm">
                {[
                  "自店の伸びしろがどこか（集客・転換率・客単価・リピートのどれか）を特定できている",
                  "回収を「売上」ではなく「粗利＋残る資産」で見る前提になっている",
                  "回収を確認する数字と時点を、契約前に決めてある",
                  "成果の定義が「数字で・いつまでに」具体化されている",
                  "丸投げではなく、自店がどこに関わるかを決めている",
                  "支援終了後に自店へ残るもの（型・データ・仕組み）が明確になっている",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-accent font-bold shrink-0">☑</span>
                    <span className="text-gray-700 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-gray-700 leading-relaxed">
              「いいえ」が多いほど、元が取れるかは運任せになります。逆に、ここがそろっていれば、料金体系や支援会社が変わっても、投資としての判断軸はぶれません。
            </p>
          </section>

          {/* Section 7 / Original + 実績コールアウト */}
          <section id="our-stance" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. 当社が投資判断で大切にしていること
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここからは一般論ではなく、当社が支援現場で実際に大切にしている、<strong className="text-navy-900">投資対効果を出すための考え方</strong>です。同じ費用でも、どこに投じ、何を残すかで、元が取れるかは変わります。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">当社が現場で重視していること</h3>
            {[
              {
                num: "1",
                title: "伸びしろのある一点に投資を寄せる",
                body: "私たちは費用を薄く広げず、最も効く一点に寄せます。アクセスはあるのに転換率で詰まっている店舗なら、まず転換率に投資する、という具合です。効かない場所に均等配分するのが、いちばん元を取りにくい使い方だと考えています。",
              },
              {
                num: "2",
                title: "売上ではなく手残りで判断する",
                body: "私たちは売上の額面ではなく、粗利として手元に残る額で打ち手を判断します。値下げで売上を作っても手残りが増えなければ意味がないため、価格設計は値引きに頼らない形を優先して検証します。",
              },
              {
                num: "3",
                title: "卒業できる状態を残す",
                body: "私たちは作業の代行で終わらせず、運用の型とAI資産を自店に残すことを前提に関わります。費用を使い切りで終わらせないことが、長期で見たときの投資対効果を最も大きくすると考えているからです。",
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
                ある高単価ブランドの店舗を支援した際、アクセスは伸びているのに売上に変わっていない状態でした。詰まっていたのは転換率だと判断し、値下げに頼らず「実質値引き」の設計に切り替えたところ、転換率が大きく改善し、月商が過去最高水準まで伸びました。別の店舗では、前年まで広告を回していなかったカテゴリで無駄なキーワードを削ってから運用を立ち上げ、店舗全体の年商が数倍規模まで伸びた現場もあります。いずれも、伸びしろのある一点に投資を寄せた結果です。
              </p>
              <p className="text-gray-700 leading-relaxed mb-3">
                あわせて当社では、自分たちの運用業務そのものを、売上下落の原因特定やRMSデータの自動ダッシュボード化といった複数のAIツールに置き換えてきました。だからこそ、支援を作業の代行で終わらせず、運用の型とAI資産を社内に残す「卒業できる支援」を一次情報として提供できます。費用が使い切りではなく資産に変わるからこそ、長期のROIが変わります。
              </p>
              <p className="text-xs text-gray-500 mb-3">
                ※具体的な社名・正確な数値は伏せ、概数・定性でご紹介しています。実際の判断は店舗ごとの数字を見て行います。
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
                  q: "楽天コンサルは本当に効果があるのですか？",
                  a: "「コンサルだから効果がある／ない」とは言い切れません。効果が出るかは、契約の中身（誰が何をどこまでやるか）と、自店の伸びしろがどこにあるかの組み合わせで決まります。アクセス・転換率・客単価・リピートのどこに伸びしろがあり、そこに支援の打ち手が噛み合えば効果は出やすく、逆に伸びしろのない部分に費用をかけても元は取りにくくなります。まずは「自店のどこを伸ばすために、誰に何を頼むのか」を具体化することが、効果の有無を判断する出発点です。",
                },
                {
                  q: "楽天コンサルの費用は、何で元を取るのですか？",
                  a: "回収源は大きく2つに分けて考えると整理できます。1つは「増えた粗利」での回収（売上増×粗利率から、支援費用と広告費の増加分を引いた残り）。もう1つは「残ったノウハウ・仕組み」での回収（支援が終わったあとも自店に残る型・データ・運用体制）です。短期は前者、中長期は後者で見ます。短期の粗利増だけで判断すると、本来いちばん大きい「資産として残る価値」を見落としやすくなります。",
                },
                {
                  q: "元が取れるまで、どのくらいの期間を見ておけばいいですか？",
                  a: "店舗の状態や打ち手によって変わるため一概には言えませんが、効果が数字に表れるまでには一定の期間がかかるのが普通です。商品ページや価格設計の改善は比較的早く転換率に表れることがある一方、SEOやリピートの仕組みづくりは積み上がるまで時間がかかります。重要なのは、契約前に「いつ・何の数字で回収を確認するか」を決めておくことです。回収の確認時点を決めずに始めると、効果の有無を感覚で判断してしまい、続けるべきか止めるべきかの判断が遅れます。",
                },
                {
                  q: "成果報酬型なら、元が取れないリスクはないのですか？",
                  a: "成果報酬型でも、料率や対象範囲によっては想定より費用がかさむことがあるため、リスクがゼロになるわけではありません。料金体系（固定／成果報酬／併用）はそれぞれ向き不向きがあり、ROIで見るべきは「料金体系の名前」ではなく「増えた粗利に対して、支払う総額がどのくらいか」です。料金体系ごとの考え方は楽天運営代行・コンサルの費用相場と費用対効果の見方の記事で詳しく整理しています。",
                },
                {
                  q: "コンサル費用を「使い切り」にせず、資産として残すことはできますか？",
                  a: "できます。鍵は、支援を「作業の代行」で終わらせず、運用の型・判断基準・データ・仕組みを自店に残す前提で関わることです。当社では、運用ノウハウをAIツールや手順に落とし込み、支援が終わっても社内に型とAI資産が残る『卒業できる支援』を実践しています。費用が一度きりの出費ではなく、その後も使える資産に変わると、長い目で見たROIは大きく変わります。考え方は楽天運営のAI内製化や、外注してもノウハウが社内に残らない問題の記事もあわせてご覧ください。",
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
              楽天コンサルは「効果があるか」で語るものではなく、<strong className="text-navy-900">ROI（投資対効果）で判断するもの</strong>です。回収は「増えた粗利（短期）」と「残った資産（中長期）」の2つで見て、契約前に「いつ・何の数字で回収を確認するか」を決める。元が取れるかは、伸びしろのある場所に・噛み合った打ち手を・自店も関わって投じられるかで分かれます。そして、卒業できる支援を選び費用を資産に変えれば、長期のROIは根本から変わります。これらをチェックリストで事前に確かめれば、元が取れるかどうかは運任せにせず判断できます。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { label: "判断軸", value: "「効果があるか」ではなくROIで考える" },
                  { label: "回収源は2つ", value: "増えた粗利（短期）＋残った資産（中長期）" },
                  { label: "売上ではなく", value: "粗利＋残るもので元を取る" },
                  { label: "期間を決める", value: "いつ・何の数字で回収を確認するか" },
                  { label: "分かれ目", value: "伸びしろ・粗利・成果定義・関わり方" },
                  { label: "ROI最大化", value: "卒業で費用を資産に変える（AI内製化）" },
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
              <p className="text-lg font-bold mb-3">「元が取れるか」を、感覚ではなく数字で見極めませんか？</p>
              <p className="text-sm text-gray-300 leading-relaxed mb-6">
                自店の伸びしろはどこか、何で・いつ回収できそうかを、店舗の状況に合わせて一緒に整理します。卒業を前提に、ノウハウとAI資産が社内に残る関わり方をご提案します。まずはお気軽にご相談ください。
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
                  slug: "rakuten-agency-cost-guide",
                  title: "楽天運営代行・コンサルの費用相場と費用対効果の見方｜料金体系の型と見積もりチェックリスト",
                },
                {
                  slug: "rakuten-ec-agency-comparison",
                  title: "EC運営代行・楽天運営代行の選び方｜タイプ別の比較と失敗しない選定基準",
                },
                {
                  slug: "rakuten-agency-marunage-failure",
                  title: "楽天運営代行に「丸投げ」して失敗する典型パターンと回避法｜発注前チェックリスト付き",
                },
                {
                  slug: "rakuten-ai-insourcing",
                  title: "楽天運営のAI内製化とは｜商品ページ・RPP広告・月次レポートを人とAIのハイブリッドで型にする方法",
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
