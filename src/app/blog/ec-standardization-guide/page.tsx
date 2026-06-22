import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "EC運用ルールを標準化するには？属人化を防ぐ仕組みの作り方",
  description:
    "EC運営の標準化を実践レベルで解説。商品登録の命名規則、広告運用の判断基準、セール準備チェックリストなど、SOP・プレイブックの具体的な作り方と定着のコツを紹介します。",
  openGraph: {
    title: "EC運用ルールを標準化するには？属人化を防ぐ仕組みの作り方",
    description:
      "EC標準化の実践方法を解説。SOP・プレイブックの作り方、モール別の命名規則、判断基準の言語化まで。",
    type: "article",
    publishedTime: "2026-04-10",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "EC運用ルールを標準化するには？属人化を防ぐ仕組みの作り方",
  datePublished: "2026-04-10",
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
    "EC運営の標準化を実践レベルで解説。商品登録の命名規則、広告運用の判断基準、セール準備チェックリストなど、SOP・プレイブックの具体的な作り方と定着のコツを紹介します。",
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
              標準化・仕組み化
            </span>
            <time dateTime="2026-04-10" className="text-gray-400">
              2026.04.10
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            EC運用ルールを標準化するには？
            <br className="hidden md:inline" />
            属人化を防ぐ仕組みの作り方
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
              <li><a href="#what-is" className="hover:text-accent transition-colors">1. EC標準化とは何か？マニュアル化との違い</a></li>
              <li><a href="#areas" className="hover:text-accent transition-colors">2. 標準化すべきEC業務の6領域</a></li>
              <li><a href="#naming" className="hover:text-accent transition-colors">3. 【実例】商品登録の命名規則・テンプレート</a></li>
              <li><a href="#sop" className="hover:text-accent transition-colors">4. 読まれるSOPの作り方</a></li>
              <li><a href="#playbook" className="hover:text-accent transition-colors">5. プレイブックで「判断基準」を言語化する</a></li>
              <li><a href="#checklist" className="hover:text-accent transition-colors">6. 【実例】セール準備チェックリスト</a></li>
              <li><a href="#stick" className="hover:text-accent transition-colors">7. 標準化を定着させる5つのコツ</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">8. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="what-is" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. EC標準化とは何か？マニュアル化との違い
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              EC運営における標準化とは、<strong className="text-navy-900">「誰がやっても同じアウトプットが出るように、やり方・判断基準・ルールを統一すること」</strong>です。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              よく混同されるのが「マニュアル化」ですが、この2つは明確に異なります。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">概念</th>
                    <th className="px-4 py-3 text-left font-medium">やること</th>
                    <th className="px-4 py-3 text-left font-medium">解決する問題</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["マニュアル化", "手順を文書に書き出す", "「やり方がわからない」"],
                    ["標準化", "ルール・判断基準・品質水準を統一する", "「人によってバラバラになる」"],
                  ].map((row) => (
                    <tr key={row[0]} className="border-t border-gray-200">
                      {row.map((cell, i) => (
                        <td key={i} className="px-4 py-3 text-gray-700">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              マニュアルを作っても標準化されていないケースは多くあります。たとえば、商品登録のマニュアルがあっても<strong className="text-navy-900">命名規則が決まっていなければ、担当者ごとにタイトルの書き方がバラバラ</strong>になります。広告運用のマニュアルがあっても、ROAS低下時の判断基準がなければ、結局ベテランに確認しないと動けません。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">標準化が属人化を防ぐ3つの層</h3>

            {[
              {
                num: "1",
                title: "手順の標準化",
                body: "「やり方がわからない」を解消します。商品登録、レポート作成、セール設定など、定型業務の手順を統一します。",
              },
              {
                num: "2",
                title: "判断基準の標準化",
                body: "「自分では判断できない」を解消します。ROAS低下時の対応、価格変更の承認基準、在庫発注のタイミングなど、意思決定の基準を言語化します。これが最も重要な層です。",
              },
              {
                num: "3",
                title: "ルール・権限の標準化",
                body: "「どこまでやっていいかわからない」を解消します。担当者が自律的に動ける範囲を明確にし、承認が必要なラインを設定します。",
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
                標準化されていない業務は、<strong className="text-navy-900">人を増やしても品質が下がる</strong>状態です。逆に標準化されていれば、新人が短期間で戦力化でき、外注にも切り出しやすく、多店舗展開時にもルールをコピーできます。
              </p>
            </div>
          </section>

          {/* Section 2 */}
          <section id="areas" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. 標準化すべきEC業務の6領域
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              EC運営のすべてを一度に標準化する必要はありません。<strong className="text-navy-900">属人化リスクが高く、品質のバラつきが売上に直結する領域</strong>から優先的に取り組みましょう。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">領域</th>
                    <th className="px-4 py-3 text-left font-medium">標準化すべき内容</th>
                    <th className="px-4 py-3 text-left font-medium">標準化しないとどうなるか</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["商品登録", "命名規則、画像仕様、説明文テンプレート、SKU採番ルール", "モールごと・担当者ごとにバラバラな商品ページになる"],
                    ["価格変更", "承認フロー、値引き上限、競合対抗ルール", "利益を割る値引きが発生、価格設定が属人判断に"],
                    ["広告運用", "ROAS基準、予算配分ルール、停止・増額の判断基準", "担当者交代で広告効率が急落する"],
                    ["セール・販促", "準備チェックリスト、参加基準、値引率の上限", "設定ミス・準備漏れが頻発する"],
                    ["レポート・報告", "KPI定義、報告頻度、レポートフォーマット", "報告内容が属人的で、比較・蓄積ができない"],
                    ["在庫管理", "発注点、安全在庫、欠品時対応フロー", "売り越しや過剰在庫が繰り返される"],
                  ].map((row) => (
                    <tr key={row[0]} className="border-t border-gray-200">
                      {row.map((cell, i) => (
                        <td key={i} className="px-4 py-3 text-gray-700">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">おすすめの着手順序：</strong>まず「商品登録」の命名規則から始めるのが効果的です。最もルール化しやすく、効果が目に見えやすい領域です。次に「広告運用」の判断基準、「セール準備」のチェックリストと進めましょう。
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section id="naming" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. 【実例】商品登録の命名規則・テンプレート
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              商品登録は、標準化の効果が最も出やすい領域です。<strong className="text-navy-900">モール別の命名規則を決めるだけで、担当者間のバラつき・SEO品質のムラ・修正コスト</strong>を大幅に減らせます。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">モール別・商品タイトルの命名規則</h3>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">モール</th>
                    <th className="px-4 py-3 text-left font-medium">推奨フォーマット</th>
                    <th className="px-4 py-3 text-left font-medium">注意点</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Amazon", "メーカー名 ブランド名 商品名 仕様 型番", "全角50文字以内、宣伝文句禁止、半角スペース区切り"],
                    ["楽天（衣類）", "ブランド名_商品名_対象性別_シーズン_仕様_色_サイズ", "セール時は先頭に【◎%OFF】を追記"],
                    ["楽天（食品）", "メーカー名_ブランド名_商品名_仕様_内容量_数量", "アレルギー情報は説明文に記載"],
                    ["Yahoo!", "楽天に準拠、テンプレート1個のみ", "HTMLタグ制約が楽天と異なる点に注意"],
                  ].map((row) => (
                    <tr key={row[0]} className="border-t border-gray-200">
                      {row.map((cell, i) => (
                        <td key={i} className="px-4 py-3 text-gray-700">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="text-lg font-bold text-navy-900 mb-4">表記ルール（全モール共通）</h3>
            <ul className="space-y-3 mb-8">
              {[
                "英数字・ハイフンは半角、カタカナは全角で統一",
                "キーワード区切りは半角スペース",
                "機種依存文字（①②など）は使用禁止",
                "商品と関係のないキーワード（他社ブランド名など）は入れない",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="text-lg font-bold text-navy-900 mb-4">商品説明文テンプレート</h3>
            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <div className="space-y-4 text-sm text-gray-700">
                <div>
                  <p className="font-bold text-navy-900">1段落目：商品の概要</p>
                  <p className="text-gray-600">何であるか、誰向けか</p>
                </div>
                <div>
                  <p className="font-bold text-navy-900">2段落目：特徴・メリット</p>
                  <p className="text-gray-600">なぜこの商品が良いのか（3つ程度に絞る）</p>
                </div>
                <div>
                  <p className="font-bold text-navy-900">3段落目：仕様・スペック</p>
                  <p className="text-gray-600">サイズ、素材、重量、容量など</p>
                </div>
                <div>
                  <p className="font-bold text-navy-900">4段落目：使用方法・注意事項</p>
                  <p className="text-gray-600">使い方、保管方法、注意点</p>
                </div>
              </div>
            </div>

            <h3 className="text-lg font-bold text-navy-900 mb-4">SKU命名規則の例</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              SKUコードも規則的に採番することで、在庫管理の精度と検索性が向上します。
            </p>
            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed mb-3">
                <strong className="text-navy-900">構成：</strong>カテゴリ-カラー-サイズ
              </p>
              <div className="space-y-1 text-sm text-gray-600">
                <p>例：<code className="bg-gray-200 px-2 py-0.5 rounded text-navy-900">AP-BK-M</code>（アパレル-ブラック-Mサイズ）</p>
                <p>例：<code className="bg-gray-200 px-2 py-0.5 rounded text-navy-900">FD-GR-500</code>（食品-グリーン-500g）</p>
                <p>例：<code className="bg-gray-200 px-2 py-0.5 rounded text-navy-900">HM-WH-SET3</code>（雑貨-ホワイト-3個セット）</p>
              </div>
            </div>
          </section>

          {/* Section 4 */}
          <section id="sop" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. 読まれるSOPの作り方
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              SOP（Standard Operating Procedure＝標準作業手順書）は、<strong className="text-navy-900">特定の業務を確実に実行するための具体的な手順書</strong>です。ただし、作り方を間違えると「誰にも読まれないドキュメント」になります。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">SOPの3つのフォーマット</h3>
            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">形式</th>
                    <th className="px-4 py-3 text-left font-medium">最適な業務</th>
                    <th className="px-4 py-3 text-left font-medium">特徴</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["ステップ式", "商品登録、在庫確認など定型業務", "箇条書きで短く区切る。最もシンプル"],
                    ["フローチャート式", "価格変更承認、返品対応など判断分岐がある業務", "条件分岐を図解で可視化"],
                    ["階層式", "セール準備、新商品立ち上げなど複雑な業務", "大工程→中工程→小工程に構造化"],
                  ].map((row) => (
                    <tr key={row[0]} className="border-t border-gray-200">
                      {row.map((cell, i) => (
                        <td key={i} className="px-4 py-3 text-gray-700">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="text-lg font-bold text-navy-900 mb-4">SOP作成の5ステップ</h3>
            {[
              {
                num: "1",
                title: "対象業務の優先順位をつける",
                body: "すべての業務のSOPを一度に作ろうとしないでください。「事故リスクが高い」「頻度が高い」「属人化度が高い」の3軸で優先度を判断し、上位3〜5件から着手しましょう。",
              },
              {
                num: "2",
                title: "「誰が・いつ・何のために」使うかを明確にする",
                body: "SOPの冒頭に「対象者」「利用場面」「前提条件」を明記します。これが曖昧なSOPは、誰にも使われません。",
              },
              {
                num: "3",
                title: "業務に合ったフォーマットを選ぶ",
                body: "定型作業ならステップ式、判断分岐があればフローチャート式、複雑な業務なら階層式。業務の特性に合わないフォーマットで書くと、読みにくくなります。",
              },
              {
                num: "4",
                title: "「1ステップ1動作」で記述する",
                body: "主語・動作・判断基準を明確に書きます。「確認する」ではなく「楽天RMSの在庫管理画面で、対象SKUの在庫数が発注点（30個）を下回っていないか確認する」のように、具体的に書きましょう。",
              },
              {
                num: "5",
                title: "定期的な見直しルールを組み込む",
                body: "「誰が」「いつ」「どのように」見直すかを、SOP自体に記載します。見直しルールがないSOPは、すぐに現実と乖離して使われなくなります。",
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

            <h3 className="text-lg font-bold text-navy-900 mb-4">「読まれるSOP」にする5つのコツ</h3>
            <ul className="space-y-3 mb-6">
              {[
                "文字だらけにしない ─ 画像・スクリーンショット・動画を活用する",
                "過度な詳細を避ける ─ 担当者の判断余地を残す（機械的実行を防止）",
                "ベテランと新人の両視点で書く ─ 暗黙知＋「わからない」ポイントを両方入れる",
                "専門用語を避ける ─ 解釈のズレが起きない表現を選ぶ",
                "最初から完璧を求めない ─ 60〜70%の完成度でスタートし、運用しながらブラッシュアップ",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">動画SOPも効果的です。</strong>Loomなどの画面録画ツールを使えば、管理画面の操作手順を動画で残せます。テキストでは伝えにくい画面操作も、動画なら数分で共有可能です。
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section id="playbook" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. プレイブックで「判断基準」を言語化する
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              SOPが「手順（How）」を示すのに対し、プレイブックは<strong className="text-navy-900">「判断基準（When / What / Why）」を示す</strong>ものです。ベテラン担当者の頭の中にある暗黙の判断ロジックを、形式知に変換します。
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              EC運営で「結局あの人に聞かないとわからない」が起きるのは、手順ではなく<strong className="text-navy-900">判断基準が共有されていない</strong>からです。プレイブックはこの問題を解決します。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">広告運用プレイブックの例</h3>
            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">状況（IF）</th>
                    <th className="px-4 py-3 text-left font-medium">判断基準</th>
                    <th className="px-4 py-3 text-left font-medium">アクション（THEN）</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["ROAS 500%以上", "好調", "予算を20%増額し、類似キーワードを追加"],
                    ["ROAS 300〜500%", "適正", "現状維持。キーワードの微調整のみ"],
                    ["ROAS 250〜300%", "注意", "入札額を10%引き下げ、ターゲティングを見直す"],
                    ["ROAS 250%未満が3日連続", "要改善", "キャンペーンを一時停止し、原因を分析"],
                    ["CPC前週比+20%以上", "競合変動", "競合の出稿状況を調査し、入札戦略を再検討"],
                  ].map((row) => (
                    <tr key={row[0]} className="border-t border-gray-200">
                      {row.map((cell, i) => (
                        <td key={i} className="px-4 py-3 text-gray-700">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="text-lg font-bold text-navy-900 mb-4">在庫管理プレイブックの例</h3>
            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">状況（IF）</th>
                    <th className="px-4 py-3 text-left font-medium">アクション（THEN）</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["在庫が発注点を下回った", "即日で発注処理を実施"],
                    ["季節商品の残在庫がシーズン終了1ヶ月前時点で予測の150%以上", "値引き販売を開始（10%→20%→30%と段階的に）"],
                    ["特定SKUの在庫回転率が全体平均の50%以下", "仕入れ数量の見直し、または販促強化の判断会議を設定"],
                    ["欠品が発生した", "即時ページ非表示→仕入先に緊急連絡→予約注文者に納期連絡"],
                  ].map((row) => (
                    <tr key={row[0]} className="border-t border-gray-200">
                      {row.map((cell, i) => (
                        <td key={i} className="px-4 py-3 text-gray-700">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="text-lg font-bold text-navy-900 mb-4">価格変更プレイブックの例</h3>
            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">変更内容</th>
                    <th className="px-4 py-3 text-left font-medium">承認ルール</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["定価の変更", "上長承認が必須"],
                    ["セール値引き（10%以内）", "担当者の判断で実施可"],
                    ["セール値引き（10%超）", "上長承認が必須"],
                    ["競合対抗の値引き", "事前設定した下限価格まで担当者判断可"],
                  ].map((row) => (
                    <tr key={row[0]} className="border-t border-gray-200">
                      {row.map((cell, i) => (
                        <td key={i} className="px-4 py-3 text-gray-700">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">プレイブックの本質は「If-Then」の言語化です。</strong>「こういう状況になったら、こう判断する」を事前に決めておくことで、ベテランがいなくても同じ水準の意思決定ができるようになります。
              </p>
            </div>
          </section>

          {/* Section 6 */}
          <section id="checklist" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. 【実例】セール準備チェックリスト
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              楽天スーパーSALE、お買い物マラソン、Amazonプライムデー、Qoo10メガ割など、<strong className="text-navy-900">セール準備の抜け漏れは売上機会の損失に直結</strong>します。タイムライン式のチェックリストで標準化しましょう。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">14日前</h3>
            <ul className="space-y-2 mb-6">
              {[
                "対象商品の選定（売上TOP商品＋在庫過多商品）",
                "直近1ヶ月の売上・アクセスデータで注力商品を特定",
                "値引率・クーポン設計（粗利率20%以上を確保）",
                "在庫数の確認と追加発注の判断",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700 text-sm">
                  <span className="w-4 h-4 border-2 border-gray-300 rounded mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="text-lg font-bold text-navy-900 mb-4">7日前</h3>
            <ul className="space-y-2 mb-6">
              {[
                "商品タイトルにイベント名・割引率を追記",
                "バナー・特集ページの制作依頼",
                "広告入稿（リスティング広告・モール内広告）",
                "メルマガ・SNS告知文の作成",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700 text-sm">
                  <span className="w-4 h-4 border-2 border-gray-300 rounded mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="text-lg font-bold text-navy-900 mb-4">3日前</h3>
            <ul className="space-y-2 mb-6">
              {[
                "サムネイル画像の在庫整合性を確認（在庫がある色・サイズのみ掲載）",
                "配送情報の全ページ表示を確認",
                "価格反映のテスト（プレビューで確認）",
                "ポイント設定・クーポン設定の最終確認",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700 text-sm">
                  <span className="w-4 h-4 border-2 border-gray-300 rounded mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="text-lg font-bold text-navy-900 mb-4">当日</h3>
            <ul className="space-y-2 mb-6">
              {[
                "価格・クーポンの最終反映を確認",
                "広告配信の開始を確認",
                "SNS告知の投稿",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700 text-sm">
                  <span className="w-4 h-4 border-2 border-gray-300 rounded mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="text-lg font-bold text-navy-900 mb-4">終了後（翌営業日）</h3>
            <ul className="space-y-2 mb-6">
              {[
                "価格・タイトルの原状復帰",
                "売上実績・目標達成率の集計",
                "広告費対効果の分析",
                "振り返りレポートの作成・チーム共有",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700 text-sm">
                  <span className="w-4 h-4 border-2 border-gray-300 rounded mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">このチェックリストをGoogleスプレッドシートやNotionに入れ、セールごとにコピーして使い回す</strong>のが実用的です。過去のセール実績もシートに蓄積していけば、次回の判断材料になります。
              </p>
            </div>
          </section>

          {/* Section 7 */}
          <section id="stick" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. 標準化を定着させる5つのコツ
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              ルールやSOPを作っても、<strong className="text-navy-900">使われなければ意味がありません</strong>。標準化が定着しない原因は大きく3段階あります。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">深刻度</th>
                    <th className="px-4 py-3 text-left font-medium">問題</th>
                    <th className="px-4 py-3 text-left font-medium">対策</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["レベル1", "ルール・ドキュメントが使いにくい", "フォーマットの改善、検索しやすい構造化"],
                    ["レベル2", "いつ使えばよいか理解していない", "業務フローへの組み込み、チェックリスト化"],
                    ["レベル3", "標準化の必要性自体を理解していない", "目的の周知、成功事例の共有"],
                  ].map((row) => (
                    <tr key={row[0]} className="border-t border-gray-200">
                      {row.map((cell, i) => (
                        <td key={i} className="px-4 py-3 text-gray-700">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-gray-700 leading-relaxed mb-8">
              これらの問題を防ぐための、5つの具体的な施策を紹介します。
            </p>

            {[
              {
                num: "1",
                title: "現場の担当者を巻き込んで作る",
                body: "SOP・ルールの作成に現場担当者を参加させることが最も重要です。管理者だけで作ったルールは現場にフィットしません。ベテランのノウハウと、新人の「ここがわからない」という視点を両方取り入れましょう。",
              },
              {
                num: "2",
                title: "四半期ごとのレビューサイクルを設定する",
                body: "モールのルール変更、商品構成の変化、チーム体制の変更などに合わせて、SOPとルールを定期的に見直します。「誰が・いつ・どの基準で」見直すかを事前にルール化しておくことがポイントです。",
              },
              {
                num: "3",
                title: "オンボーディングに統合する",
                body: "新しいメンバーが入ったとき、最初にSOPに沿って業務を実行する体験を設計します。OJTとSOPをセットで運用することで、標準化された手順が自然に浸透します。",
              },
              {
                num: "4",
                title: "各ルールに「オーナー」を設定する",
                body: "SOP・ルールごとに責任者（オーナー）を明確にします。更新権限と更新義務をセットで付与し、「このルールは誰の責任か」を常に明確にしておきます。",
              },
              {
                num: "5",
                title: "NotebookLMで検索性を高める",
                body: "作成したSOPやルールをNotebookLMにアップロードすると、チームメンバーがAIに質問しながら必要な手順を探せるようになります。ドキュメントが増えても「見つけられない」問題を防げます。",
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
          </section>

          {/* Section 8: まとめ */}
          <section id="summary" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              8. まとめ
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              EC標準化の目的は、<strong className="text-navy-900">「誰がやっても同じ品質・同じ判断ができる状態」</strong>をつくることです。マニュアルを書くだけでは標準化にはなりません。手順・判断基準・権限の3層で仕組みを設計しましょう。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "標準化の本質",
                    value: "手順だけでなく、判断基準とルールを統一すること",
                  },
                  {
                    label: "最初に取り組む領域",
                    value: "商品登録の命名規則が最も着手しやすい",
                  },
                  {
                    label: "SOPの鍵",
                    value: "「1ステップ1動作」で具体的に。60%の完成度でスタート",
                  },
                  {
                    label: "プレイブック",
                    value: "If-Then形式でベテランの判断ロジックを言語化する",
                  },
                  {
                    label: "定着のコツ",
                    value: "現場を巻き込む、オーナーを決める、四半期で見直す",
                  },
                  {
                    label: "ツール活用",
                    value: "Notion・Loom・NotebookLMで作成・共有・検索を効率化",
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
