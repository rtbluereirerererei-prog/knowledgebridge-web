import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "楽天で売上が急に下がった原因の特定手順｜まず見る順番と切り分けチェックフロー",
  description:
    "楽天市場で売上が急に下がった原因を特定する手順を解説。流入×転換率×客単価×リピートへの分解、まず見る順番のチェックフロー、よくある急落原因のカテゴリ別整理、自分で切り分けるHowToまで実務目線でまとめます。",
  keywords: [
    "楽天 売上 下がった 原因",
    "楽天 売上 急落",
    "楽天 急に売れなくなった",
    "楽天 検索順位 下がった 原因",
    "楽天 売上 戻す",
    "楽天 CVR 低下",
  ],
  openGraph: {
    title: "楽天で売上が急に下がった原因の特定手順｜まず見る順番と切り分けチェックフロー",
    description:
      "楽天市場で売上が急落したときの原因特定手順を解説。流入×転換率×客単価×リピートへの分解、まず見る順番、原因カテゴリ別の見分け方、自己診断の限界までまとめます。",
    type: "article",
    publishedTime: "2026-04-15",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "楽天で売上が急に下がった原因の特定手順｜まず見る順番と切り分けチェックフロー",
  datePublished: "2026-04-15",
  dateModified: "2026-04-15",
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
    "楽天市場で売上が急に下がった原因を特定する手順を解説。流入×転換率×客単価×リピートへの分解、まず見る順番のチェックフロー、よくある急落原因のカテゴリ別整理、自分で切り分けるHowToまで実務目線でまとめます。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/rakuten-sales-drop-causes",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "楽天で売上が急に下がりました。まず最初にやるべきことは何ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "施策を打つ前に、まず「いつから・アクセスが落ちたのか・転換率が落ちたのか」を確認してください。売上を「流入×転換率×客単価×リピート」に分解し、どの数字が崩れたかを一つに絞ることが、原因特定の出発点になります。",
      },
    },
    {
      "@type": "Question",
      name: "アクセスは変わらないのに売上だけ落ちました。何が原因ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "アクセスが横ばいで売上が落ちた場合は、転換率（CVR）の低下が疑われます。レビューの悪化、競合の値下げ、在庫切れ、ページや価格の変化が代表的な原因です。アクセスではなくページ・価格・レビュー側を確認してください。",
      },
    },
    {
      "@type": "Question",
      name: "楽天の検索順位が下がったことが原因かもしれません。どう確かめますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "売れ筋商品の在庫切れやレビュー減で販売実績が落ちると、検索順位が下がることがあると言われています。主力キーワードでの自店の表示位置と、在庫・レビューの動きを時系列で照合してください。なお検索アルゴリズムの仕様は変わることがあるため、断定の前に楽天公式の最新情報で裏を取ることをおすすめします。",
      },
    },
    {
      "@type": "Question",
      name: "季節やイベントの反動で一時的に落ちているだけかもしれません。見分け方は？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "前年同月・前々月と比べ、季節性やイベント周期（スーパーSALE・お買い物マラソン直後の反動など）で説明がつくかを確認してください。周期で説明がつくなら「想定内の波」、つかないなら別の原因を疑う、という切り分けが有効です。",
      },
    },
    {
      "@type": "Question",
      name: "自分で原因が特定できないときは、どうすればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "2週間以上原因が分からない、手を打っても戻らない場合は、複数の原因が同時に絡んでいる可能性が高いです。複合要因は自己診断で見落としやすいため、現状の数字をもとにプロと一緒に切り分けるのが近道です。当社の無料相談では、原因の構造的な切り分けからお手伝いします。",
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
            <time dateTime="2026-04-15" className="text-gray-400">
              2026.04.15
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            楽天で売上が「急に」下がった原因の特定手順｜
            <br className="hidden md:inline" />
            まず見る順番と、自分で切り分けるチェックフロー
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            楽天市場で売上が急に下がったとき、最初にやるべきは「闇雲に施策を打つこと」ではなく、<strong className="text-navy-900">どの数字が落ちたのかを切り分けること</strong>です。売上は「流入（アクセス）×転換率×客単価×リピート」に分解でき、急落はこのどれか一つ、または複数が同時に崩れたときに起こります。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            原因を特定せずに広告を増やしたり値下げしたりすると、効かないどころか採算を悪化させることもあります。本記事では、急落時に<strong className="text-navy-900">まず見る順番、原因のカテゴリ別の見分け方、そして自分で切り分けるための具体的な手順</strong>を、楽天運営支援の現場目線で整理します。
          </p>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#whats-happening" className="hover:text-accent transition-colors">1. 売上が下がるとき、店舗の中で起きていること</a></li>
              <li><a href="#check-flow" className="hover:text-accent transition-colors">2. 急落でまず見る順番（チェックフロー）</a></li>
              <li><a href="#categories" className="hover:text-accent transition-colors">3. よくある急落原因をカテゴリ別に</a></li>
              <li><a href="#diagnose" className="hover:text-accent transition-colors">4. 自分で原因を切り分ける手順（HowTo）</a></li>
              <li><a href="#limit" className="hover:text-accent transition-colors">5. 自己診断の限界 ── 複合要因は見落としやすい</a></li>
              <li><a href="#approach" className="hover:text-accent transition-colors">6. 当社の「売上下落の原因特定」アプローチ</a></li>
              <li><a href="#signs" className="hover:text-accent transition-colors">7. プロに相談すべきサイン</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">8. よくある質問（FAQ）</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">9. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="whats-happening" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. 売上が下がるとき、店舗の中で起きていること
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論から言うと、売上の急落は「流入×転換率×客単価×リピート」のどれかが崩れた結果であり、<strong className="text-navy-900">まずこの4つに分解すること</strong>がすべての出発点です。
            </p>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">売上 ＝ アクセス数（流入）× 転換率（CVR）× 客単価 × リピート（再購入）</strong>
              </p>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              「急に売れなくなった」という体感は、たいてい4つのうちどれが落ちたかを把握できていない状態です。たとえば同じ「売上が3割減った」でも、アクセスが半分になったのか、アクセスは同じなのに転換率が落ちたのかで、打つべき手はまったく変わります。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              第一原理に立ち返ると、店舗が本当に解きたいのは「売上を戻す」ことです。そのためには、まず<strong className="text-navy-900">崩れた変数を一つに絞る</strong>ことが、遠回りに見えていちばんの近道になります。原因を一つに絞れれば、対策は自然と決まるからです。
            </p>
            <p className="text-gray-700 leading-relaxed">
              なお、本記事は「<strong className="text-navy-900">急に下がった原因の特定</strong>」に焦点を当てています。構造的に伸び悩む状態の改善については、<Link href="/blog/ec-workflow-mapping" className="text-accent font-medium underline">業務整理・見える化</Link>の観点もあわせてご覧ください。
            </p>
          </section>

          {/* Section 2 */}
          <section id="check-flow" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. 急落でまず見る順番（チェックフロー）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、急落時は「いつから・何が・どれだけ落ちたか」を<strong className="text-navy-900">上から順にたどる</strong>と、最短で原因の当たりがつきます。慌てて施策を増やす前に、次の順番で数字を確認してください。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">順番</th>
                    <th className="px-4 py-3 text-left font-medium">確認すること</th>
                    <th className="px-4 py-3 text-left font-medium">わかること</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["1", "いつから落ちたか（日付の特定）", "RMSで崩れ始めた日を1日単位で特定。きっかけの手がかりになる"],
                    ["2", "アクセスが落ちたか（流入の確認）", "アクセス人数・PVが下がれば「集客」の問題。横ばいなら「ページ・価格」の問題"],
                    ["3", "転換率が落ちたか（CVRの確認）", "アクセスは同じでCVRが下がれば、ページ・価格・在庫・レビューを疑う"],
                    ["4", "特定商品か全体か（範囲の特定）", "主力1商品だけか店舗全体かで原因の層が変わる"],
                    ["5", "広告経由か自然流入か（流入元の確認）", "RPP等の広告経由が消えたのか、楽天内検索が減ったのかを分ける"],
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

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                この5つを上から確認するだけで、「広告が止まった」「検索順位が落ちた」「ページの問題」のどれに近いかが、かなり絞れます。<strong className="text-navy-900">まず分解、施策はそのあと</strong>です。
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section id="categories" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. よくある急落原因をカテゴリ別に
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、楽天の売上急落の原因は大きく6カテゴリに分けられます。上の分解結果（流入が落ちたのか転換が落ちたのか）と突き合わせると、当てはまるものが見えてきます。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">原因カテゴリ</th>
                    <th className="px-4 py-3 text-left font-medium">どの変数に出るか</th>
                    <th className="px-4 py-3 text-left font-medium">主な見分け方</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["広告の停止・予算切れ", "流入が急減", "日予算を使い切っていないか、配信が止まっていないか"],
                    ["楽天内検索の順位下落", "流入がじわっと減", "在庫切れ・レビュー減で販売実績が落ちていないか"],
                    ["レビューの毀損", "転換率が低下", "低評価レビューの増加・目立つ位置への表示"],
                    ["競合・価格の変化", "転換率が低下", "競合の出現・値下げ・クーポンで相対的に選ばれにくく"],
                    ["季節要因・イベント反動", "流入と転換が同時に変動", "前年同月・前々月と比べ周期で説明がつくか"],
                    ["楽天の仕様・ガイドライン変更", "順位・見え方に影響", "楽天公式の最新発表で裏を取る（要確認）"],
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

            <h3 className="text-lg font-bold text-navy-900 mb-4">1. 広告の停止・予算切れ（流入が急減）</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              RPPなどの広告が予算上限に達して配信が止まると、流入が一気に消えます。月の途中で日予算を使い切っていないか、配信が止まっていないかをまず確認します。広告依存度が高い店舗ほど、停止の影響が急落として現れます。広告運用の型については<Link href="/blog/ec-ad-operations-guide" className="text-accent font-medium underline">EC広告運用のKPI設計と週次改善</Link>もあわせてご覧ください。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">2. 楽天内検索の順位下落（流入がじわっと減）</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              楽天の売上の多くは楽天内検索からの流入と言われています。売れ筋商品の在庫切れやレビュー減で販売実績が落ちると、検索順位が下がり、さらに流入が減る悪循環に入ることがあります。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">3. レビューの毀損（転換率が低下）</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              低評価レビューが増えたり、目立つ位置に付くと、アクセスは同じでも転換率（CVR）が落ちます。クレーム・配送遅延・品質問題の直後に売上が落ちた場合は、ここを疑います。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">4. 競合・価格の変化（転換率が低下）</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              同カテゴリに強い競合が出てきた、競合が値下げした、クーポンを打ったなどで、相対的に自店が選ばれにくくなります。アクセスは保てているのにCVRだけ落ちた場合に多い原因です。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">5. 季節要因・イベント反動（流入と転換が同時に変動）</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              スーパーSALEやお買い物マラソン直後は、その反動で一時的に売上が落ちることがあります。前年同月や前々月と比べ、季節性・イベント周期で説明がつくかを確認します。「異常」ではなく「想定内の波」のこともあります。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">6. 楽天の仕様・ガイドライン変更（要確認）</h3>
            <p className="text-gray-700 leading-relaxed">
              検索アルゴリズムや表示ルール、料率・送料設定などの仕様変更が、順位や見え方に影響することがあると言われています。ただし変更の有無・内容・時期は時期により変わるため、必ず楽天公式（RMSのお知らせ）の最新発表で裏を取ってください。憶測で「仕様変更のせい」と決めつけないことが大切です。
            </p>
          </section>

          {/* Section 4 */}
          <section id="diagnose" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. 自分で原因を切り分ける手順（HowTo）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、自己診断は<strong className="text-navy-900">「分解 → 範囲特定 → 時系列照合」</strong>の3ステップで進めると、専門知識がなくてもかなり原因に近づけます。
            </p>

            {[
              {
                num: "1",
                title: "4変数のどれが落ちたかを分解する",
                body: "RMSで、急落前後の「アクセス人数・転換率・客単価」を並べて比べます。どれが下がったかを一つに絞ることが最優先です。リピート構成は短期では見えにくいため、まず前3変数から見ます。",
              },
              {
                num: "2",
                title: "範囲を特定する（全体か・商品か・流入元か）",
                body: "落ちたのが店舗全体か特定商品か、広告経由か自然流入かを切り分けます。「主力1商品の広告が止まっていた」のように、範囲を絞ると原因が一気に具体的になります。",
              },
              {
                num: "3",
                title: "時系列で出来事と突き合わせる",
                body: "売上が崩れ始めた日付に、何が起きたかを並べます。広告設定の変更、在庫切れ、レビュー投稿、イベント終了、楽天からのお知らせ。「落ちた日」と「起きた出来事」が重なる点が、原因の最有力候補です。",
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
                この3ステップで、多くのケースは「広告が止まった」「在庫切れで順位が落ちた」など、単一の原因にたどり着けます。まずはここまでを自分でやってみる価値があります。日々の運用を記録に残せる状態にしておくと、時系列照合がぐっと楽になります（<Link href="/blog/ec-automation-guide" className="text-accent font-medium underline">自動化の進め方</Link>も参考に）。
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section id="limit" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. 自己診断の限界 ── 複合要因は見落としやすい
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、自己診断は「単一原因」には強い一方、<strong className="text-navy-900">複数の原因が同時に絡む急落</strong>は構造的に見落としやすい、という限界があります。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              たとえば「広告予算が切れて流入が減った」と同時に「直前の低評価レビューでCVRも落ちていた」場合、流入の減少だけに目が行き、レビュー側の悪化を見逃すことがあります。すると広告を戻しても売上は半分しか戻りません。
            </p>
            <p className="text-gray-700 leading-relaxed">
              人が手で見る診断は、最初に見つけた原因で納得して止まりやすいという弱点を持ちます。落ち方が複合的なときほど、<strong className="text-navy-900">「もう一つ別の原因が裏にないか」を疑う視点</strong>が必要です。ここが、自己診断とプロの構造的な原因特定の分かれ目になります。
            </p>
          </section>

          {/* Section 6 */}
          <section id="approach" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. 当社の「売上下落の原因特定」アプローチ
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここからは一般論ではなく、当社が支援現場で実際に使っている、売上下落の原因を特定する<strong className="text-navy-900">診断アプローチ（考え方）</strong>です。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              私たちが急落案件で最初にやるのは、施策の提案ではありません。<strong className="text-navy-900">売上を「流入×転換×単価×リピート」に分解し、さらにそれぞれを下位の要素まで落として、どの層が・いつから・どれだけ崩れたかを構造で並べる</strong>ことです。原因を一つ見つけて満足せず、「この崩れ方を、ほかにも説明できる要因はないか」を必ず複数立てて潰していきます。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">私たちが大切にしている3つの原則</h3>
            {[
              {
                num: "1",
                title: "症状と原因を必ず分ける",
                body: "「売上が落ちた」という症状と、「なぜ落ちたか」という原因を混同しないこと。症状への対症療法では、根本原因が残ったままになります。",
              },
              {
                num: "2",
                title: "落ちた日と出来事を時系列で重ねる",
                body: "「落ちた日」と「店舗で起きた出来事・楽天側の動き」を時系列で重ねること。日付の一致が、原因の最有力候補を浮かび上がらせます。",
              },
              {
                num: "3",
                title: "単一原因で納得しない",
                body: "急落はたいてい複合要因です。一つ直しても戻りきらないことが多いため、別の要因が裏にないかを最後まで疑い続けます。",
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
              この「構造で分解し、複合要因を取りこぼさない」考え方は、本来とても手間のかかる作業です。だからこそ私たちは、この原因特定の手順そのものを型として持ち、<Link href="/blog/ec-ai-utilization-guide" className="text-accent font-medium underline">AIに下書きさせて人が原因仮説を確定するハイブリッド</Link>で回しています。原因の読み違いは打ち手をまるごと誤らせるため、最終判断は必ず人が握る、と決めています。
            </p>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※ここで紹介しているのは私たちの「考え方・ロジック」であり、具体的な設定値や個別店舗の固有情報は含みません。実際の診断は店舗ごとの数字を見て行います。複数の支援先で、原因を構造的に切り分けたことで打ち手が定まり、売上が大きく改善した例もあります。具体的な事例は<Link href="/cases" className="text-accent font-medium underline">導入事例</Link>をご覧ください。
              </p>
            </div>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg my-8">
              <p className="font-bold text-navy-900 mb-2">支援実績から（実際の現場より）</p>
              <p className="text-gray-700 leading-relaxed mb-3">
                前年割れ（マイナス成長）に陥っていたギフト飲料の店舗を支援した際は、原因を分解したうえで主力LPの改修と広告の集中投下を行い、マイナスからプラス成長へ立て直すことができました。別の美容・生活家電の店舗では、主力商品に付いた低評価レビューが転換率を落としていたことが下落の一因で、低レビューへの個別対応と商品ページへのFAQ差し込みで不安を解消し、商品構成の多角化と合わせて売上を立て直しました。下落は単一原因で片付けず、「どの層がいつから崩れたか」を構造で見ることが回復の起点になります。
              </p>
              <Link href="/cases" className="text-accent font-medium underline">公開している事例はこちら</Link>
            </div>
          </section>

          {/* Section 7 */}
          <section id="signs" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. プロに相談すべきサイン
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、次のサインが出ているなら、自己診断を続けるより一度プロに見てもらうほうが、結果的に早く・無駄なく売上が戻りやすくなります。
            </p>

            <ul className="space-y-3 mb-8">
              {[
                "2週間以上、原因がはっきり特定できない（手で見て分からない＝複合要因の可能性が高い）",
                "原因と思って手を打ったのに、売上が戻らない（別の原因が裏に隠れているサイン）",
                "広告を増やす・値下げするしか思いつかない（採算を削るだけで終わるリスクがある）",
                "落ちた日に何が起きたか、社内で追えない（時系列の記録がなく、自己診断の土台が足りない）",
                "主力商品が落ちていて、待つ余裕がない（機会損失が日々膨らむため、特定を急ぐべき局面）",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <p className="text-gray-700 leading-relaxed">
              これらは「自分の手を離れた」サインです。早く相談するほど、失われる売上は小さく済みます。原因の切り分けからご一緒できますので、お気軽に<Link href="/contact" className="text-accent font-medium underline">ご相談</Link>ください。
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
                  q: "楽天で売上が急に下がりました。まず最初にやるべきことは何ですか？",
                  a: "施策を打つ前に、まず「いつから・アクセスが落ちたのか・転換率が落ちたのか」を確認してください。売上を「流入×転換率×客単価×リピート」に分解し、どの数字が崩れたかを一つに絞ることが、原因特定の出発点になります。",
                },
                {
                  q: "アクセスは変わらないのに売上だけ落ちました。何が原因ですか？",
                  a: "アクセスが横ばいで売上が落ちた場合は、転換率（CVR）の低下が疑われます。レビューの悪化、競合の値下げ、在庫切れ、ページや価格の変化が代表的な原因です。アクセスではなくページ・価格・レビュー側を確認してください。",
                },
                {
                  q: "楽天の検索順位が下がったことが原因かもしれません。どう確かめますか？",
                  a: "売れ筋商品の在庫切れやレビュー減で販売実績が落ちると、検索順位が下がることがあると言われています。主力キーワードでの自店の表示位置と、在庫・レビューの動きを時系列で照合してください。なお検索アルゴリズムの仕様は変わることがあるため、断定の前に楽天公式の最新情報で裏を取ることをおすすめします。",
                },
                {
                  q: "季節やイベントの反動で一時的に落ちているだけかもしれません。見分け方は？",
                  a: "前年同月・前々月と比べ、季節性やイベント周期（スーパーSALE・お買い物マラソン直後の反動など）で説明がつくかを確認してください。周期で説明がつくなら「想定内の波」、つかないなら別の原因を疑う、という切り分けが有効です。",
                },
                {
                  q: "自分で原因が特定できないときは、どうすればいいですか？",
                  a: "2週間以上原因が分からない、手を打っても戻らない場合は、複数の原因が同時に絡んでいる可能性が高いです。複合要因は自己診断で見落としやすいため、現状の数字をもとにプロと一緒に切り分けるのが近道です。当社の無料相談では、原因の構造的な切り分けからお手伝いします。",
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
              楽天の売上が急に下がったときの鉄則は、<strong className="text-navy-900">「まず分解、施策はそのあと」</strong>です。売上を「流入×転換率×客単価×リピート」に分解し、「いつから・何が・どれだけ落ちたか」を上から確認すれば、多くのケースは原因の当たりがつきます。一方で、複合要因が絡む急落は手で見ると一つの原因で納得して止まりがちです。手を打っても戻らないときは、裏にもう一つ原因が隠れているサインかもしれません。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "出発点",
                    value: "売上を流入×転換率×客単価×リピートに分解する",
                  },
                  {
                    label: "まず見る順番",
                    value: "いつから→流入→CVR→範囲→流入元の順で確認する",
                  },
                  {
                    label: "原因カテゴリ",
                    value: "広告停止・順位下落・レビュー毀損・競合価格・季節反動・仕様変更",
                  },
                  {
                    label: "自己診断の手順",
                    value: "分解→範囲特定→時系列照合の3ステップ",
                  },
                  {
                    label: "自己診断の限界",
                    value: "複合要因は一つの原因で納得して見落としやすい",
                  },
                  {
                    label: "相談のサイン",
                    value: "2週間特定できない・打っても戻らない・記録が追えない",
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
                  slug: "ec-ad-operations-guide",
                  title: "EC広告運用の型を作る｜RPP・TDA・スポンサー広告で成果を出すKPI設計と週次改善",
                },
                {
                  slug: "ec-ai-utilization-guide",
                  title: "EC運営でAIを活用する方法｜ChatGPT・NotebookLMの実践ガイド",
                },
                {
                  slug: "ec-workflow-mapping",
                  title: "EC業務整理のやり方｜忙しいのに改善できない状態を見える化する方法",
                },
                {
                  slug: "ec-automation-guide",
                  title: "EC自動化は何から始めるべき？失敗しない進め方を解説",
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
