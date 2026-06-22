import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "楽天運営代行・コンサルの費用相場と費用対効果の見方｜料金体系の型と見積もりチェックリスト",
  description:
    "楽天運営代行・コンサルの費用は何で決まるのか、料金体系の型（月額固定・成果報酬・スポット・コンサル伴走）の考え方、費用に含まれる/含まれない範囲、「安い・高い」の落とし穴、費用対効果の見方、見積もりで確認するチェックリストまで実務目線で整理します。具体額・料率は各社・公式でご確認ください。",
  keywords: [
    "楽天 運営代行 費用 相場",
    "楽天 コンサル 費用",
    "楽天 運営代行 料金体系",
    "楽天 運営代行 費用対効果",
    "楽天 運営代行 見積もり",
    "楽天 代行 外注",
  ],
  openGraph: {
    title: "楽天運営代行・コンサルの費用相場と費用対効果の見方｜料金体系の型と見積もりチェックリスト",
    description:
      "楽天運営代行・コンサルの費用は何で決まるのか、料金体系の型の考え方、含まれる/含まれない範囲、「安い・高い」の落とし穴、費用対効果の見方、見積もりチェックリストまで実務目線で整理します。",
    type: "article",
    publishedTime: "2026-05-04",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://knowledge-bridge.co.jp/blog/rakuten-agency-cost-guide",
  headline:
    "楽天運営代行・コンサルの費用相場と費用対効果の見方｜料金体系の型と見積もりチェックリスト",
  datePublished: "2026-05-04",
  dateModified: "2026-05-04",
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
    "楽天運営代行・コンサルの費用は何で決まるのか、料金体系の型（月額固定・成果報酬・スポット・コンサル伴走）の考え方、費用に含まれる/含まれない範囲、「安い・高い」の落とし穴、費用対効果の見方、見積もりで確認するチェックリストまで実務目線で整理します。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/rakuten-agency-cost-guide",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "楽天運営代行の費用相場はいくらくらいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "費用は依頼する業務範囲・店舗の規模・料金体系によって大きく変わるため、一律の相場で語ることはおすすめしません。具体的な金額や料率は各社の見積もりや公式情報で必ずご確認ください。本記事では金額そのものより、費用が「何で決まるか」と「費用対効果をどう見るか」を整理しています。同じ呼び方の代行でも含まれる範囲が違うため、金額だけの比較は誤解のもとになります。",
      },
    },
    {
      "@type": "Question",
      name: "月額固定と成果報酬では、どちらが得ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "どちらが得かは一概には言えず、店舗の状況と「何を成果と定義するか」で変わります。月額固定は費用が読みやすい一方で成果と連動しにくく、成果報酬は連動する代わりに成果の定義（何をもって成果とするか）が曖昧だと認識のずれが起きやすくなります。料金体系の型ごとの考え方を理解し、自店舗の目的に合うかで選ぶのが現実的です。料率や金額は各社で確認してください。",
      },
    },
    {
      "@type": "Question",
      name: "見積もりで「安い」会社を選んでも大丈夫ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "金額の安さだけで選ぶのは危険です。安く見える見積もりは、含まれる業務範囲が狭い、別途費用が後から発生する、成果の定義が曖昧、といった理由のことがあります。逆に高ければ良いわけでもありません。大切なのは「その費用で何がどこまで含まれるか」「成果をどう定義するか」を見積もり段階でそろえて比べることです。本記事の見積もりチェックリストをご活用ください。",
      },
    },
    {
      "@type": "Question",
      name: "費用対効果はどう計算すればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "費用対効果は「代行に払う費用」と「その費用で増える成果」を同じ期間でそろえて比べるのが基本です。本記事では、何を成果として数えるか、いつまでに見るか、自社の手間がどれだけ減るかまで含めて考える手順を示しています。なお具体的な金額は店舗ごとに異なるため、ここでは数値ではなく『どう考えるか』の枠組みをご紹介します。試算の前提は自店舗の数字で置き換えてください。",
      },
    },
    {
      "@type": "Question",
      name: "費用を抑えつつ成果を出すには、どう依頼すればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "費用を抑える近道は「丸投げにしない」ことと「範囲と成果定義を最初にそろえる」ことです。何でも頼めば費用は膨らみ、丸投げはノウハウも残りません。自社で持つ部分と任せる部分を分け、成果の定義と確認の頻度を決めてから依頼すると、無駄な費用が減り、効果も追いやすくなります。当社の費用の考え方の勘所は本記事の独自セクションで紹介しています。",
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
              代行・外注の選び方
            </span>
            <time dateTime="2026-05-04" className="text-gray-400">
              2026.05.04
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            楽天運営代行・コンサルの費用相場と費用対効果の見方｜
            <br className="hidden md:inline" />
            料金体系の型と、見積もりで確認するチェックリスト
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            「楽天の運営代行やコンサルに頼みたいが、費用がいくらかかるのか・その費用が見合うのか分からない」という相談は少なくありません。結論として、<strong className="text-navy-900">費用は一律の相場ではなく「依頼する範囲」と「料金体系の型」で決まり、判断すべきは金額の高低ではなく費用対効果</strong>です。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            本記事では、<strong className="text-navy-900">費用が何で決まるか、料金体系の型の考え方、費用に含まれる/含まれない範囲、「安い・高い」の落とし穴、費用対効果の見方、見積もりで確認するチェックリスト</strong>までを実務目線で整理します。なお、具体的な金額・料率・割合は店舗や提供会社で大きく異なるため本記事では示しません。実額は各社の見積もりや公式情報で必ずご確認ください。
          </p>

          {/* What you'll learn box */}
          <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">この記事でわかること</p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>・代行・コンサルの費用が「何で決まるか」の構造</li>
              <li>・料金体系の型（月額固定／成果報酬／スポット／コンサル伴走）の考え方</li>
              <li>・費用に含まれる範囲・含まれない範囲の見分け方</li>
              <li>・「安い・高い」だけで判断する落とし穴</li>
              <li>・費用対効果の見方と、見積もりで確認するチェックリスト</li>
            </ul>
          </div>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#drivers" className="hover:text-accent transition-colors">1. 代行・コンサルの費用は何で決まるか</a></li>
              <li><a href="#models" className="hover:text-accent transition-colors">2. 料金体系の型（考え方で理解する）</a></li>
              <li><a href="#scope" className="hover:text-accent transition-colors">3. 費用に「含まれる/含まれない」範囲</a></li>
              <li><a href="#pitfall" className="hover:text-accent transition-colors">4.「安い・高い」で判断する落とし穴</a></li>
              <li><a href="#roi" className="hover:text-accent transition-colors">5. 費用対効果の見方（何で元を取るか）</a></li>
              <li><a href="#checklist" className="hover:text-accent transition-colors">6. 見積もりで確認するチェックリスト</a></li>
              <li><a href="#know-how" className="hover:text-accent transition-colors">7. 当社が考える費用の「勘所」</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">8. よくある質問（FAQ）</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">9. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="drivers" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. 代行・コンサルの費用は何で決まるか
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、費用は「相場」で決まるのではなく、<strong className="text-navy-900">依頼する業務の範囲・量・難易度と、求める関与の深さ</strong>で決まります。同じ「楽天運営代行」という言葉でも、何をどこまで任せるかが違えば費用はまったく変わります。まずは費用を動かす要因を分解して見ます。
            </p>

            <ul className="space-y-3 mb-8">
              {[
                "業務範囲（商品ページ制作・受注・在庫・広告運用・分析・問い合わせ対応のどこまでを任せるか）",
                "作業量（商品点数・更新頻度・キャンペーン対応の多さ）",
                "難易度と専門性（広告運用や分析など、専門的な判断を要する業務が含まれるか）",
                "関与の深さ（手を動かす代行か、戦略を考える伴走型のコンサルか）",
                "成果へのコミットの仕方（成果に連動させるか、定額で安定させるか）",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <p className="text-gray-700 leading-relaxed mb-6">
              第一原理に立ち返ると、店舗が本当に知りたいのは「いくらか」ではなく「<strong className="text-navy-900">この費用を払うと、自分の店舗にとって何がどう良くなるのか</strong>」です。だからこそ、金額の比較に入る前に、まず「自店舗は何を・どこまで任せたいのか」を決めることが、費用判断の出発点になります。
            </p>
            <p className="text-gray-700 leading-relaxed">
              そもそも代行を使うべきか、どのタイプを選ぶかから整理したい場合は、<Link href="/blog/rakuten-ec-agency-comparison" className="text-accent font-medium underline">EC運営代行・楽天運営代行の選び方</Link>もあわせてご覧ください。
            </p>
          </section>

          {/* Section 2 */}
          <section id="models" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. 料金体系の型（考え方で理解する）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、料金体系は大きく<strong className="text-navy-900">4つの型</strong>に整理でき、それぞれ「向いている状況」と「注意点」が異なります。ここでは具体的な金額や料率ではなく、型ごとの考え方を理解することを目的にします。実際の金額・割合は各社で確認してください。
            </p>

            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※以下は型の「考え方」の整理です。同じ型でも会社によって含まれる範囲や条件は異なり、複数の型を組み合わせる場合もあります。具体的な金額・料率・条件は、必ず各社の見積もりや公式情報でご確認ください。
              </p>
            </div>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">料金体系の型</th>
                    <th className="px-4 py-3 text-left font-medium">考え方</th>
                    <th className="px-4 py-3 text-left font-medium">向いている状況・注意点</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["月額固定", "毎月定額で一定範囲の業務を任せる", "費用が読みやすい。範囲外の作業や成果連動は別途確認が必要"],
                    ["成果報酬", "成果に応じて費用が変動する", "成果と連動するが、「何を成果とするか」の定義を最初にそろえる必要がある"],
                    ["スポット", "特定の作業や期間だけ単発で依頼する", "必要なときだけ使える。継続的な改善や運用には向きにくい"],
                    ["コンサル伴走", "手を動かすより戦略・判断を一緒に考える", "自走力が育ちやすい。実作業を誰が担うかは別途整理が必要"],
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
              選ぶときの軸は「安いか」ではなく、<strong className="text-navy-900">自店舗の目的（読みやすさ・成果連動・単発・自走化のどれを重視するか）に型が合っているか</strong>です。型が目的に合っていないと、金額が妥当でも満足度は上がりません。
            </p>
          </section>

          {/* Section 3 */}
          <section id="scope" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. 費用に「含まれる/含まれない」範囲
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、費用比較でいちばん見落とされるのが<strong className="text-navy-900">「その金額に何が含まれ、何が含まれないか」</strong>です。同じ金額でも範囲が違えば、実質的なコストはまったく変わります。含まれる/含まれないがあいまいなまま契約すると、後から別途費用が積み上がりがちです。
            </p>

            <div className="grid gap-6 sm:grid-cols-2 mb-8">
              <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
                <p className="text-sm font-bold text-navy-900 mb-3">含まれていることが多い例</p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>・契約した範囲内の定常業務</li>
                  <li>・定例の打ち合わせや報告</li>
                  <li>・あらかじめ決めた更新・運用作業</li>
                </ul>
              </div>
              <div className="bg-gray-50 rounded-xl p-6">
                <p className="text-sm font-bold text-navy-900 mb-3">別途になりやすい例</p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>・撮影・大量のページ制作などの制作費</li>
                  <li>・広告の出稿費そのもの（運用費と別）</li>
                  <li>・範囲を超える臨時対応・スポット作業</li>
                </ul>
              </div>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              特に注意したいのは<strong className="text-navy-900">「広告の運用代行費」と「広告の出稿費（実際に広告に使うお金）」が別である</strong>ケースなど、同じ言葉でも会社ごとに線引きが違う点です。どこまでが提示金額に含まれるかは、必ず見積もり段階で文章として確認してください。
            </p>
            <p className="text-gray-700 leading-relaxed">
              範囲があいまいなまま「全部お任せ」にすると、費用が読めなくなるだけでなく、社内にノウハウも残りません。丸投げの失敗パターンは<Link href="/blog/rakuten-agency-marunage-failure" className="text-accent font-medium underline">楽天運営代行に「丸投げ」して失敗する典型パターンと回避法</Link>で詳しく整理しています。
            </p>
          </section>

          {/* Section 4 */}
          <section id="pitfall" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4.「安い・高い」で判断する落とし穴
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、金額の高低だけで選ぶと判断を誤ります。<strong className="text-navy-900">「安い」には安い理由が、「高い」には高い理由があり、見るべきはその理由</strong>です。代表的な落とし穴を3つ挙げます。
            </p>

            {[
              {
                num: "1",
                title: "「安い」の正体が範囲の狭さ・別途費用",
                body: "提示金額が安く見えても、含まれる業務範囲が狭かったり、必要な作業が別途費用だったりすると、合計では割高になることがあります。比べるべきは『最終的に同じことをやってもらった場合の総額』です。",
              },
              {
                num: "2",
                title: "成果の定義がないまま費用だけ比べる",
                body: "「何をもって成果とするか」を決めずに金額だけを比べると、安くても成果が出ない・高くても何が得られたか分からない、という事態になります。費用は必ず『何が・いつまでに・どうなるか』とセットで見ます。",
              },
              {
                num: "3",
                title: "丸投げ前提で費用を最小化しようとする",
                body: "手間を全部なくしたいと丸投げ前提で費用だけ抑えると、自社に判断もノウハウも残らず、結果として高くつくことがあります。費用を抑えることと、関与をゼロにすることは別問題です。",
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
                各社にはそれぞれの強み・前提があり、ここでは特定の会社の優劣を断じるものではありません。大切なのは<strong className="text-navy-900">「金額・範囲・成果定義を同じ土俵にそろえて比べる」</strong>こと。そろえて初めて、安い・高いが意味を持ちます。
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section id="roi" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. 費用対効果の見方（何で元を取るか）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、費用対効果は<strong className="text-navy-900">「払う費用」と「その費用で得られるもの」を同じ期間でそろえて比べる</strong>と判断できます。ここでは具体的な金額ではなく、自店舗の数字を当てはめて考えるための「手順」を示します。数値は各自の実数で置き換えてください。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">費用対効果を考える手順</h3>
            <div className="space-y-5 mb-8">
              {[
                {
                  num: "1",
                  title: "何を「効果」と数えるかを決める",
                  body: "売上の増加だけでなく、自社で割いていた作業時間の削減、判断の質の向上なども効果に含めるかを最初に決めます。数える対象を決めないと、効果は過小評価されがちです。",
                },
                {
                  num: "2",
                  title: "効果を見る期間をそろえる",
                  body: "費用は月ごとに発生しても、効果が出るまでには時間がかかることがあります。『いつまでに何を見て判断するか』の期間を決め、費用と効果を同じ期間で比べます。",
                },
                {
                  num: "3",
                  title: "自社の手間がどれだけ減るかを足す",
                  body: "外注で空いた時間で、自社が他の価値ある仕事に回せるなら、それも効果です。費用対効果は『お金』だけでなく『時間と集中』でも測ります。",
                },
                {
                  num: "4",
                  title: "ノウハウが残るかを最後に確認する",
                  body: "同じ費用でも、契約終了後に自社へ知見が残るかどうかで、長期の費用対効果は大きく変わります。残る関係かどうかを、最後の判断材料に加えます。",
                },
              ].map((item) => (
                <div key={item.num} className="flex gap-4">
                  <span className="bg-accent text-white text-sm font-bold w-7 h-7 rounded-full flex items-center justify-center shrink-0">{item.num}</span>
                  <div>
                    <p className="text-base font-bold text-navy-900 mb-1">{item.title}</p>
                    <p className="text-gray-700 leading-relaxed">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-gray-700 leading-relaxed">
              「外注しても社内に何も残らない」と感じている場合は、費用対効果の長期の差はここに表れます。残る関係の作り方は<Link href="/blog/rakuten-outsourcing-knowledge-retention" className="text-accent font-medium underline">楽天運営を外注しても「ノウハウが社内に残らない」問題と、その解き方</Link>をご覧ください。
            </p>
          </section>

          {/* Section 6 */}
          <section id="checklist" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. 見積もりで確認するチェックリスト
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、見積もりは<strong className="text-navy-900">金額だけでなく「範囲・成果定義・別途費用・契約条件」までそろえて比べる</strong>と、後悔のない判断ができます。次の項目を、各社に同じ質問として確認してください。
            </p>

            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <p className="text-sm font-bold text-navy-900 mb-4">見積もり確認チェックリスト</p>
              <ul className="space-y-3 text-sm text-gray-700">
                {[
                  "提示金額に含まれる業務範囲はどこまでか（含まれない作業は何か）",
                  "別途費用が発生するケースは何か（制作費・広告出稿費・スポット対応など）",
                  "料金体系の型は何か（月額固定／成果報酬／スポット／コンサル伴走）",
                  "成果報酬の場合、「成果」の定義は何か・どう測るか",
                  "最低契約期間・解約条件・更新の条件はどうなっているか",
                  "報告の頻度と内容（何を・どのくらいの頻度で共有してもらえるか）",
                  "担当体制（誰が担当か・連絡手段・対応の範囲）",
                  "契約終了後、データやノウハウは自社に残るか",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-accent font-bold shrink-0">☐</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-gray-700 leading-relaxed">
              ポイントは、<strong className="text-navy-900">同じ質問を全社に投げて、回答を横に並べて比べる</strong>ことです。金額だけの表ではなく、この8項目を列にした比較表を作ると、見た目の安さに惑わされず、実質で判断できます。
            </p>
          </section>

          {/* Section 7 / Original */}
          <section id="know-how" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. 当社が考える費用の「勘所」
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここからは一般論ではなく、当社が費用とお付き合いの設計で実際に大切にしている、<strong className="text-navy-900">費用の「勘所」（定性的な考え方）</strong>です。具体的な金額や料率は店舗ごとに異なるため示しませんが、考え方は普遍的にお役立ていただけます。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">当社が大切にしている費用の考え方</h3>
            {[
              {
                num: "1",
                title: "「範囲と成果」を金額より先にそろえる",
                body: "当社はまず、何を・どこまで・どうなったら成果と呼ぶかをそろえてから費用の話をします。範囲と成果が曖昧なままの金額は、後で必ず認識のずれを生むからです。費用は『約束した範囲と成果』の裏返しだと考えています。",
              },
              {
                num: "2",
                title: "丸投げではなく「残る関係」を前提にする",
                body: "費用を払って終わり、ではなく、店舗側に判断とノウハウが残ることを当社は重視します。短期の作業代行で終わらせず、自走できる状態に近づけるほうが、長い目で見た費用対効果が高いと考えるからです。",
              },
              {
                num: "3",
                title: "削れる工程を一緒に探す",
                body: "当社は『そもそもこの作業は必要か』をお客様と一緒に問い直します。やらなくてよい工程を残したまま費用を払うのは、双方にとって無駄だからです。費用を増やす前に、まず削れないかを考えるのが基本姿勢です。",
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
              この「範囲と成果を先にそろえ、残る関係を前提に、削れる工程を一緒に探す」という考え方は、結果として<strong className="text-navy-900">払う費用に対して得られるものを最大化する</strong>ことにつながると、当社は考えています。費用は安ければよいのでも、多く払えば安心なのでもなく、目的に合っているかがすべてです。
            </p>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※ここで紹介しているのは当社の「考え方」であり、具体的な料金や個別の条件は含みません。実際のご提案は店舗ごとの状況をうかがって行います。費用や範囲の設計から一緒に考えた事例は、<Link href="/cases" className="text-accent font-medium underline">導入事例</Link>をご覧ください。
              </p>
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
                  q: "楽天運営代行の費用相場はいくらくらいですか？",
                  a: "費用は依頼する業務範囲・店舗の規模・料金体系によって大きく変わるため、一律の相場で語ることはおすすめしません。具体的な金額や料率は各社の見積もりや公式情報で必ずご確認ください。本記事では金額そのものより、費用が「何で決まるか」と「費用対効果をどう見るか」を整理しています。同じ呼び方の代行でも含まれる範囲が違うため、金額だけの比較は誤解のもとになります。",
                },
                {
                  q: "月額固定と成果報酬では、どちらが得ですか？",
                  a: "どちらが得かは一概には言えず、店舗の状況と「何を成果と定義するか」で変わります。月額固定は費用が読みやすい一方で成果と連動しにくく、成果報酬は連動する代わりに成果の定義が曖昧だと認識のずれが起きやすくなります。料金体系の型ごとの考え方を理解し、自店舗の目的に合うかで選ぶのが現実的です。料率や金額は各社で確認してください。",
                },
                {
                  q: "見積もりで「安い」会社を選んでも大丈夫ですか？",
                  a: "金額の安さだけで選ぶのは危険です。安く見える見積もりは、含まれる業務範囲が狭い、別途費用が後から発生する、成果の定義が曖昧、といった理由のことがあります。逆に高ければ良いわけでもありません。大切なのは「その費用で何がどこまで含まれるか」「成果をどう定義するか」を見積もり段階でそろえて比べることです。本記事の見積もりチェックリストをご活用ください。",
                },
                {
                  q: "費用対効果はどう計算すればいいですか？",
                  a: "費用対効果は「代行に払う費用」と「その費用で増える成果」を同じ期間でそろえて比べるのが基本です。本記事では、何を成果として数えるか、いつまでに見るか、自社の手間がどれだけ減るかまで含めて考える手順を示しています。なお具体的な金額は店舗ごとに異なるため、ここでは数値ではなく『どう考えるか』の枠組みをご紹介します。試算の前提は自店舗の数字で置き換えてください。",
                },
                {
                  q: "費用を抑えつつ成果を出すには、どう依頼すればいいですか？",
                  a: "費用を抑える近道は「丸投げにしない」ことと「範囲と成果定義を最初にそろえる」ことです。何でも頼めば費用は膨らみ、丸投げはノウハウも残りません。自社で持つ部分と任せる部分を分け、成果の定義と確認の頻度を決めてから依頼すると、無駄な費用が減り、効果も追いやすくなります。当社の費用の考え方の勘所は本記事の独自セクションで紹介しています。",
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
              楽天運営代行・コンサルの費用は、一律の相場では決まりません。鉄則は<strong className="text-navy-900">「費用は範囲と料金体系の型で決まり、判断すべきは金額ではなく費用対効果」</strong>ということです。料金体系の型を考え方で理解し、含まれる/含まれない範囲をそろえ、安い・高いの裏にある理由を見る。そのうえで、効果と費用を同じ期間でそろえ、見積もりチェックリストで横並びに比べれば、後悔のない判断ができます。金額の安さではなく、目的に合っているかで選んでください。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "費用は何で決まるか",
                    value: "相場ではなく範囲・量・難易度・関与の深さで決まる",
                  },
                  {
                    label: "料金体系の型",
                    value: "月額固定／成果報酬／スポット／コンサル伴走を目的で選ぶ",
                  },
                  {
                    label: "範囲の確認",
                    value: "含まれる/含まれないをそろえて初めて比較できる",
                  },
                  {
                    label: "安い・高いの落とし穴",
                    value: "金額の裏にある範囲・成果定義の差を見る",
                  },
                  {
                    label: "費用対効果",
                    value: "費用と効果を同じ期間でそろえ、時間と残る知見も足す",
                  },
                  {
                    label: "見積もりは横並びで",
                    value: "同じ8項目を全社に質問し、比較表で判断する",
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
              <p className="text-lg font-bold mb-3">費用が見合うか、範囲と成果から一緒に整理しませんか？</p>
              <p className="text-sm text-gray-300 leading-relaxed mb-6">
                何を・どこまで任せ、何をもって成果とするかを店舗の状況に合わせて整理し、費用対効果の見える形でご提案します。まずはお気軽にご相談ください。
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
                  slug: "rakuten-ec-agency-comparison",
                  title: "EC運営代行・楽天運営代行の選び方｜タイプ別の比較と失敗しない選定基準",
                },
                {
                  slug: "rakuten-agency-marunage-failure",
                  title: "楽天運営代行に「丸投げ」して失敗する典型パターンと回避法｜発注前チェックリスト付き",
                },
                {
                  slug: "rakuten-outsourcing-knowledge-retention",
                  title: "楽天運営を外注しても「ノウハウが社内に残らない」問題と、その解き方｜外注卒業・自走できる関係の作り方",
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
