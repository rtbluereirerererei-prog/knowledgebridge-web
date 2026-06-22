import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "楽天運用を任せられる人がいない・採用しても育たないときの打ち手｜採用・外注・AI内製化の選び方",
  description:
    "楽天運用を任せられる人材がいない、採用しても育たないという悩みの打ち手を解説。なぜ難しいのかの構造、採用・外注・内製化＋AIの3択比較、求める役割の分解と育成・SOPの作り方、外注の使い方、属人化を減らす設計、自社に合う選び方のチェックまで実務目線でまとめます。",
  keywords: [
    "楽天 運営 人材 いない",
    "楽天 担当者 採用 育たない",
    "楽天 運用 任せられる人がいない",
    "楽天 EC 人材 採用",
    "楽天 運営 属人化",
    "楽天 担当者 育成",
  ],
  openGraph: {
    title:
      "楽天運用を任せられる人がいない・採用しても育たないときの打ち手｜採用・外注・AI内製化の選び方",
    description:
      "楽天運用の人材がいない・育たない悩みの打ち手を解説。採用・外注・内製化＋AIの3択比較、役割の分解と育成・SOPの作り方、外注の使い方、属人化を減らす設計、自社に合う選び方まで実務目線でまとめます。",
    type: "article",
    publishedTime: "2026-05-03",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://knowledge-bridge.co.jp/blog/rakuten-no-staff",
  headline:
    "楽天運用を任せられる人がいない・採用しても育たないときの打ち手｜採用・外注・AI内製化の選び方",
  datePublished: "2026-05-03",
  dateModified: "2026-05-03",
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
    "楽天運用を任せられる人材がいない、採用しても育たないという悩みの打ち手を解説。なぜ難しいのかの構造、採用・外注・内製化＋AIの3択比較、求める役割の分解と育成・SOPの作り方、外注の使い方、属人化を減らす設計、自社に合う選び方のチェックまでまとめます。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/rakuten-no-staff",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "楽天運用を任せられる人がいません。まず何から考えればよいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "「人を採る」ことから考えるのではなく、まず楽天運用の業務を「広告・ページ・受注・CRM・分析」などの役割に分解し、どの役割が不足しているのかを特定してください。不足している役割が分かって初めて、採用・外注・AIと仕組みでの内製化のどれが合うかを判断できます。一人ですべてをこなせる人材を探すのは難易度が高く、役割を分けて埋める発想のほうが現実的です。",
      },
    },
    {
      "@type": "Question",
      name: "楽天の担当者を採用しても育たないのはなぜですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "楽天運用は広告・ページ作り・受注処理・CRM・数値分析と専門範囲が広く、求める役割があいまいなまま採用すると、何を習得すればよいかが本人にも分からず育ちにくくなります。また、運用手順が担当者の頭の中にしかなく、教える側に教材（SOP）がないと、再現性のある育成ができません。役割の明確化と手順の文書化が、育成が回るかどうかの分かれ目になります。",
      },
    },
    {
      "@type": "Question",
      name: "採用・外注・内製化＋AIのどれを選べばよいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "一概には決まらず、不足している役割・社内に残したいノウハウ・かけられる固定費によって変わります。判断としては、自社の核にしたい業務（戦略・商品理解・顧客対応など）は社内に残し、定型作業や専門性が高く採用が難しい領域は外注やAI・仕組みで補う、という切り分けが基本です。本記事の判断チェックで、自社がどれに寄せるべきかを整理できます。",
      },
    },
    {
      "@type": "Question",
      name: "外注に任せると、社内にノウハウが残らないのが不安です。",
      acceptedAnswer: {
        "@type": "Answer",
        text: "外注を「任せきり」にすると、運用の判断基準やノウハウが外部にたまり、契約が切れた瞬間に運用が止まるリスクがあります。これを避けるには、施策の意図と結果を社内で記録に残す、定例で何をなぜ変えたかを共有してもらう、手順をSOPとして自社側にも蓄積する、といった「ノウハウを残す前提の外注設計」が必要です。",
      },
    },
    {
      "@type": "Question",
      name: "少人数のままで楽天運用を回す方法はありますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "あります。鍵は属人化を減らすことです。業務を手順（SOP）として文書化し、定型作業はテンプレートやAIに下書きさせて人が確認・確定する形にすると、一人あたりが見られる範囲が広がります。人を増やす前に「無くせる工程・テンプレ化できる工程」を削ぎ落とすことで、少人数でも回る設計に近づきます。",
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
              組織・体制づくり
            </span>
            <time dateTime="2026-05-03" className="text-gray-400">
              2026.05.03
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            楽天運用を「任せられる人がいない」「採用しても育たない」とき
            <br className="hidden md:inline" />
            ── 採用・外注・AI内製化の打ち手と選び方
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            楽天運用を任せられる人がいない、採用しても育たない。その打ち手は「とにかく人を探す」ことではなく、<strong className="text-navy-900">業務を役割に分解し、不足している役割を採用・外注・AIと仕組みのどれで埋めるかを決めること</strong>です。一人ですべてをこなせる人材は希少で、探し続けるほど運用は止まります。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            本記事では、なぜ楽天運用の人材は採用・育成が難しいのかという構造から、<strong className="text-navy-900">3つの選択肢（採用／外注／内製化＋AI）の比較、求める役割の分解と育成・SOPの作り方、外注でノウハウを残す方法、属人化を減らす設計、自社に合う選び方のチェック</strong>までを、楽天運営支援の現場目線で整理します。
          </p>

          {/* What you'll learn box */}
          <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">この記事でわかること</p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>・楽天運用の人材が採用・育成しにくい構造的な理由</li>
              <li>・採用／外注／内製化＋AIの3択を比較する判断軸</li>
              <li>・求める役割の分解と、育成が回るSOPの作り方（手順）</li>
              <li>・外注を「任せきり」にせずノウハウを残す方法</li>
              <li>・少人数で回すための属人化を減らす設計と、自社に合う選び方チェック</li>
            </ul>
          </div>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#why-hard" className="hover:text-accent transition-colors">1. なぜ楽天運用の人材は採用・育成が難しいのか</a></li>
              <li><a href="#three-options" className="hover:text-accent transition-colors">2. とりうる3つの選択肢（採用／外注／内製化＋AI）の比較</a></li>
              <li><a href="#hiring" className="hover:text-accent transition-colors">3. 採用するなら ── 役割の分解・育成の型・SOP</a></li>
              <li><a href="#outsourcing" className="hover:text-accent transition-colors">4. 外注を使うなら ── 任せきりにせずノウハウを残す</a></li>
              <li><a href="#ai-system" className="hover:text-accent transition-colors">5. AIと仕組みで属人化を減らす（少人数で回す設計）</a></li>
              <li><a href="#choose" className="hover:text-accent transition-colors">6. 自社に合う選び方（判断チェック）</a></li>
              <li><a href="#our-view" className="hover:text-accent transition-colors">7. 当社が見てきた「回る体制」の勘所</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">8. よくある質問（FAQ）</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">9. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="why-hard" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. なぜ楽天運用の人材は採用・育成が難しいのか
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、楽天運用の人材が採用・育成しにくいのは、<strong className="text-navy-900">一つの職種に見えて、実際は専門範囲がとても広い「複合職」だから</strong>です。求める役割があいまいなまま採れば、本人も何を覚えればよいか分からず育ちません。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              楽天運用と一言で言っても、その中身は広告（RPP＝楽天内の検索連動広告などの運用）、商品ページ作り、受注・在庫処理、CRM（メルマガやレビュー対応によるリピート施策）、そして数値分析と、性質の異なる業務が同居しています。これらをすべて高いレベルでこなせる人は、もともと希少です。
            </p>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">楽天運用 ＝ 広告 ＋ ページ ＋ 受注・在庫 ＋ CRM ＋ 分析</strong><br />
                性質の違う複数の専門領域が一つの肩書きに詰め込まれている。だから「楽天担当者」を一人で完璧に満たす人は見つかりにくい。
              </p>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              育成が難しい理由も同じ構造から来ています。範囲が広いぶん、教える側に<strong className="text-navy-900">「何を・どの順で覚えてもらうか」の地図と手順（SOP）</strong>がないと、行き当たりばったりの指導になります。さらに、運用ノウハウが既存担当者の頭の中だけにあると、教材化できず、育成が個人の経験頼みになってしまいます。
            </p>
            <p className="text-gray-700 leading-relaxed">
              第一原理に立ち返ると、店舗が本当に解きたいのは「楽天担当者を採ること」ではなく、<strong className="text-navy-900">楽天運用という業務が安定して回ること</strong>です。だとすれば、まず必要なのは「人探し」ではなく「業務を役割に分解し、足りない役割を特定すること」になります。属人化を防ぐ仕組みづくりの全体像は<Link href="/blog/ec-standardization-guide" className="text-accent font-medium underline">EC運用ルールの標準化ガイド</Link>もあわせてご覧ください。
            </p>
          </section>

          {/* Section 2 */}
          <section id="three-options" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. とりうる3つの選択肢（採用／外注／内製化＋AI）の比較
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、打ち手は大きく「採用」「外注」「内製化＋AI」の3つに整理でき、<strong className="text-navy-900">どれか一つに決めるより、役割ごとに組み合わせる</strong>のが現実的です。それぞれの向き・不向きを先に押さえます。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">選択肢</th>
                    <th className="px-4 py-3 text-left font-medium">向いている場面</th>
                    <th className="px-4 py-3 text-left font-medium">注意点</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["採用（社内に人を置く）", "業務を社内の核として持ちたい／長く運用を続ける／教える土台がある", "採用・育成に時間がかかる／育つ前に辞めると振り出しに戻る"],
                    ["外注（運用代行・専門会社）", "専門性が高く採用が難しい領域を早く埋めたい／一時的に手が足りない", "任せきりにするとノウハウが社内に残らない／費用が継続的にかかる"],
                    ["内製化＋AI（仕組みで回す）", "少人数のまま回したい／定型作業の負荷が重い／属人化を減らしたい", "手順の整理と運用ルールづくりが前提／導入初期に設計の手間がかかる"],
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
              大切なのは、この3つを<strong className="text-navy-900">対立する選択肢ではなく、役割ごとに使い分ける部品</strong>と捉えることです。たとえば「戦略・商品理解は社内（採用）」「専門性の高い広告の初期設計は外注」「ページ下書きやレポート作成はAI＋テンプレ」のように、役割単位で最適なものを当てはめます。
            </p>
            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">削れないか、を先に問う。</strong>3択を比べる前に、そもそも「この工程は本当に必要か／無くせないか／テンプレ化できないか」を確認してください。不要な工程を残したまま人や外注で埋めると、コストだけが増えます。
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section id="hiring" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. 採用するなら ── 役割の分解・育成の型・SOP
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、採用で失敗しないコツは「楽天担当者」という曖昧な枠で採らず、<strong className="text-navy-900">求める役割を分解し、育成の型（SOP）を用意してから採る</strong>ことです。順を追って整理します。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">ステップ1：求める役割を分解する</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              まず、楽天運用の業務を役割に分け、いま社内で「足りていない役割」を特定します。すべてを一人に求めず、足りない部分だけを採用対象にすると、求人も育成もぶれません。
            </p>
            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">役割</th>
                    <th className="px-4 py-3 text-left font-medium">主な業務</th>
                    <th className="px-4 py-3 text-left font-medium">求められる適性</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["広告運用", "RPPなどの設定・予算管理・改善", "数値を見て調整し続けられる"],
                    ["ページ制作", "商品ページの作成・改善・季節更新", "見やすさと訴求を両立できる"],
                    ["受注・在庫", "注文処理・在庫調整・問い合わせ一次対応", "正確さとスピードを保てる"],
                    ["CRM", "メルマガ・レビュー対応・リピート施策", "顧客目線で継続施策を回せる"],
                    ["分析・全体設計", "数値分解・優先順位づけ・施策の意思決定", "全体を俯瞰して判断できる"],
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

            <h3 className="text-lg font-bold text-navy-900 mb-4">ステップ2：育成の型を用意する</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              採る前に「最初の3か月で何を・どの順に覚えてもらうか」の道筋を決めておきます。受注処理など覚えやすい定型業務から入り、ページ・広告・分析へと段階を上げると、本人も成長を実感しやすく、定着につながります。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">ステップ3：SOP（手順書）を作る ── 手順</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              育成が個人の経験頼みになるのを防ぐのがSOP（標準作業手順書）です。完璧な分厚いマニュアルを最初から作る必要はありません。次の手順で「使われるSOP」を最小から育てます。
            </p>
            {[
              {
                num: "1",
                title: "頻度の高い業務から1本だけ書く",
                body: "毎日・毎週発生する業務（受注処理、定例の在庫更新など）を1つ選び、まず1本だけ手順化します。全業務を一気に書こうとして頓挫するのを避けます。",
              },
              {
                num: "2",
                title: "「迷う・聞かれる」ポイントを中心に書く",
                body: "網羅ではなく、担当者が必ず迷う・必ず質問される箇所を優先して書きます。判断が分かれる点（このときはどうする）を埋めるほど、聞かれる回数が減ります。",
              },
              {
                num: "3",
                title: "操作はスクショ、判断は基準で残す",
                body: "RMS（楽天の店舗管理画面）の操作はスクリーンショット中心で、判断が必要な工程は「何を基準にどう決めるか」を言葉で残します。手順と判断基準は分けて書くと再現性が上がります。",
              },
              {
                num: "4",
                title: "新人にそのSOPで作業させて直す",
                body: "書いた本人ではなく、まだ詳しくない人にSOPだけを見て作業してもらい、詰まった箇所を追記します。これを繰り返すと、教えなくても回るSOPに近づきます。",
              },
              {
                num: "5",
                title: "更新ルールを決めて運用に乗せる",
                body: "仕様や運用が変わったら「変えた人がその場でSOPも直す」とルール化します。更新されないSOPはすぐ使われなくなるため、更新を業務の一部に組み込みます。",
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
                役割分解とSOPがあると、採用後の育成だけでなく、担当者が抜けたときの引き継ぎも一気に楽になります。引き継ぎ設計の詳しい手順は<Link href="/blog/ec-standardization-guide" className="text-accent font-medium underline">EC運用ルールの標準化ガイド</Link>を参考にしてください。
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section id="outsourcing" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. 外注を使うなら ── 任せきりにせずノウハウを残す
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、外注は「早く専門性を埋める」には有効ですが、<strong className="text-navy-900">任せきりにするとノウハウが外部にたまり、契約が切れた瞬間に運用が止まる</strong>という弱点があります。これを避ける前提で使うことが重要です。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              外注先は成果を出してくれても、「なぜその施策にしたのか」という判断基準は、放っておくと外注先の中にしか残りません。これは外注が悪いのではなく、ノウハウを残す仕組みを発注側が用意していないことが原因です。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">ノウハウを社内に残すための4つの工夫</h3>
            <ul className="space-y-3 mb-8">
              {[
                "施策の「意図」と「結果」をセットで記録する ── 何をしたかだけでなく、なぜそうしたか・どうなったかを残す。",
                "定例で「何をなぜ変えたか」を説明してもらう ── 報告を作業報告で終わらせず、判断の理由まで言語化してもらう。",
                "手順を自社側のSOPにも蓄積する ── 外注の作業を見える化し、いつでも巻き取れる状態にしておく。",
                "「全部任せる」ではなく役割を絞って任せる ── 戦略や商品理解など核は社内に残し、定型・専門領域を切り出す。",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <p className="text-gray-700 leading-relaxed">
              外注は「卒業」を前提に設計すると、依存ではなく成長の手段になります。外注してもノウハウが残らない構造と、その具体的な解き方は<Link href="/blog/rakuten-outsourcing-knowledge-retention" className="text-accent font-medium underline">楽天運営を外注してもノウハウが残らない理由と、その解き方</Link>で詳しく解説しています。外注先そのものの選び方は<Link href="/blog/rakuten-ec-agency-comparison" className="text-accent font-medium underline">EC運営代行・楽天コンサルの選び方</Link>も参考にしてください。
            </p>
          </section>

          {/* Section 5 */}
          <section id="ai-system" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. AIと仕組みで属人化を減らす（少人数で回す設計）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、少人数のまま楽天運用を回す鍵は「人を増やす」ことではなく、<strong className="text-navy-900">属人化を減らし、一人あたりが見られる範囲を広げること</strong>です。そのためにAIと仕組みを使います。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここでも順番が大切です。いきなり自動化やAI導入から始めると、「無駄な工程を高速に回す装置」ができてしまいます。先に工程を削り、テンプレ化し、その上で人とAIの役割を分けるのが正しい順番です。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">工程例</th>
                    <th className="px-4 py-3 text-left font-medium">AI・仕組みに寄せる部分</th>
                    <th className="px-4 py-3 text-left font-medium">人が握る部分</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["商品ページ作成", "説明文や訴求案の下書き作成", "商品の本質理解・最終判断・確定"],
                    ["広告レポート", "数値の集計・変化点の抽出", "原因の解釈・予算配分の意思決定"],
                    ["メルマガ・CRM", "文面の叩き台・配信テンプレ化", "顧客への約束・トーンの最終確認"],
                    ["定型の受注処理", "ルール化・テンプレ化・自動化", "例外対応・トラブル時の判断"],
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
              ポイントは、<strong className="text-navy-900">AIに「下書き・集計・テンプレ化」をさせ、判断と最終確定は人が握る</strong>ハイブリッドにすることです。こうすると、専門性の高い人を多く採れなくても、少人数で広い範囲をカバーできるようになります。属人化が減るので、担当者が抜けても運用が止まりにくくなります。
            </p>
            <p className="text-gray-700 leading-relaxed">
              楽天運用を人とAIのハイブリッドで型にする具体的な進め方は、<Link href="/blog/rakuten-ai-insourcing" className="text-accent font-medium underline">楽天運営のAI内製化とは</Link>で商品ページ・広告・レポートの実装イメージまで解説しています。
            </p>
          </section>

          {/* Section 6 */}
          <section id="choose" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. 自社に合う選び方（判断チェック）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、採用・外注・内製化＋AIのどれに寄せるべきかは、<strong className="text-navy-900">「核にしたい業務」「残したいノウハウ」「かけられる固定費」「急ぎ度」</strong>の4点で決まります。次のチェックで自社の傾向を確かめてください。
            </p>

            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <p className="text-sm font-bold text-navy-900 mb-4">判断チェック（当てはまる方に寄せる）</p>
              <ul className="space-y-4 text-sm text-gray-700">
                {[
                  ["この業務を長く社内の核にしたい？", "Yesが多い → 採用＋内製化を軸に。Noなら外注比率を上げる。"],
                  ["運用ノウハウを社内に残したい？", "Yes → 外注は役割を絞り、SOP蓄積を前提に。任せきりは避ける。"],
                  ["毎月の固定費（人件費）をかけられる？", "厳しい → まず工程削減と内製化＋AIで少人数化を優先。"],
                  ["今すぐ専門性を埋める必要がある？", "急ぎ → 短期は外注で穴を埋めつつ、並行して内製の型を作る。"],
                  ["定型作業の負荷が運用を圧迫している？", "Yes → AI・テンプレ・自動化で定型を削り、人を判断に回す。"],
                ].map((row) => (
                  <li key={row[0]} className="border-b border-gray-200 pb-4 last:border-0 last:pb-0">
                    <p className="text-navy-900 font-medium mb-1">Q. {row[0]}</p>
                    <p className="text-gray-600">{row[1]}</p>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-gray-700 leading-relaxed">
              多くの店舗は「どれか一つ」ではなく、<strong className="text-navy-900">核は社内・専門領域は外注・定型はAIと仕組み</strong>の組み合わせに落ち着きます。まず役割を分解し、この4点で各役割の置き場所を決めるのが、遠回りに見えていちばん堅い進め方です。
            </p>
          </section>

          {/* Section 7 / Original */}
          <section id="our-view" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. 当社が見てきた「回る体制」の勘所
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここからは一般論ではなく、当社が楽天運営の支援現場で実際に見てきた、<strong className="text-navy-900">人が足りなくても運用が回る体制の勘所（考え方）</strong>です。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              支援に入って最初に気づくのは、「人がいない」と言われる店舗の多くが、実は<strong className="text-navy-900">人の数ではなく、業務が一人の頭の中に詰まっている（属人化している）こと</strong>に困っている、という点です。だから採用しても引き継げず、外注しても巻き取れず、結局その人が抜けると運用が止まります。回る体制とそうでない体制を分けているのは、人数ではなく「業務が外に出ているかどうか」でした。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">私たちが体制づくりで大切にしている3つの勘所</h3>
            {[
              {
                num: "1",
                title: "人を足す前に、工程を削る",
                body: "「忙しい＝人が足りない」とすぐ結論づけず、まず無くせる工程・テンプレ化できる工程を洗い出します。削ってから残った業務にだけ、人・外注・AIを当てます。順番を逆にすると、無駄な仕事を増員で抱えるだけになります。",
              },
              {
                num: "2",
                title: "「誰がやっても回る」を判断基準にする",
                body: "特定の優秀な人に依存する体制は、その人が抜けた瞬間に崩れます。私たちは「この業務は、明日別の人が引き継いでも回るか」を常に問い、回らないなら手順か役割の設計が足りていないと判断します。属人化は便利さの裏で最大の脆さになります。",
              },
              {
                num: "3",
                title: "判断は人、作業はAI・仕組みに寄せる",
                body: "人にしかできないのは「何を・なぜやるか」の判断です。下書き・集計・テンプレ化はAIや仕組みに任せ、人を判断に集中させると、少人数でも見られる範囲が広がります。私たち自身、この考え方を自社の運用でも実践しています。",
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
                ※ここで紹介しているのは私たちの「考え方・勘所」であり、特定の店舗の固有情報や保証された成果ではありません。実際の体制設計は店舗ごとの状況を見て行います。属人化を解いて少人数でも運用が安定した支援先の具体例は<Link href="/cases" className="text-accent font-medium underline">導入事例</Link>をご覧ください。
              </p>
            </div>

            {/* In-body CTA #1 */}
            <div className="bg-navy-900 text-white rounded-xl p-8 text-center">
              <p className="text-base font-bold mb-3">「任せられる人がいない」の整理から、ご一緒します</p>
              <p className="text-sm text-gray-300 leading-relaxed mb-6">
                採用・外注・内製化＋AIのどれに寄せるべきか、まず業務の役割分解からお手伝いします。今の体制のままで何を削れるか、どこを仕組みに寄せられるかを一緒に整理しましょう。
              </p>
              <Link
                href="/contact"
                className="inline-block bg-accent text-white font-medium px-6 py-3 rounded-lg hover:opacity-90 transition-opacity"
              >
                無料で相談する
              </Link>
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
                  q: "楽天運用を任せられる人がいません。まず何から考えればよいですか？",
                  a: "「人を採る」ことから考えるのではなく、まず楽天運用の業務を「広告・ページ・受注・CRM・分析」などの役割に分解し、どの役割が不足しているのかを特定してください。不足している役割が分かって初めて、採用・外注・AIと仕組みでの内製化のどれが合うかを判断できます。一人ですべてをこなせる人材を探すのは難易度が高く、役割を分けて埋める発想のほうが現実的です。",
                },
                {
                  q: "楽天の担当者を採用しても育たないのはなぜですか？",
                  a: "楽天運用は広告・ページ作り・受注処理・CRM・数値分析と専門範囲が広く、求める役割があいまいなまま採用すると、何を習得すればよいかが本人にも分からず育ちにくくなります。また、運用手順が担当者の頭の中にしかなく、教える側に教材（SOP）がないと、再現性のある育成ができません。役割の明確化と手順の文書化が、育成が回るかどうかの分かれ目になります。",
                },
                {
                  q: "採用・外注・内製化＋AIのどれを選べばよいですか？",
                  a: "一概には決まらず、不足している役割・社内に残したいノウハウ・かけられる固定費によって変わります。判断としては、自社の核にしたい業務（戦略・商品理解・顧客対応など）は社内に残し、定型作業や専門性が高く採用が難しい領域は外注やAI・仕組みで補う、という切り分けが基本です。本記事の判断チェックで、自社がどれに寄せるべきかを整理できます。",
                },
                {
                  q: "外注に任せると、社内にノウハウが残らないのが不安です。",
                  a: "外注を「任せきり」にすると、運用の判断基準やノウハウが外部にたまり、契約が切れた瞬間に運用が止まるリスクがあります。これを避けるには、施策の意図と結果を社内で記録に残す、定例で何をなぜ変えたかを共有してもらう、手順をSOPとして自社側にも蓄積する、といった「ノウハウを残す前提の外注設計」が必要です。",
                },
                {
                  q: "少人数のままで楽天運用を回す方法はありますか？",
                  a: "あります。鍵は属人化を減らすことです。業務を手順（SOP）として文書化し、定型作業はテンプレートやAIに下書きさせて人が確認・確定する形にすると、一人あたりが見られる範囲が広がります。人を増やす前に「無くせる工程・テンプレ化できる工程」を削ぎ落とすことで、少人数でも回る設計に近づきます。",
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
              楽天運用を任せられる人がいない・採用しても育たないという悩みの本質は、「人探し」ではなく<strong className="text-navy-900">「業務を役割に分解し、足りない役割を採用・外注・AIと仕組みのどれで埋めるか」</strong>にあります。楽天運用は専門範囲が広い複合職なので、一人に全部を求めるほど採用も育成も難しくなります。まず工程を削り、役割を分け、SOPで属人化を減らす。その上で、核は社内・専門は外注・定型はAIと仕組みに寄せれば、少人数でも回る体制に近づきます。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "難しさの正体",
                    value: "楽天運用は広告・ページ・受注・CRM・分析の複合職で範囲が広い",
                  },
                  {
                    label: "出発点",
                    value: "人を探す前に業務を役割に分解し、足りない役割を特定する",
                  },
                  {
                    label: "3つの選択肢",
                    value: "採用・外注・内製化＋AIを役割ごとに組み合わせる",
                  },
                  {
                    label: "採用するなら",
                    value: "役割分解→育成の型→SOPの順で準備してから採る",
                  },
                  {
                    label: "外注するなら",
                    value: "任せきりにせず意図と結果を記録しノウハウを残す",
                  },
                  {
                    label: "少人数で回す",
                    value: "工程を削り、判断は人・作業はAIと仕組みに寄せる",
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
                  title: "楽天運営のAI内製化とは｜商品ページ・広告・レポートを人とAIのハイブリッドで型にする方法",
                },
                {
                  slug: "rakuten-outsourcing-knowledge-retention",
                  title: "楽天運営を外注してもノウハウが残らない理由と、その解き方｜外注卒業の設計",
                },
                {
                  slug: "rakuten-ec-agency-comparison",
                  title: "EC運営代行・楽天コンサルの選び方｜タイプ別の特徴と失敗しない見極め方",
                },
                {
                  slug: "ec-standardization-guide",
                  title: "EC運用ルールを標準化するには？属人化を防ぐ仕組みの作り方",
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

          {/* Author */}
          <section className="mb-16">
            <div className="bg-gray-50 rounded-xl p-6 flex flex-col sm:flex-row gap-4">
              <div>
                <p className="text-xs text-accent font-bold mb-1">著者</p>
                <p className="text-base font-bold text-navy-900 mb-2">ナレッジブリッジ</p>
                <p className="text-sm text-gray-700 leading-relaxed">
                  楽天市場をはじめとするEC運営の支援を行う当社が、現場で得た一次知見をもとに執筆しています。採用・外注・AI内製化を組み合わせた体制づくりや、属人化を減らす運用設計を支援しています。具体的なご相談は<Link href="/contact" className="text-accent font-medium underline">お問い合わせ</Link>から承ります。
                </p>
              </div>
            </div>
          </section>

          {/* CTA #2 */}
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
