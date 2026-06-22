import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "EC運営代行・楽天運営代行の選び方｜タイプ別の比較と失敗しない選定基準",
  description:
    "EC運営代行・楽天運営代行の選び方を解説。総合代行型／特化型／作業代行型／コンサル伴走型のタイプ別の特徴をフラットに比較し、料金体系の見方、失敗しない選定チェックリスト、丸投げ代行が向く会社・自走支援が向く会社の見分け方までまとめます。",
  keywords: [
    "EC 運営代行 比較",
    "楽天 運営代行 選び方",
    "EC 運営代行 選び方",
    "楽天 コンサル 選び方",
    "EC 運営代行 料金",
    "楽天 運営代行 おすすめ",
  ],
  openGraph: {
    title: "EC運営代行・楽天運営代行の選び方｜タイプ別の比較と失敗しない選定基準",
    description:
      "EC運営代行・楽天運営代行の選び方を解説。代行のタイプ別の特徴、料金体系の見方、失敗しない選定チェックリスト、丸投げ代行が向く会社と自走支援が向く会社の見分け方までまとめます。",
    type: "article",
    publishedTime: "2026-04-16",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "EC運営代行・楽天運営代行の選び方｜タイプ別の比較と失敗しない選定基準",
  datePublished: "2026-04-16",
  dateModified: "2026-04-16",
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
    "EC運営代行・楽天運営代行の選び方を解説。総合代行型／特化型／作業代行型／コンサル伴走型のタイプ別の特徴をフラットに比較し、料金体系の見方、失敗しない選定チェックリスト、丸投げ代行が向く会社・自走支援が向く会社の見分け方までまとめます。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/rakuten-ec-agency-comparison",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "EC運営代行・楽天運営代行を選ぶとき、最初に決めるべきことは何ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "会社を比較する前に、まず「丸ごと任せたいのか（丸投げ）」「ノウハウを社内に残して自走したいのか（自走）」という自社の目的を決めてください。目的が違えば、向いている代行のタイプも、見るべき選定基準もまったく変わります。目的が曖昧なまま会社を比べると、提案のうまさだけで選んでしまいがちです。",
      },
    },
    {
      "@type": "Question",
      name: "EC運営代行にはどんなタイプがありますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "大きく分けて、運営をまとめて引き受ける総合代行型、特定領域だけを担う特化型、決められた作業を巻き取る作業代行型、社内に伴走して判断を支援するコンサル伴走型の4タイプがあります。どれが優れているという話ではなく、自社の目的・社内体制によって相性が変わります。",
      },
    },
    {
      "@type": "Question",
      name: "料金体系はどう見ればいいですか？月額固定と成果報酬のどちらが良いですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "料金体系には月額固定・成果報酬・スポットなどの型があり、どれが良いかは一概には言えません。重要なのは「料金の安さ」ではなく「その料金に何の作業・どこまでの責任が含まれるか」が契約書で明確かどうかです。成果報酬は成果の定義（何をもって成果とするか）が曖昧だとトラブルのもとになるため、定義の明確さを必ず確認してください。",
      },
    },
    {
      "@type": "Question",
      name: "運営代行を使うと、社内にノウハウが残らないのではと心配です。",
      acceptedAnswer: {
        "@type": "Answer",
        text: "それはタイプ選び次第です。丸投げ前提の総合代行は手間が減る反面、運営の判断が外部に集約され、社内にノウハウが残りにくい構造になりがちです。社内に知見を残したい場合は、レポートで判断の根拠まで共有されるか、作業手順が社内に蓄積される仕組みがあるかを選定時に確認してください。",
      },
    },
    {
      "@type": "Question",
      name: "どんな会社が「丸投げ代行」に向き、どんな会社が「自走支援」に向きますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "EC運営に人を割けず、当面は売上の維持・運用の安定を最優先したい会社は丸投げ型の総合代行が向きます。一方、将来は社内で運営できるようになりたい・ノウハウを資産として残したい会社は、伴走しながら社内に型を残す自走支援が向きます。当社は後者を得意としており、丸投げで楽をしたい場合は他の選択肢のほうが合うこともあります。",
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
              運営代行・パートナー選び
            </span>
            <time dateTime="2026-04-16" className="text-gray-400">
              2026.04.16
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            EC運営代行・楽天運営代行の選び方｜
            <br className="hidden md:inline" />
            タイプ別の比較と、失敗しない選定基準
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            EC運営代行や楽天運営代行を探すとき、多くの人がいきなり「どの会社が良いか」を比べ始めます。けれど、本当に先に決めるべきは会社ではなく、<strong className="text-navy-900">自社が代行に何を求めるのか（目的）</strong>です。目的が決まっていないと、提案のうまさや料金の安さだけで選んでしまい、契約後に「思っていたのと違う」となりがちです。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            本記事では、特定の会社を順位付けして比べるのではなく、<strong className="text-navy-900">代行の「タイプ別」の特徴、料金体系の見方、失敗しない選定チェックリスト、そして自社にどのタイプが向くか</strong>を、楽天運営支援の現場目線でフラットに整理します。最後に、当社（ナレッジブリッジ）が向くケース・向かないケースも正直にお伝えします。
          </p>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#before" className="hover:text-accent transition-colors">1. 代行・コンサルに頼む前に決めるべきこと</a></li>
              <li><a href="#types" className="hover:text-accent transition-colors">2. 代行のタイプ別の特徴（4つの型を比較）</a></li>
              <li><a href="#pricing" className="hover:text-accent transition-colors">3. 料金体系の見方（固定・成果報酬・スポット）</a></li>
              <li><a href="#checklist" className="hover:text-accent transition-colors">4. 失敗しない選定チェックリスト</a></li>
              <li><a href="#fit" className="hover:text-accent transition-colors">5. 丸投げ代行が向く会社・自走支援が向く会社</a></li>
              <li><a href="#our-stance" className="hover:text-accent transition-colors">6. 当社が向くケース・向かないケース（正直に）</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">7. よくある質問（FAQ）</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">8. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="before" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. 代行・コンサルに頼む前に決めるべきこと
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論から言うと、会社を比較する前に決めるべきは<strong className="text-navy-900">「丸投げしたいのか、自走したいのか」</strong>という自社の目的です。ここが定まらないまま比較を始めると、判断の軸がないため、提案のうまさや料金で流されてしまいます。
            </p>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">最初の分かれ道 ＝ ①運営をまるごと任せたい（丸投げ）か、②ノウハウを社内に残して将来は自走したいか</strong>
              </p>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              「丸投げ」は、人を割けない・とにかく運用を安定させたいときに有効です。一方で「自走」は、将来的に社内で運営できる状態を目指し、ノウハウを資産として残したいときに向きます。<strong className="text-navy-900">どちらが優れているという話ではなく、自社のフェーズと体制で選ぶもの</strong>です。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              第一原理に立ち返ると、代行を使う目的は「外注すること」そのものではなく、<strong className="text-navy-900">人手・時間・知見のどれが足りないのかを補うこと</strong>です。足りないものが「手」なら作業を出せばよく、「判断の知見」ならコンサル的な伴走が要ります。まず自社に足りないものを一つに絞ると、選ぶべきタイプが自然に決まります。
            </p>
            <p className="text-gray-700 leading-relaxed">
              なお、そもそも社内の業務が整理されていないまま外注すると、何をどこまで任せるかが曖昧になりがちです。任せる範囲を切り出す前提として、<Link href="/blog/ec-standardization-guide" className="text-accent font-medium underline">EC運用ルールの標準化</Link>の観点もあわせてご覧ください。
            </p>
          </section>

          {/* Section 2 */}
          <section id="types" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. 代行のタイプ別の特徴（4つの型を比較）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              EC運営代行・楽天運営代行は、提供スタイルで大きく4つの型に分けられます。ここでは特定の会社ではなく、<strong className="text-navy-900">一般的な「型」として</strong>特徴を並べます。自社の目的（前章）と突き合わせて読んでください。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">型</th>
                    <th className="px-4 py-3 text-left font-medium">向いている目的</th>
                    <th className="px-4 py-3 text-left font-medium">注意したい点</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["総合代行型（丸ごと運営）", "人を割けず、運営をまるごと任せたい", "判断が外部に集約され、社内にノウハウが残りにくい"],
                    ["特化型（広告・ページ等を専門に）", "特定領域だけ強化したい", "全体最適は自社で担う必要がある"],
                    ["作業代行型（決まった作業を巻き取り）", "定型作業の手が足りない", "戦略や改善の判断は含まれないことが多い"],
                    ["コンサル伴走型（判断を支援・自走を育てる）", "社内に知見を残し将来は自走したい", "社内の関与時間がある程度必要になる"],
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

            <h3 className="text-lg font-bold text-navy-900 mb-4">1. 総合代行型（運営をまるごと引き受ける）</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              商品登録・受注・広告・ページ・レビュー対応まで、運営の広い範囲をまとめて引き受ける型です。社内の手が空くのが最大の利点ですが、運営の判断が外部に集約されるため、<strong className="text-navy-900">契約を続ける限り運営力が社内に残りにくい</strong>傾向があります。「楽になる」のと「自社が運営できるようになる」は別物だと意識して選ぶ型です。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">2. 特化型（広告・ページ制作など領域を絞る）</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              広告運用、ページ制作、SEO対策など、<strong className="text-navy-900">特定の領域だけを専門に担う</strong>型です。弱い部分をピンポイントで補強できますが、店舗全体をどう伸ばすかという全体最適の判断は、基本的に自社側に残ります。社内に司令塔がいる店舗と相性が良い型です。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">3. 作業代行型（決まった作業を巻き取る）</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              商品登録やバナー差し替えなど、<strong className="text-navy-900">手順が決まった定型作業を巻き取る</strong>型です。手が足りないだけのときには効率的ですが、「どう改善するか」「次に何をするか」という戦略・判断は含まれないことが多いため、改善のドライバーは自社で持つ必要があります。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">4. コンサル伴走型（判断を支援し、自走を育てる）</h3>
            <p className="text-gray-700 leading-relaxed">
              施策の代行ではなく、<strong className="text-navy-900">「何をなぜやるか」の判断を社内と一緒に作り、運営の型を社内に残す</strong>ことを重視する型です。社内の関与時間がある程度必要になる代わりに、知見が資産として蓄積されます。当社の立ち位置はここに近く、丸投げ代行ではなく「ノウハウを社内に残して自走させる卒業型支援」を基本にしています。AIと人の役割分担で運営を回す進め方は、<Link href="/blog/rakuten-ai-insourcing" className="text-accent font-medium underline">楽天運営のAI内製化</Link>もあわせてご覧ください。
            </p>
          </section>

          {/* Section 3 */}
          <section id="pricing" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. 料金体系の見方（固定・成果報酬・スポット）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、料金で見るべきは<strong className="text-navy-900">「安いかどうか」ではなく「その料金に何が含まれ、どこまで責任を持つかが明確か」</strong>です。同じ金額でも、含まれる作業範囲がまったく違うことは珍しくありません。代表的な3つの型と注意点を整理します。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">料金の型</th>
                    <th className="px-4 py-3 text-left font-medium">向いている状況</th>
                    <th className="px-4 py-3 text-left font-medium">注意したい点</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["月額固定型", "業務範囲を継続的に任せたい", "範囲外の作業が別料金か、稼働の中身が見えるか"],
                    ["成果報酬型", "成果に連動させたい", "「成果の定義」が契約書で明確かどうか"],
                    ["スポット型（都度依頼）", "特定の作業だけ単発で頼みたい", "継続的な改善や全体最適は含まれない"],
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

            <h3 className="text-lg font-bold text-navy-900 mb-4">月額固定型</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              毎月一定額で、決められた範囲の業務を継続的に任せる型です。予算が読みやすい反面、<strong className="text-navy-900">「どこからが範囲外で追加料金になるのか」「月の稼働の中身が見えるか」</strong>が曖昧だと、割高に感じたり、期待した動きが出なかったりします。範囲と稼働の可視化を契約前に確認します。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">成果報酬型</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              売上などの成果に応じて費用が変動する型です。一見フェアに見えますが、最大の論点は<strong className="text-navy-900">「何をもって成果とするか」の定義</strong>です。外部要因で伸びた分まで報酬対象になっていないか、定義が契約書に具体的に書かれているかを必ず確認してください。定義が曖昧な成果報酬は、後のトラブルの典型です。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">スポット型（都度依頼）</h3>
            <p className="text-gray-700 leading-relaxed">
              必要なときに必要な作業だけを単発で依頼する型です。コストを抑えやすい一方、<strong className="text-navy-900">継続的な改善や店舗全体の最適化は含まれない</strong>ため、改善の主導権は自社で握る前提になります。「手だけ借りたい」用途に向く型です。
            </p>
          </section>

          {/* Section 4 */}
          <section id="checklist" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. 失敗しない選定チェックリスト
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、タイプと料金の型を理解したら、最後は<strong className="text-navy-900">「契約後に揉めやすいポイント」を事前に潰す</strong>だけです。次のチェックリストを、提案を受ける各社に同じ質問として投げると、横並びで判断できます。
            </p>

            <ul className="space-y-3 mb-8">
              {[
                "成果の定義が明確か（何をもって成果・完了とするかが、こちらの言葉で説明されるか）",
                "レポートで「判断の根拠」まで共有されるか（数字の羅列だけでなく、なぜその施策かが分かるか）",
                "ノウハウが社内に残る仕組みがあるか（手順・判断基準が社内に蓄積される設計か）",
                "契約期間と解約条件が妥当か（最低契約期間・違約金・引き継ぎの条件が明確か）",
                "実際の担当者の質と体制が分かるか（窓口と実務担当が誰で、どのくらい関わるか）",
                "業務範囲の境界が明確か（どこまでが料金内で、どこからが追加かが線引きされているか）",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                特に効くのは<strong className="text-navy-900">「ノウハウが社内に残るか」</strong>の一問です。ここを濁す相手は、契約を続けてもらうことが前提になりがちです。自走を目指すなら、判断の根拠まで開示し、手順を社内に残す設計かどうかを軸に選んでください。
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section id="fit" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. 丸投げ代行が向く会社・自走支援が向く会社
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              ここからは一般論として、<strong className="text-navy-900">「総合丸投げ代行」に向く会社</strong>と<strong className="text-navy-900">「自走支援（卒業型）」に向く会社</strong>を、正直に分けて整理します。誇張なく、向き不向きをそのまま書きます。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">総合丸投げ代行が向く会社</h3>
            <ul className="space-y-3 mb-8">
              {[
                "EC運営に人を割けず、当面は社内に運営力を持たなくてよいと割り切れる",
                "売上の維持・運用の安定を最優先したい（自社で伸ばす意欲は今は高くない）",
                "本業が別にあり、ECは外部に任せて手離れさせたい",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="text-lg font-bold text-navy-900 mb-4">自走支援（卒業型）が向く会社</h3>
            <ul className="space-y-3 mb-8">
              {[
                "将来は社内でEC運営を回せるようになりたい（外注を永続させたくない）",
                "ノウハウを資産として社内に残し、担当者を育てたい",
                "外部に任せきりだと判断の理由が分からず不安、という感覚がある",
                "運営に一定の時間を割ける、または割ける体制を作る意思がある",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                注意したいのは、<strong className="text-navy-900">「丸投げで楽になりたい」と「自走できるようになりたい」を同時に満たす型は基本的にない</strong>ということです。丸投げは手間が減る代わりに運営力が外に出ます。自走支援は知見が残る代わりに社内の関与が要ります。どちらを優先するかを先に決めるのが、失敗しない選び方の核心です。
              </p>
            </div>
          </section>

          {/* Section 6 */}
          <section id="our-stance" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. 当社が向くケース・向かないケース（正直に）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここからは一般論ではなく、当社（ナレッジブリッジ）の立ち位置を正直にお伝えします。当社は<strong className="text-navy-900">丸投げ代行ではなく、ノウハウを社内に残して自走させる「卒業型」の伴走支援</strong>を基本にしています。だからこそ、合う会社・合わない会社がはっきり分かれます。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">当社が向くケース</h3>
            {[
              {
                num: "1",
                title: "社内に運営力・ノウハウを残したい",
                body: "施策を代行するだけでなく、「なぜその判断をしたか」を共有し、手順や判断基準を社内に残すことを重視しています。将来は自社で回せる状態を一緒に目指せます。",
              },
              {
                num: "2",
                title: "判断の根拠まで一緒に理解しながら進めたい",
                body: "数字の報告だけでなく、改善仮説や打ち手の理由を開示します。任せきりではなく、納得しながら運営したい会社と相性が良いです。",
              },
              {
                num: "3",
                title: "運営に関わる時間を一定確保できる",
                body: "自走を育てる以上、社内の関与がゼロでは成り立ちません。少しずつでも社内が運営に関わる前提を共有できる会社に向いています。",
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

            <h3 className="text-lg font-bold text-navy-900 mb-4">当社が向かないケース（正直に）</h3>
            <ul className="space-y-3 mb-8">
              {[
                "とにかく全部丸投げして、社内は一切関わりたくない（手離れだけが目的）",
                "ノウハウが社内に残るかどうかには関心がなく、運用の代行だけ欲しい",
                "短期の成果だけを保証してほしい（成果保証を求めている）",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※完全な丸投げを望む場合は、総合代行型のほうが合うことを正直にお伝えしています。当社は「楽をさせる」よりも「自社で運営できるようになる」ことに価値を置いているため、目的が合わないと双方にとって遠回りになるからです。実際の支援の進め方や考え方は、<Link href="/cases" className="text-accent font-medium underline">導入事例</Link>もご覧ください。
              </p>
            </div>
          </section>

          {/* Section 7 / FAQ */}
          <section id="faq" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. よくある質問（FAQ）
            </h2>

            <div className="space-y-4">
              {[
                {
                  q: "EC運営代行・楽天運営代行を選ぶとき、最初に決めるべきことは何ですか？",
                  a: "会社を比較する前に、まず「丸ごと任せたいのか（丸投げ）」「ノウハウを社内に残して自走したいのか（自走）」という自社の目的を決めてください。目的が違えば、向いている代行のタイプも、見るべき選定基準もまったく変わります。目的が曖昧なまま会社を比べると、提案のうまさだけで選んでしまいがちです。",
                },
                {
                  q: "EC運営代行にはどんなタイプがありますか？",
                  a: "大きく分けて、運営をまとめて引き受ける総合代行型、特定領域だけを担う特化型、決められた作業を巻き取る作業代行型、社内に伴走して判断を支援するコンサル伴走型の4タイプがあります。どれが優れているという話ではなく、自社の目的・社内体制によって相性が変わります。",
                },
                {
                  q: "料金体系はどう見ればいいですか？月額固定と成果報酬のどちらが良いですか？",
                  a: "料金体系には月額固定・成果報酬・スポットなどの型があり、どれが良いかは一概には言えません。重要なのは「料金の安さ」ではなく「その料金に何の作業・どこまでの責任が含まれるか」が契約書で明確かどうかです。成果報酬は成果の定義（何をもって成果とするか）が曖昧だとトラブルのもとになるため、定義の明確さを必ず確認してください。",
                },
                {
                  q: "運営代行を使うと、社内にノウハウが残らないのではと心配です。",
                  a: "それはタイプ選び次第です。丸投げ前提の総合代行は手間が減る反面、運営の判断が外部に集約され、社内にノウハウが残りにくい構造になりがちです。社内に知見を残したい場合は、レポートで判断の根拠まで共有されるか、作業手順が社内に蓄積される仕組みがあるかを選定時に確認してください。",
                },
                {
                  q: "どんな会社が「丸投げ代行」に向き、どんな会社が「自走支援」に向きますか？",
                  a: "EC運営に人を割けず、当面は売上の維持・運用の安定を最優先したい会社は丸投げ型の総合代行が向きます。一方、将来は社内で運営できるようになりたい・ノウハウを資産として残したい会社は、伴走しながら社内に型を残す自走支援が向きます。当社は後者を得意としており、丸投げで楽をしたい場合は他の選択肢のほうが合うこともあります。",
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
              EC運営代行・楽天運営代行の選び方の核心は、<strong className="text-navy-900">「会社を比べる前に、自社の目的（丸投げか自走か）を決める」</strong>ことです。目的が決まれば、向いているタイプ（総合代行・特化・作業代行・コンサル伴走）が絞れ、料金体系は「安さ」ではなく「範囲と責任の明確さ」で見られるようになります。最後はチェックリストで契約後に揉めやすい点を潰せば、提案のうまさに流されずに選べます。当社は「自走させる卒業型」を基本としており、完全な丸投げを望む場合は別の選択肢が合うことも正直にお伝えしています。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "最初に決めること",
                    value: "会社ではなく自社の目的（丸投げか／自走か）を先に決める",
                  },
                  {
                    label: "代行のタイプ",
                    value: "総合代行・特化・作業代行・コンサル伴走の4型で相性を見る",
                  },
                  {
                    label: "料金の見方",
                    value: "安さではなく、範囲と責任が契約書で明確かで判断する",
                  },
                  {
                    label: "選定チェック",
                    value: "成果の定義・レポートの根拠・ノウハウが残るか・契約条件・担当者",
                  },
                  {
                    label: "向き不向き",
                    value: "手離れ優先なら丸投げ、知見を残したいなら自走支援",
                  },
                  {
                    label: "当社の立ち位置",
                    value: "丸投げ代行ではなく、社内に型を残す卒業型の伴走支援",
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
                  title: "楽天運営のAI内製化｜外注に頼らず社内で運営力を育てる進め方",
                },
                {
                  slug: "ec-standardization-guide",
                  title: "EC運用ルールを標準化するには？属人化を防ぐ仕組みの作り方",
                },
                {
                  slug: "rakuten-sales-drop-causes",
                  title: "楽天で売上が急に下がった原因の特定手順｜まず見る順番と切り分けチェックフロー",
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
