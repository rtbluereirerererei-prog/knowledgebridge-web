import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "EC運営が担当者依存になる原因とは？属人化を解消する実践ステップ",
  description:
    "EC運営の現場で起きやすい属人化の原因を3つに整理し、SOP・プレイブック・RACI・NotebookLMを活用した実践的な解消ステップを解説します。",
  openGraph: {
    title: "EC運営が担当者依存になる原因とは？属人化を解消する実践ステップ",
    description:
      "EC運営の属人化の原因と、SOP・プレイブック・RACI・NotebookLMを活用した解消ステップを解説。",
    type: "article",
    publishedTime: "2026-04-06",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "EC運営が担当者依存になる原因とは？属人化を解消する実践ステップ",
  datePublished: "2026-04-06",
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
    "EC運営の現場で起きやすい属人化の原因を3つに整理し、SOP・プレイブック・RACI・NotebookLMを活用した実践的な解消ステップを解説します。",
};

export default function ArticlePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="pt-36 pb-16 bg-navy-900 text-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="flex items-center gap-3 text-sm">
            <span className="bg-accent/20 text-accent font-medium px-3 py-0.5 rounded-full text-xs">
              属人化対策
            </span>
            <time dateTime="2026-04-06" className="text-gray-400">
              2026.04.06
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            EC運営が担当者依存になる原因とは？
            <br className="hidden md:inline" />
            属人化を解消する実践ステップ
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#intro" className="hover:text-accent transition-colors">1. EC運営の属人化は、なぜ起きるのか</a></li>
              <li><a href="#cause1" className="hover:text-accent transition-colors">2. 原因①：判断プロセスの属人化</a></li>
              <li><a href="#cause2" className="hover:text-accent transition-colors">3. 原因②：時間不足による仕組み化の停滞</a></li>
              <li><a href="#cause3" className="hover:text-accent transition-colors">4. 原因③：教育設計の欠落</a></li>
              <li><a href="#tools" className="hover:text-accent transition-colors">5. 属人化を解消する4つのツール</a></li>
              <li><a href="#steps" className="hover:text-accent transition-colors">6. 実践6ステップで属人化を解消する</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">7. まとめ</a></li>
            </ol>
          </nav>

          {/* Intro */}
          <section id="intro" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. EC運営の属人化は、なぜ起きるのか
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              EC運営の現場では、広告運用、販促企画、商品ページ改善、CRM、在庫判断、イベント対応など、日々さまざまな判断が行われています。しかし、その多くが担当者個人の経験や勘に依存しており、施策の意図や判断基準、改善履歴が社内に十分に残らないまま運営されているケースが少なくありません。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              実際に、2025年の調査ではECサイト立ち上げ経験者の<strong className="text-navy-900">96.5%が「苦労した」と回答</strong>しており、最大の課題は<strong className="text-navy-900">「他担当者の育成」（55.5%）</strong>でした。
            </p>

            {/* Reference Image */}
            <figure className="my-8">
              <img
                src="https://prcdn.freetls.fastly.net/release_image/163885/1/163885-1-27523832dcfb5fba82196a5ad606dfd8-1024x768.png"
                alt="EC立ち上げ経験者が感じた苦労に関する調査結果"
                className="w-full rounded-lg border border-gray-200"
                loading="lazy"
              />
              <figcaption className="mt-2 text-xs text-gray-500 text-center">
                出典：<a href="https://www.commercepick.com/archives/67322" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">コマースピック「EC立ち上げ時の苦労に関する調査」</a>（2025年）
              </figcaption>
            </figure>

            <p className="text-gray-700 leading-relaxed mb-6">
              また、別の調査では一般企業の<strong className="text-navy-900">70.5%の職場で「特定の人物がいないと進まない業務」が存在する</strong>と報告されています。EC運営に限らず、属人化は多くの企業が抱える構造的な課題です。
            </p>

            <figure className="my-8">
              <img
                src="https://prcdn.freetls.fastly.net/release_image/163598/2/163598-2-28c9b07d5f6e2e2a54fb8f84d0ac597f-695x593.png"
                alt="職場の属人化に関する調査結果"
                className="w-full max-w-lg mx-auto rounded-lg border border-gray-200"
                loading="lazy"
              />
              <figcaption className="mt-2 text-xs text-gray-500 text-center">
                出典：<a href="https://prtimes.jp/main/html/rd/p/000000002.000163598.html" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">PR TIMES「業務属人化に関する実態調査」</a>（2025年）
              </figcaption>
            </figure>

            <p className="text-gray-700 leading-relaxed">
              では、なぜEC運営は特に属人化しやすいのでしょうか。原因を大きく3つに整理します。
            </p>
          </section>

          {/* Cause 1 */}
          <section id="cause1" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. 原因①：判断プロセスの属人化
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              EC運営の業務には、マニュアル化しやすい定型作業と、経験に基づく判断が求められる非定型業務があります。問題は後者です。
            </p>
            <ul className="space-y-3 mb-6">
              {[
                "広告のROASが下がったとき、いつ停止するか",
                "レビューにネガティブなコメントがついたとき、どう対応するか",
                "競合が値下げしたとき、自社はどう動くか",
                "季節イベントの販促で、どのタイミングでどの施策を打つか",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-700 leading-relaxed mb-6">
              こうした戦略的な判断は、担当者個人の経験やカンに依存しがちです。新しい担当者に引き継いだとき、手順は伝えられても<strong className="text-navy-900">「なぜそうするのか」「どういう状況でこの判断をするのか」</strong>までは伝わりにくい。
            </p>
            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                結果として、新任者はマニュアル通りには動けても、イレギュラーな状況で適切な判断ができず、成果が不安定になります。これが「判断プロセスの属人化」です。
              </p>
            </div>
          </section>

          {/* Cause 2 */}
          <section id="cause2" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. 原因②：時間不足による仕組み化の停滞
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              EC運営の日常は多忙です。商品登録、受注処理、顧客対応、広告調整、在庫確認、イベント準備——毎日のルーティンだけで手一杯の現場は珍しくありません。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              そのなかで「業務を分析する」「判断基準を言語化する」「SOPを整備する」といった仕組み化の作業は、常に後回しにされます。
            </p>
            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm font-bold text-navy-900 mb-3">現場でよくある声</p>
              <ul className="space-y-2">
                {[
                  "「マニュアルを作る時間がない」",
                  "「やり方を教える時間より、自分でやった方が早い」",
                  "「引き継ぎ資料を書く余裕がない」",
                ].map((item) => (
                  <li key={item} className="text-sm text-gray-600 italic">{item}</li>
                ))}
              </ul>
            </div>
            <p className="text-gray-700 leading-relaxed mt-6">
              仕組み化は「やらなくても今日の業務は回る」ため優先度が上がらず、結果として属人化が固定化されていきます。
            </p>
          </section>

          {/* Cause 3 */}
          <section id="cause3" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. 原因③：教育設計の欠落
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              多くのEC運営チームでは、新人教育が「OJT（現場での実地指導）」に依存しています。先輩の横で見て覚える、やりながら学ぶ——これ自体は悪いことではありませんが、体系的な教育設計がないまま行われると問題が生じます。
            </p>
            <ul className="space-y-3 mb-6">
              {[
                "教える内容が担当者によって異なる",
                "教える順序にばらつきがある",
                "「何をどこまで教えたか」が管理されていない",
                "教える側の負荷が大きく、通常業務に支障が出る",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-700 leading-relaxed">
              先述の調査でも、EC担当者育成の具体的な困難として<strong className="text-navy-900">「広告費配分の判断基準が不明確」</strong>が最多回答となっており、続いて「実践の場不足」「いきなりの実践投入への躊躇」「感覚依存で説明が困難」などが挙げられています。教える側も「何をどう言語化すればいいかわからない」状態にあるのです。
            </p>

            <figure className="my-8">
              <img
                src="https://prcdn.freetls.fastly.net/release_image/163885/1/163885-1-ff569ecc608ff5e42fc91fd48c6dbc72-1024x768.png"
                alt="EC担当者育成における具体的な困難"
                className="w-full rounded-lg border border-gray-200"
                loading="lazy"
              />
              <figcaption className="mt-2 text-xs text-gray-500 text-center">
                出典：<a href="https://www.commercepick.com/archives/67322" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">コマースピック「EC立ち上げ時の苦労に関する調査」</a>（2025年）
              </figcaption>
            </figure>
          </section>

          {/* Tools */}
          <section id="tools" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. 属人化を解消する4つのツール
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              属人化を解消するには、「個人の頭のなかにある知識」を「組織の仕組み」へ変換する必要があります。そのために有効な4つのツールを紹介します。
            </p>

            {/* Tool Table */}
            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="text-left px-4 py-3 font-bold rounded-tl-lg">ツール</th>
                    <th className="text-left px-4 py-3 font-bold">役割</th>
                    <th className="text-left px-4 py-3 font-bold rounded-tr-lg">限界</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr className="bg-white">
                    <td className="px-4 py-4 font-bold text-navy-900">SOP<br /><span className="text-xs text-gray-500 font-normal">標準業務手順書</span></td>
                    <td className="px-4 py-4 text-gray-700">定型業務の手順を標準化し、誰が対応しても同じ品質を担保する</td>
                    <td className="px-4 py-4 text-gray-500">判断理由や背景が記録されにくい</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-4 font-bold text-navy-900">プレイブック</td>
                    <td className="px-4 py-4 text-gray-700">状況別の判断基準・対応方針を言語化し共有する</td>
                    <td className="px-4 py-4 text-gray-500">更新運用がないと形骸化する</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="px-4 py-4 font-bold text-navy-900">RACI<br /><span className="text-xs text-gray-500 font-normal">責任分担マトリクス</span></td>
                    <td className="px-4 py-4 text-gray-700">「誰が決めるか」「誰が実行するか」を明確にし、意思決定の停滞を防ぐ</td>
                    <td className="px-4 py-4 text-gray-500">ナレッジの蓄積には対応していない</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-4 font-bold text-navy-900">NotebookLM<br /><span className="text-xs text-gray-500 font-normal">AI活用ツール</span></td>
                    <td className="px-4 py-4 text-gray-700">蓄積した情報を横断的に検索・要約・質問できるAIナレッジベース</td>
                    <td className="px-4 py-4 text-gray-500">元となる情報の整備が前提</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                重要なのは、<strong className="text-navy-900">これらのツールは単体では不十分</strong>だということです。SOPだけでは判断力が移転されず、プレイブックだけでは更新が止まる。4つを組み合わせて「記録→整理→標準化→再利用」のサイクルを回すことが、属人化解消の鍵になります。
              </p>
            </div>
          </section>

          {/* Steps */}
          <section id="steps" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. 実践6ステップで属人化を解消する
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              ここからは、前章のツールを使って実際に属人化を解消していく手順を6つのステップで解説します。
            </p>

            {/* Step 1 */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-accent text-white text-sm font-bold w-8 h-8 rounded-full flex items-center justify-center shrink-0">1</span>
                <h3 className="text-lg font-bold text-navy-900">属人化している判断業務を洗い出す</h3>
              </div>
              <p className="text-gray-700 leading-relaxed ml-11">
                まず、チーム内で「この人がいないと判断できない」業務をリストアップします。広告運用の停止判断、販促施策の優先順位づけ、クレーム対応方針、価格変更の判断など、定型作業ではなく<strong className="text-navy-900">「判断を伴う業務」</strong>に絞って洗い出すことがポイントです。
              </p>
            </div>

            {/* Step 2 */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-accent text-white text-sm font-bold w-8 h-8 rounded-full flex items-center justify-center shrink-0">2</span>
                <h3 className="text-lg font-bold text-navy-900">SOPとプレイブックを分離して整備する</h3>
              </div>
              <p className="text-gray-700 leading-relaxed ml-11 mb-4">
                洗い出した業務を「手順（SOP）」と「判断基準（プレイブック）」に分けて整理します。
              </p>
              <div className="ml-11 grid sm:grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-5">
                  <p className="text-sm font-bold text-navy-900 mb-2">SOP（手順書）</p>
                  <p className="text-sm text-gray-600">「何を、どの順番で、どうやるか」を記録。商品登録手順、受注処理フローなど。</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-5">
                  <p className="text-sm font-bold text-navy-900 mb-2">プレイブック（判断基準書）</p>
                  <p className="text-sm text-gray-600">「どういう状況で、なぜ、どう判断するか」を記録。広告停止基準、値下げ判断基準など。</p>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-accent text-white text-sm font-bold w-8 h-8 rounded-full flex items-center justify-center shrink-0">3</span>
                <h3 className="text-lg font-bold text-navy-900">RACIで意思決定権を明確化する</h3>
              </div>
              <p className="text-gray-700 leading-relaxed ml-11">
                各業務について「誰が実行するか（R）」「誰が最終決定するか（A）」「誰に相談するか（C）」「誰に報告するか（I）」を定義します。属人化の多くは「誰が決めるか曖昧」なために起きています。RACIで決定権を明確にすることで、担当者が変わっても意思決定が止まらない体制をつくります。
              </p>
            </div>

            {/* Step 4 */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-accent text-white text-sm font-bold w-8 h-8 rounded-full flex items-center justify-center shrink-0">4</span>
                <h3 className="text-lg font-bold text-navy-900">施策履歴・会議メモ・判断理由を記録する</h3>
              </div>
              <p className="text-gray-700 leading-relaxed ml-11">
                日々の運営で行った施策、会議での議論、判断の理由を記録として残します。重要なのは「何をしたか」だけでなく<strong className="text-navy-900">「なぜそうしたか」「結果どうなったか」</strong>まで記録すること。この蓄積が、後続の担当者にとって最も価値のあるナレッジになります。
              </p>
            </div>

            {/* Step 5 */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-accent text-white text-sm font-bold w-8 h-8 rounded-full flex items-center justify-center shrink-0">5</span>
                <h3 className="text-lg font-bold text-navy-900">NotebookLMで情報を集約・検索可能にする</h3>
              </div>
              <p className="text-gray-700 leading-relaxed ml-11">
                蓄積したSOP、プレイブック、施策履歴、会議メモをNotebookLMに取り込みます。これにより、「去年のセール施策で何をやったか」「この商品カテゴリの広告停止基準は？」といった質問に、AIが蓄積情報をもとに回答できる状態をつくれます。
              </p>
            </div>

            {/* Step 6 */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-accent text-white text-sm font-bold w-8 h-8 rounded-full flex items-center justify-center shrink-0">6</span>
                <h3 className="text-lg font-bold text-navy-900">引き継ぎ時にNotebookLMを活用する</h3>
              </div>
              <p className="text-gray-700 leading-relaxed ml-11">
                担当者交代時、新任者はNotebookLMに質問しながら業務をキャッチアップできます。「前任者がこの判断をした理由は？」「このイベントの過去の対応は？」——従来は前任者に直接聞くしかなかった情報を、AIを通じていつでも参照できる状態をつくります。
              </p>
            </div>
          </section>

          {/* Summary */}
          <section id="summary" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. まとめ
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              EC運営の属人化は、「判断プロセスの暗黙知化」「仕組み化の時間不足」「教育設計の欠落」という3つの構造的な原因から生じます。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              これを解消するには、SOPで手順を標準化し、プレイブックで判断基準を言語化し、RACIで意思決定権を明確にし、NotebookLMで蓄積した情報を検索・再利用可能にする——この<strong className="text-navy-900">「記録→整理→標準化→再利用」</strong>のサイクルを回すことが重要です。
            </p>

            <div className="bg-navy-900 text-white rounded-xl p-8">
              <p className="font-bold text-lg mb-4">属人化解消の4ステージ</p>
              <div className="grid sm:grid-cols-4 gap-4">
                {[
                  { stage: "記録", desc: "施策・判断・結果を残す" },
                  { stage: "整理", desc: "SOPとプレイブックに分離" },
                  { stage: "標準化", desc: "RACIで責任と権限を定義" },
                  { stage: "再利用", desc: "AIで検索・引き継ぎに活用" },
                ].map((s, i) => (
                  <div key={s.stage} className="text-center">
                    <span className="text-accent font-bold text-2xl">{String(i + 1).padStart(2, "0")}</span>
                    <p className="font-bold mt-2">{s.stage}</p>
                    <p className="text-sm text-gray-400 mt-1">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-gray-700 leading-relaxed mt-8">
              属人化の解消は一朝一夕にはいきませんが、まずは「どの業務が属人化しているか」を可視化することから始められます。小さく始めて、着実に仕組みを積み上げていくことが、再現可能なEC運営体制への第一歩です。
            </p>
          </section>

          {/* References */}
          <section className="border-t border-gray-200 pt-8 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">参考文献</p>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>
                <a href="https://www.commercepick.com/archives/67322" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">
                  コマースピック「EC立ち上げ時の苦労に関する調査」（2025年）
                </a>
              </li>
              <li>
                <a href="https://prtimes.jp/main/html/rd/p/000000002.000163598.html" target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">
                  PR TIMES「業務属人化に関する実態調査」（2025年）
                </a>
              </li>
            </ul>
          </section>

          {/* Back to Blog */}
          <div className="text-center">
            <Link
              href="/blog"
              className="inline-block text-sm font-medium text-accent border border-accent px-6 py-2.5 rounded-lg hover:bg-accent hover:text-white transition-colors"
            >
              コラム一覧に戻る
            </Link>
          </div>

        </div>
      </article>

      <CTASection />
    </>
  );
}
