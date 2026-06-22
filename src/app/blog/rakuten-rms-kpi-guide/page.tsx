import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "楽天RMSで見るべきKPIと数字の見方｜日次・週次・月次の最小セットと判断軸",
  description:
    "楽天RMSで日常的に見るべきKPIと、その見方・判断軸を解説。売上を「アクセス×転換率×客単価」に分解し、日次で見る3つ・週次で見る5つの最小セット、RMSのどこで何を見るか、前週比や異常値での判断の仕方、見るのをやめてよいノイズまで実務目線で整理します。",
  keywords: [
    "楽天 RMS 分析 見方",
    "楽天 KPI",
    "楽天 RMS 数字",
    "楽天 アクセス分析",
    "楽天 転換率",
    "楽天 ダッシュボード",
  ],
  openGraph: {
    title: "楽天RMSで見るべきKPIと数字の見方｜日次・週次・月次の最小セットと判断軸",
    description:
      "楽天RMSで日常的に見るべきKPIと、その見方・判断軸を解説。日次で見る3つ・週次で見る5つの最小セット、RMSのどこで何を見るか、判断に変える見方、見なくてよいノイズまで実務目線で整理します。",
    type: "article",
    publishedTime: "2026-05-01",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://knowledge-bridge.co.jp/blog/rakuten-rms-kpi-guide",
  headline:
    "楽天RMSで見るべきKPIと数字の見方｜日次・週次・月次の最小セットと判断軸",
  datePublished: "2026-05-01",
  dateModified: "2026-05-01",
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
    "楽天RMSで日常的に見るべきKPIと、その見方・判断軸を解説。売上を「アクセス×転換率×客単価」に分解し、日次で見る3つ・週次で見る5つの最小セット、RMSのどこで何を見るか、前週比や異常値での判断の仕方、見るのをやめてよいノイズまで実務目線で整理します。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/rakuten-rms-kpi-guide",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "楽天RMSで毎日見るべきKPIは何ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "日次では「売上」「アクセス人数」「転換率」の3つに絞ることをおすすめします。この3つは売上＝アクセス×転換率×客単価の主要な変数で、どれかが崩れたときに早く気づけます。毎日たくさんの数字を眺めるより、この3つの前日比・前週同曜日比を見るほうが、判断につながりやすくなります。",
      },
    },
    {
      "@type": "Question",
      name: "アクセス分析や転換率は、楽天RMSのどこで見ればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "アクセス人数や転換率は、RMSのアクセス・売上関連の分析メニュー（アクセス分析やデータ分析の領域）で確認できます。ただしRMSの画面名やメニュー構成は変わることがあるため、最新のメニュー名や配置はRMSの管理画面およびヘルプで必ずご確認ください。考え方としては「全体の数字→商品別→流入元」の順にたどると、どこが動いたかを絞り込みやすくなります。",
      },
    },
    {
      "@type": "Question",
      name: "数字は前日と比べるべきですか、前週と比べるべきですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "曜日による差が大きい指標は、前日比ではなく「前週同曜日比」で見ることをおすすめします。ECは平日と土日でアクセスや転換率の傾向が変わりやすいため、月曜と日曜を単純比較すると判断を誤りやすくなります。前週同曜日比に加えて、前年同月比でイベントや季節の影響も確認すると、波か異常かを見分けやすくなります。",
      },
    },
    {
      "@type": "Question",
      name: "KPIをたくさん見ているのに、改善につながりません。なぜですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "見る数字が多すぎると、どれが重要かが埋もれ、判断が止まりやすくなります。まずは日次3つ・週次5つの最小セットに絞り、各指標について「どの値になったら何をするか」を決めておくと、数字を見る作業が判断につながります。指標を増やすのは、最小セットが運用に定着してからで十分です。",
      },
    },
    {
      "@type": "Question",
      name: "KPIを見て異常に気づいたあと、原因はどう特定すればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "本記事は「日常的に見るKPIと、その見方・判断軸」に絞っています。実際に数字が崩れて原因を特定したいときは、伸び悩みの構造的な原因は楽天で売上が上がらない原因の記事を、急に下がったときの原因特定は楽天で売上が急に下がった原因の記事を、それぞれ参照してください。KPIで「どこが動いたか」を掴み、原因特定の記事で「なぜ動いたか」を追う、という役割分担が効率的です。",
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
              売上改善・数値分析
            </span>
            <time dateTime="2026-05-01" className="text-gray-400">
              2026.05.01
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            楽天RMSで見るべきKPIと数字の見方｜
            <br className="hidden md:inline" />
            日次・週次・月次の最小セットと、数字を判断に変える見方
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            楽天RMSの数字は項目が多く、「結局どれを見ればいいのか分からない」状態になりがちです。結論として、見るべきKPIは多くありません。<strong className="text-navy-900">売上を「アクセス×転換率×客単価」に分解し、日次・週次・月次で見る指標を使い分ける</strong>と、毎日の数字が判断につながります。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            本記事では、<strong className="text-navy-900">日常的に見るKPIの最小セット、RMSのどこで何を見るかの考え方、そして数字を「判断」に変える見方</strong>を、楽天運営支援の現場目線で整理します。なお、数字が崩れた「原因の特定」は本記事の範囲外です。原因特定の手順は記事内で該当記事へご案内します。
          </p>

          {/* What you'll learn box */}
          <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">この記事でわかること</p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>・売上を分解する基本式（アクセス×転換率×客単価）</li>
              <li>・日次で見る3つ／週次で見る5つの最小セット</li>
              <li>・RMSのどこで何を見るか（操作ではなく見方の考え方）</li>
              <li>・前週比・異常値・ボトルネックで数字を判断に変える方法</li>
              <li>・見るのをやめてよいノイズと、KPIダッシュボードの作り方</li>
            </ul>
          </div>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#decompose" className="hover:text-accent transition-colors">1. まず押さえる売上の分解（アクセス×転換率×客単価）</a></li>
              <li><a href="#frequency" className="hover:text-accent transition-colors">2. 日次・週次・月次で見る指標の使い分け</a></li>
              <li><a href="#where" className="hover:text-accent transition-colors">3. RMSのどこで何を見るか（見方の考え方）</a></li>
              <li><a href="#judge" className="hover:text-accent transition-colors">4. 数字を「判断」に変える見方（前週比・異常値・ボトルネック）</a></li>
              <li><a href="#noise" className="hover:text-accent transition-colors">5. 見るのをやめてよい数字（ノイズ）</a></li>
              <li><a href="#dashboard" className="hover:text-accent transition-colors">6. 今日作るKPIダッシュボードの最小セット</a></li>
              <li><a href="#know-how" className="hover:text-accent transition-colors">7. 当社が現場で重視する数字の勘所</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">8. よくある質問（FAQ）</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">9. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="decompose" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. まず押さえる売上の分解（アクセス×転換率×客単価）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、楽天RMSのKPIは<strong className="text-navy-900">「売上＝アクセス×転換率×客単価」に分解して見る</strong>と、何を追えばよいかが一気に整理されます。個々の数字を単独で眺めるのではなく、この式のどの変数かを意識することが出発点です。
            </p>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">売上 ＝ アクセス人数（流入）× 転換率（CVR）× 客単価</strong>
              </p>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              この式が大切なのは、「売上が動いた」ときに、<strong className="text-navy-900">どの変数が動いたのかを切り分けられる</strong>からです。たとえば売上が下がったとき、アクセスが減ったのか、アクセスは同じで転換率が落ちたのかで、見るべき数字も次の打ち手もまったく変わります。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              第一原理に立ち返ると、店舗が本当に知りたいのは「売上を伸ばす／守るには、いま何を見ればいいか」です。そのためには、見るKPIを<strong className="text-navy-900">この3変数とその下位指標に絞る</strong>のが、遠回りに見えていちばん速い道になります。数字は多いほど良いのではなく、判断につながる数字だけを見るのが正解です。
            </p>
            <p className="text-gray-700 leading-relaxed">
              なお本記事は「日常的に見るKPIと、その見方・判断軸」に絞っています。数字が実際に崩れたときの<strong className="text-navy-900">原因の特定</strong>については、構造的な伸び悩みの原因は<Link href="/blog/rakuten-sales-not-growing-causes" className="text-accent font-medium underline">楽天で売上が上がらない原因</Link>、急に下がったときの原因特定は<Link href="/blog/rakuten-sales-drop-causes" className="text-accent font-medium underline">楽天で売上が急に下がった原因の特定手順</Link>をご覧ください。
            </p>
          </section>

          {/* Section 2 */}
          <section id="frequency" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. 日次・週次・月次で見る指標の使い分け
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、KPIは<strong className="text-navy-900">見る頻度ごとに役割が違う</strong>ため、日次・週次・月次で見る指標を分けるのが効率的です。毎日すべてを見る必要はありません。「異常検知は日次、傾向把握は週次、構造の見直しは月次」と役割で分けます。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">日次で見る3つ（異常にすぐ気づくため）</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              日次は「いつもと違うことが起きていないか」に気づくための確認です。次の3つに絞ります。
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "売上（前日・前週同曜日と比べて大きくずれていないか）",
                "アクセス人数（流入が急に減っていないか・広告が止まっていないか）",
                "転換率（アクセスは同じなのに売れなくなっていないか）",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="text-lg font-bold text-navy-900 mb-4">週次で見る5つ（傾向と打ち手の効きを見るため）</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              週次は「流れが良い方向か」を確認し、施策の効きを判断するための確認です。次の5つを見ます。
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "売上・アクセス・転換率・客単価の前週比（4変数の推移）",
                "商品別の売上構成（主力商品が崩れていないか・新たな伸び筋はないか）",
                "流入元の内訳（楽天内検索／広告／その他のバランスの変化）",
                "広告の費用対効果（かけた費用に対して売上が見合っているか）",
                "レビューの動き（新規レビュー・評価の傾向）",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="text-lg font-bold text-navy-900 mb-4">月次で見る指標（構造を見直すため）</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              月次は「店舗の構造が健全か」を確認します。前年同月比での売上・アクセス・転換率、新規とリピートのバランス、商品ごとの採算、イベント月とそうでない月の差などを、腰を据えて見ます。日次・週次では見えにくい長期トレンドを、ここで確認します。
            </p>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                ポイントは<strong className="text-navy-900">「毎日全部を見ない」</strong>ことです。日次は3つだけ、週次で5つ、月次で構造。役割で分けると、数字を見る時間が減り、かえって判断が速くなります。
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section id="where" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. RMSのどこで何を見るか（見方の考え方）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、RMSは<strong className="text-navy-900">「全体の数字 → 商品別 → 流入元」の順にたどる</strong>と、どこが動いたかを最短で絞り込めます。以下は操作手順そのものではなく、どの種類の画面で何を確認するかという「見方の考え方」です。
            </p>

            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※RMSの画面名・メニュー構成・各指標の仕様は変わることがあります。最新のメニュー名や配置、数値の定義は、必ずRMSの管理画面とヘルプで確認してください。本記事では普遍的な「何を見るか」の考え方を示します。
              </p>
            </div>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">見る対象</th>
                    <th className="px-4 py-3 text-left font-medium">どの種類の画面で</th>
                    <th className="px-4 py-3 text-left font-medium">何を確認するか</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["アクセス・転換率", "アクセス／売上の分析系メニュー", "店舗全体のアクセス人数・転換率・客単価の推移をまず把握する"],
                    ["商品別の動き", "商品別の売上・アクセス分析", "どの商品が伸びた／落ちたかを特定し、範囲を絞る"],
                    ["検索流入", "流入元・検索キーワード系の分析", "楽天内検索からの流入と、効いているキーワードの変化を見る"],
                    ["広告", "RPPなど各広告の管理・レポート画面", "費用・クリック・経由売上から費用対効果を確認する"],
                    ["レビュー", "レビュー管理の画面", "新規レビュー・評価傾向・目立つ位置の低評価を確認する"],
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
              見る順番には理由があります。<strong className="text-navy-900">まず全体で「アクセスか転換率か」を切り分け、次に商品別で範囲を絞り、最後に流入元で原因の手前まで近づく</strong>。この順でたどると、いきなり細かい数字に飛び込んで迷子になることを防げます。
            </p>
            <p className="text-gray-700 leading-relaxed">
              広告の費用対効果の見方をさらに深掘りしたい場合は、<Link href="/blog/rakuten-rpp-roas-improvement" className="text-accent font-medium underline">楽天RPP広告の費用対効果（ROAS）を上げる実践手順</Link>もあわせてご覧ください。
            </p>
          </section>

          {/* Section 4 */}
          <section id="judge" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. 数字を「判断」に変える見方（前週比・異常値・ボトルネック）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、数字は<strong className="text-navy-900">「比べる・外れを見つける・どこが効くかを探す」</strong>の3つの見方で、はじめて判断につながります。数字を眺めるだけでは行動になりません。次の3ステップで「見る」を「判断する」に変えます。
            </p>

            {[
              {
                num: "1",
                title: "前週同曜日比・前年同月比で比べる",
                body: "単独の数字には意味がありません。曜日差が大きい指標は前日比ではなく前週同曜日比で、季節やイベントの影響は前年同月比で比べます。比較の基準を固定すると、「良い・悪い」を感覚ではなく数字で言えるようになります。",
              },
              {
                num: "2",
                title: "異常値（外れ)を見つける",
                body: "いつもの幅から大きく外れた数字に注目します。普段の変動の範囲を頭に入れておき、そこを超えた動きだけを「要確認」として拾います。小さな上下に一喜一憂せず、外れた点だけを追うと、見る負担が減って判断が速くなります。",
              },
              {
                num: "3",
                title: "ボトルネック（最も効く一点)を探す",
                body: "アクセス・転換率・客単価のうち、最も弱い変数が売上の上限を決めています。全部を少しずつ直すより、いちばん効く一点に絞るほうが結果が出ます。「いまの上限はどの変数か」を毎週問い直すのが、判断の核心です。",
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
                この3つを習慣にすると、KPIは「眺める数字」から<strong className="text-navy-900">「次に何をするかを決める材料」</strong>に変わります。なお、異常値に気づいたあとの原因特定は本記事の範囲外です。原因の追い方は前述の原因特定の記事をご覧ください。
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section id="noise" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. 見るのをやめてよい数字（ノイズ）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、<strong className="text-navy-900">判断につながらない数字を見るのをやめる</strong>ことも、KPI運用では同じくらい大切です。存在すべきでない工程を磨くのは時間の浪費で、見る数字を減らすほど、本当に重要な数字に集中できます。
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              次のような数字は、毎日見る価値が低い「ノイズ」になりがちです。
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "母数が小さすぎて日々ぶれる指標（少数の購入で大きく上下する商品の日次転換率など）",
                "次の行動が決まらない数字（「見て安心するだけ」で打ち手に結びつかない指標）",
                "短期では動かない指標を毎日見る（リピート率や長期トレンドは月次で十分）",
                "細かすぎる切り口の数字（時間帯別・端末別などは、必要になったときだけ深掘りする）",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-700 leading-relaxed">
              判断基準はシンプルです。<strong className="text-navy-900">「その数字が動いたら、自分は何かを変えるか？」</strong>に「いいえ」なら、それは日次で見る必要のない数字です。シグナルとノイズを分け、ノイズを捨てるほど、運用は軽く・速くなります。
            </p>
          </section>

          {/* Section 6 */}
          <section id="dashboard" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. 今日作るKPIダッシュボードの最小セット
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、KPIダッシュボードは<strong className="text-navy-900">「日次3行・週次5行」だけ</strong>から始めれば十分です。立派な仕組みは要りません。表計算ソフト1枚で、今日から作れます。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">頻度</th>
                    <th className="px-4 py-3 text-left font-medium">記録する指標</th>
                    <th className="px-4 py-3 text-left font-medium">並べる比較軸</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["日次", "売上／アクセス人数／転換率", "前日・前週同曜日"],
                    ["週次", "売上・アクセス・転換率・客単価／商品別売上／流入元／広告費用対効果／レビュー", "前週・前年同週"],
                    ["月次", "前年同月比の4変数／新規・リピート構成／商品別採算", "前年同月・前月"],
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

            <p className="text-gray-700 leading-relaxed mb-6">
              作り方のコツは3つです。<strong className="text-navy-900">①指標を増やさない（迷ったら削る）、②必ず比較軸（前週・前年）を横に並べる、③各指標に「この値になったら何をするか」を一行メモしておく</strong>。この3点を守れば、ダッシュボードは「見るだけの表」ではなく「判断する表」になります。
            </p>
            <p className="text-gray-700 leading-relaxed">
              手で毎日転記するのが負担なら、まずは記録の置き場所を一つに固定するところから始めてください。記録が一箇所に揃うと、後から振り返るときの時系列照合がぐっと楽になります。記録と入力の負担をどう軽くするかは、体制づくりとあわせて、当社の<Link href="/blog/rakuten-ai-insourcing" className="text-accent font-medium underline">楽天運営のAI内製化</Link>の考え方も参考になります。
            </p>
          </section>

          {/* Section 7 / Original */}
          <section id="know-how" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. 当社が現場で重視する数字の勘所
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここからは一般論ではなく、当社が支援現場で実際に意識している、<strong className="text-navy-900">数字の「勘所」（定性的な見方）</strong>です。同じ数字を見ても、どこに目を留めるかで気づきの量は変わります。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">当社が大切にしている数字の見方</h3>
            {[
              {
                num: "1",
                title: "数字より先に「比較軸」をそろえる",
                body: "私たちは数字そのものより先に、まず比較軸を固定します。曜日・季節・イベントを揃えずに比べると、ただの誤差を「変化」と読み違えるからです。比べる土台を整えてから初めて数字を読む、という順番を崩しません。",
              },
              {
                num: "2",
                title: "良い数字こそ理由を疑う",
                body: "悪い数字は誰でも気にしますが、私たちは「良い数字」も同じだけ疑います。なぜ伸びたかが分からない好調は、再現も防衛もできないからです。上がった理由を一つに言えるまで、勝因を分解します。",
              },
              {
                num: "3",
                title: "1つの数字を単独で判断しない",
                body: "転換率だけ、アクセスだけ、と単独で見ると判断を誤ります。私たちは必ず「アクセスと転換率はどう同時に動いたか」をセットで見ます。組み合わせのパターンにこそ、店舗で起きていることが表れます。",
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
              この「比較軸を揃え、組み合わせで読み、良い数字も疑う」という見方は、習慣にするまでは手間がかかります。だからこそ当社では、数字の集計や定型の比較は仕組みに任せ、<strong className="text-navy-900">人は「どこに目を留め、どう判断するか」に集中する</strong>体制を大切にしています。数字を読む力は、店舗ごとの数字を一緒に見る中でこそ磨かれます。
            </p>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※ここで紹介しているのは当社の「考え方・見方」であり、具体的な設定値や個別店舗の固有情報は含みません。実際の分析は店舗ごとの数字を見て行います。KPIの設計から日々の判断の伴走までご一緒した事例は、<Link href="/cases" className="text-accent font-medium underline">導入事例</Link>をご覧ください。
              </p>
            </div>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg my-8">
              <p className="font-bold text-navy-900 mb-2">支援実績から（実際の現場より）</p>
              <p className="text-gray-700 leading-relaxed mb-3">
                ある高単価ブランドの店舗を支援した際、アクセスは前年比で大きく伸びているのに売上に変わっていない、という数字の組み合わせから「詰まっているのは転換率」と判断しました。値下げに頼らず「実質値引き」の設計に切り替えたところ転換率が大きく改善し、月商が過去最高水準まで伸びました。別の農機具メーカーの店舗では、前年比を全月で追い続けながら無駄な広告配信を削って配分し直すことで、店舗全体の年商が約3倍まで伸びました。アクセス・転換・単価をセットで読むからこそ、どこに手を入れるかを外さずに済みます。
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
                  q: "楽天RMSで毎日見るべきKPIは何ですか？",
                  a: "日次では「売上」「アクセス人数」「転換率」の3つに絞ることをおすすめします。この3つは売上＝アクセス×転換率×客単価の主要な変数で、どれかが崩れたときに早く気づけます。毎日たくさんの数字を眺めるより、この3つの前日比・前週同曜日比を見るほうが、判断につながりやすくなります。",
                },
                {
                  q: "アクセス分析や転換率は、楽天RMSのどこで見ればいいですか？",
                  a: "アクセス人数や転換率は、RMSのアクセス・売上関連の分析メニュー（アクセス分析やデータ分析の領域）で確認できます。ただしRMSの画面名やメニュー構成は変わることがあるため、最新のメニュー名や配置はRMSの管理画面およびヘルプで必ずご確認ください。考え方としては「全体の数字→商品別→流入元」の順にたどると、どこが動いたかを絞り込みやすくなります。",
                },
                {
                  q: "数字は前日と比べるべきですか、前週と比べるべきですか？",
                  a: "曜日による差が大きい指標は、前日比ではなく「前週同曜日比」で見ることをおすすめします。ECは平日と土日でアクセスや転換率の傾向が変わりやすいため、月曜と日曜を単純比較すると判断を誤りやすくなります。前週同曜日比に加えて、前年同月比でイベントや季節の影響も確認すると、波か異常かを見分けやすくなります。",
                },
                {
                  q: "KPIをたくさん見ているのに、改善につながりません。なぜですか？",
                  a: "見る数字が多すぎると、どれが重要かが埋もれ、判断が止まりやすくなります。まずは日次3つ・週次5つの最小セットに絞り、各指標について「どの値になったら何をするか」を決めておくと、数字を見る作業が判断につながります。指標を増やすのは、最小セットが運用に定着してからで十分です。",
                },
                {
                  q: "KPIを見て異常に気づいたあと、原因はどう特定すればいいですか？",
                  a: "本記事は「日常的に見るKPIと、その見方・判断軸」に絞っています。実際に数字が崩れて原因を特定したいときは、伸び悩みの構造的な原因は楽天で売上が上がらない原因の記事を、急に下がったときの原因特定は楽天で売上が急に下がった原因の記事を、それぞれ参照してください。KPIで「どこが動いたか」を掴み、原因特定の記事で「なぜ動いたか」を追う、という役割分担が効率的です。",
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
              楽天RMSのKPIは、多く見るほど良いわけではありません。鉄則は<strong className="text-navy-900">「売上をアクセス×転換率×客単価に分解し、頻度ごとに最小セットを見る」</strong>ことです。日次は3つ、週次は5つ、月次で構造。前週同曜日比・前年同月比で比べ、異常値とボトルネックを拾えば、数字は「眺めるもの」から「判断の材料」に変わります。そして、判断につながらないノイズは思い切って見るのをやめる。これだけで、運用は軽く・速くなります。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "出発点",
                    value: "売上をアクセス×転換率×客単価に分解する",
                  },
                  {
                    label: "日次で見る3つ",
                    value: "売上・アクセス人数・転換率",
                  },
                  {
                    label: "週次で見る5つ",
                    value: "4変数推移・商品別・流入元・広告効果・レビュー",
                  },
                  {
                    label: "見方の順番",
                    value: "全体→商品別→流入元の順でたどる",
                  },
                  {
                    label: "判断に変える",
                    value: "前週比で比べ、異常値とボトルネックを拾う",
                  },
                  {
                    label: "ノイズは捨てる",
                    value: "動いても何も変えない数字は日次で見ない",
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
              <p className="text-lg font-bold mb-3">KPIは見えているのに、判断と打ち手で止まっていませんか？</p>
              <p className="text-sm text-gray-300 leading-relaxed mb-6">
                どの数字を・どの頻度で・どう判断するかを店舗の状況に合わせて設計し、日々の判断まで伴走します。まずはお気軽にご相談ください。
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
                  slug: "rakuten-sales-not-growing-causes",
                  title: "楽天で売上が上がらない原因とは｜伸び悩みを集客・転換・リピートに分けて構造で見つける",
                },
                {
                  slug: "rakuten-sales-drop-causes",
                  title: "楽天で売上が「急に」下がった原因の特定手順｜まず見る順番と切り分けチェックフロー",
                },
                {
                  slug: "rakuten-rpp-roas-improvement",
                  title: "楽天RPP広告の費用対効果（ROAS）を上げる実践手順｜入札・キーワード・ページの直し方",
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
