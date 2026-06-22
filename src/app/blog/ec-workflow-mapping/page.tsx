import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "EC業務整理のやり方｜忙しいのに改善できない状態を見える化する方法",
  description:
    "EC運営が忙しいのに改善できない原因を構造的に解説。業務棚卸しの5ステップ、ECRS分析、タスクマップの作り方まで、自動化・標準化の前提となる業務整理の実践方法を紹介します。",
  openGraph: {
    title: "EC業務整理のやり方｜忙しいのに改善できない状態を見える化する方法",
    description:
      "EC運営の業務棚卸し・可視化の実践方法を解説。改善・自動化の前に必要な業務整理の進め方を紹介。",
    type: "article",
    publishedTime: "2026-04-09",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "EC業務整理のやり方｜忙しいのに改善できない状態を見える化する方法",
  datePublished: "2026-04-09",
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
    "EC運営が忙しいのに改善できない原因を構造的に解説。業務棚卸しの5ステップ、ECRS分析、タスクマップの作り方まで、自動化・標準化の前提となる業務整理の実践方法を紹介します。",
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
              業務整理・見える化
            </span>
            <time dateTime="2026-04-09" className="text-gray-400">
              2026.04.09
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            EC業務整理のやり方｜
            <br className="hidden md:inline" />
            忙しいのに改善できない状態を見える化する方法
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
              <li><a href="#why-busy" className="hover:text-accent transition-colors">1. なぜEC運営は「忙しいのに改善できない」のか</a></li>
              <li><a href="#what-is" className="hover:text-accent transition-colors">2. 業務整理とは何か？改善・自動化との違い</a></li>
              <li><a href="#steps" className="hover:text-accent transition-colors">3. EC業務整理の5ステップ</a></li>
              <li><a href="#task-map" className="hover:text-accent transition-colors">4. EC業務タスクマップ（カテゴリ別一覧）</a></li>
              <li><a href="#ecrs" className="hover:text-accent transition-colors">5. ECRS分析でムダを見つける方法</a></li>
              <li><a href="#hidden" className="hover:text-accent transition-colors">6. 見落としがちな「隠れた業務」の洗い出し方</a></li>
              <li><a href="#mistakes" className="hover:text-accent transition-colors">7. 業務整理でよくある失敗パターン</a></li>
              <li><a href="#after" className="hover:text-accent transition-colors">8. 整理した後、どう活かすか</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">9. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="why-busy" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. なぜEC運営は「忙しいのに改善できない」のか
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              EC運営の現場では、<strong className="text-navy-900">「毎日忙しいのに、売上が伸びない」「改善したいが、改善に着手する時間がない」</strong>という声が非常に多く聞かれます。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              これは担当者の努力不足ではなく、EC運営という業務そのものが持つ構造的な問題です。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">改善できない4つの構造的な理由</h3>

            {[
              {
                title: "業務範囲が広すぎる",
                body: "商品登録、画像編集、広告運用、データ分析、在庫管理、販促設定、SNS運用。EC担当者は1日の中でまったく異なる種類の業務を次々とこなす必要があります。中小企業では1〜2人で運営しているケースも多く、1人あたりの業務量が膨大になります。",
              },
              {
                title: "多店舗展開で同じ作業が倍増する",
                body: "楽天・Amazon・Yahoo!ショッピング・Qoo10・自社ECなど複数モールを運営すると、商品登録・在庫連動・セール設定などの作業がモールの数だけ発生します。モールごとにフォーマットやルールが異なるため、単純にコピーするだけでは済みません。",
              },
              {
                title: "「目の前の対応」に追われる",
                body: "モールからの通知対応、セール設定の締め切り、在庫トラブル、システム障害。日々の運営は「発生ベース」で動くことが多く、売上を伸ばすための施策よりも、運営を維持するための作業に時間が奪われます。",
              },
              {
                title: "誰が何にどれだけ時間を使っているかが見えない",
                body: "業務の全体像が可視化されていないため、どこがボトルネックかわかりません。担当者本人も「何にどれくらい時間を使っているか」を正確に把握しておらず、「忙しい」が定常状態になります。",
              },
            ].map((item) => (
              <div key={item.title} className="mb-6">
                <h4 className="text-base font-bold text-navy-900 mb-2 flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  {item.title}
                </h4>
                <p className="text-gray-700 leading-relaxed ml-[1.125rem]">{item.body}</p>
              </div>
            ))}

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                この悪循環を断ち切る最初の一手が、<strong className="text-navy-900">「業務整理」=現状を見える化すること</strong>です。見えないものは改善できません。まず全体像を把握することが、すべての改善の出発点になります。
              </p>
            </div>
          </section>

          {/* Section 2 */}
          <section id="what-is" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. 業務整理とは何か？改善・自動化との違い
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              業務整理とは、<strong className="text-navy-900">現在行っている業務をすべて洗い出し、分類・構造化して「見える状態」にすること</strong>です。業務改善や自動化とは異なる、それらの前提条件となるステップです。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">フェーズ</th>
                    <th className="px-4 py-3 text-left font-medium">やること</th>
                    <th className="px-4 py-3 text-left font-medium">目的</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["業務整理（本記事）", "業務を洗い出し、分類・可視化する", "現状を正しく把握する"],
                    ["業務改善", "課題を発見し、より良い方法に変える", "ムダを減らし成果を上げる"],
                    ["業務標準化", "改善した業務をマニュアル化・ルール化する", "誰でもできる状態をつくる"],
                    ["業務自動化", "定型業務をツール・システムで自動実行する", "人手を減らし時間を生む"],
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
                <strong className="text-navy-900">業務整理はすべての起点です。</strong>改善も、標準化も、自動化も、「いま何をやっているか」が見えていなければ正しい判断ができません。逆に言えば、業務整理さえ終われば、次に何をすべきかは自然と見えてきます。
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section id="steps" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. EC業務整理の5ステップ
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              業務整理は難しい作業ではありません。<strong className="text-navy-900">正しい順番で、正しい粒度で進める</strong>ことが大切です。
            </p>

            {[
              {
                num: "1",
                title: "タスクの棚卸し ─ すべて書き出す",
                body: "まず、EC運営で行っているすべての業務を書き出します。日次・週次・月次・セール時・不定期など、あらゆるサイクルの業務を漏れなくリストアップしましょう。",
                detail: "この段階では「必要かどうか」の判断は保留し、とにかく可視化を優先します。付箋紙に書き出してからスプレッドシートに転記する方法も効果的です。「一枚の付箋に一つの業務」を徹底することで、粒度を揃えやすくなります。",
              },
              {
                num: "2",
                title: "属性を付与する ─ 分類・計測する",
                body: "洗い出した業務に「頻度」「1回あたりの所要時間」「月間工数」「担当者」「対象モール」「難易度」の属性を付与します。",
                detail: "特に重要なのは「頻度×所要時間＝月間工数」の算出です。これがあるかないかで、改善のインパクトを定量的に判断できるかどうかが決まります。",
              },
              {
                num: "3",
                title: "カテゴリで整理する ─ 全体像を構造化する",
                body: "属性を付けた業務を「商品管理」「販促」「広告」「分析」「在庫」などのカテゴリに分類します。カテゴリごとに月間工数を合算すると、どの領域に時間が偏っているかが一目でわかります。",
                detail: "モール別（楽天・Amazon・Yahoo!等）の切り口でも整理すると、特定モールで重複している作業が浮かび上がります。",
              },
              {
                num: "4",
                title: "ムダ・重複・属人化をあぶり出す",
                body: "分類した業務の中から、「複数モールで重複している作業」「特定の人にしかできない業務」「成果に寄与していない時間消費型業務」「そもそも不要になっている業務」を洗い出します。",
                detail: "ここで見つかった問題点が、改善・標準化・自動化の対象候補になります。",
              },
              {
                num: "5",
                title: "優先順位をつけて実行計画を立てる",
                body: "「月間工数が大きい」×「改善の難易度が低い」業務から着手するのが基本です。短期で成果が出る「クイックウィン」を先に実行し、中長期的なテーマは別途ロードマップ化しましょう。",
                detail: "完璧な計画は不要です。まず1つの業務を改善し、その成功体験をチームで共有することが、継続的な改善文化の第一歩になります。",
              },
            ].map((item) => (
              <div key={item.num} className="mb-10">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-accent text-white text-sm font-bold w-7 h-7 rounded-full flex items-center justify-center shrink-0">{item.num}</span>
                  <h3 className="text-base font-bold text-navy-900">{item.title}</h3>
                </div>
                <p className="text-gray-700 leading-relaxed ml-10 mb-2">{item.body}</p>
                <p className="text-gray-700 leading-relaxed ml-10">{item.detail}</p>
              </div>
            ))}

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">棚卸しテンプレートの推奨項目：</strong>No. ／大分類／中分類／業務名／業務内容（詳細）／頻度／1回あたりの所要時間／月間工数／担当者／対象モール／難易度（1〜3）／重要度（1〜3）／備考
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section id="task-map" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. EC業務タスクマップ（カテゴリ別一覧）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              棚卸しの漏れを防ぐために、<strong className="text-navy-900">EC運営で発生する主要な業務をカテゴリ別に整理</strong>しました。自社の棚卸しのチェックリストとして活用してください。
            </p>

            {/* 商品関連 */}
            <h3 className="text-lg font-bold text-navy-900 mb-4">商品関連</h3>
            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">業務名</th>
                    <th className="px-4 py-3 text-left font-medium">内容</th>
                    <th className="px-4 py-3 text-left font-medium">頻度目安</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["商品登録（新規）", "商品情報・画像・説明文の登録", "随時"],
                    ["商品情報更新", "価格変更・仕様変更・説明文修正", "随時"],
                    ["商品画像撮影・編集", "撮影、リサイズ、白抜き、バナー用加工", "新商品入荷時"],
                    ["商品ページ改善", "転換率改善のためのページ修正", "月次〜四半期"],
                    ["CSV作成・一括登録", "モール別フォーマットでのデータ作成", "随時"],
                    ["カテゴリ・タグ設定", "モール内カテゴリ、検索タグの設定", "新商品時"],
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

            {/* 販促関連 */}
            <h3 className="text-lg font-bold text-navy-900 mb-4">販促・プロモーション関連</h3>
            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">業務名</th>
                    <th className="px-4 py-3 text-left font-medium">内容</th>
                    <th className="px-4 py-3 text-left font-medium">頻度目安</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["セール設定", "モール別セール価格・期間設定", "月数回〜セール時"],
                    ["クーポン発行", "クーポン作成・配布条件の設定", "月数回"],
                    ["バナー制作", "セール告知・特集バナーのデザイン", "セール時"],
                    ["メルマガ作成・配信", "ニュースレターの企画・制作・配信", "週1〜月2回"],
                    ["SNS投稿", "Instagram・X・LINE等への投稿", "毎日〜週数回"],
                    ["販促カレンダー管理", "年間販促計画の策定・更新", "月次見直し"],
                    ["イベントエントリー", "モールイベントへの参加申請・設定", "イベント時"],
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

            {/* 広告関連 */}
            <h3 className="text-lg font-bold text-navy-900 mb-4">広告関連</h3>
            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">業務名</th>
                    <th className="px-4 py-3 text-left font-medium">内容</th>
                    <th className="px-4 py-3 text-left font-medium">頻度目安</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["広告入稿", "モール内広告・リスティング広告の入稿", "随時"],
                    ["入札調整", "キーワード入札額の調整", "週次〜毎日"],
                    ["広告レポート確認", "広告効果レポートの確認・分析", "週次"],
                    ["キーワード管理", "検索キーワードの追加・除外・調整", "週次〜月次"],
                    ["広告予算管理", "月次予算の配分・実績管理", "月次"],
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

            {/* 分析関連 */}
            <h3 className="text-lg font-bold text-navy-900 mb-4">分析・レポート関連</h3>
            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">業務名</th>
                    <th className="px-4 py-3 text-left font-medium">内容</th>
                    <th className="px-4 py-3 text-left font-medium">頻度目安</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["売上レポート作成", "モール別・商品別の売上集計", "日次〜週次"],
                    ["アクセス分析", "PV・セッション・転換率の確認", "週次"],
                    ["競合調査", "競合ショップの価格・施策チェック", "週次〜月次"],
                    ["レビュー分析", "顧客レビューの確認・傾向把握", "週次"],
                    ["商品別収益分析", "粗利・利益率の商品別分析", "月次"],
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

            {/* 在庫関連 */}
            <h3 className="text-lg font-bold text-navy-900 mb-4">在庫関連</h3>
            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">業務名</th>
                    <th className="px-4 py-3 text-left font-medium">内容</th>
                    <th className="px-4 py-3 text-left font-medium">頻度目安</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["在庫確認", "現在在庫数の確認", "毎日"],
                    ["在庫連動確認", "モール間の在庫同期状況チェック", "毎日"],
                    ["発注判断", "追加発注の判断・発注処理", "週次〜月次"],
                    ["欠品対応", "欠品商品のページ更新・再入荷設定", "随時"],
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

            {/* その他 */}
            <h3 className="text-lg font-bold text-navy-900 mb-4">その他</h3>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">業務名</th>
                    <th className="px-4 py-3 text-left font-medium">内容</th>
                    <th className="px-4 py-3 text-left font-medium">頻度目安</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["モール管理画面確認", "お知らせ・ルール変更の確認", "毎日"],
                    ["外部パートナー連携", "制作会社・倉庫等との連絡調整", "随時"],
                    ["社内報告・会議", "売上報告・施策共有", "週次〜月次"],
                    ["ツール設定・メンテナンス", "一元管理ツール等の設定変更・保守", "随時"],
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

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">このリストはあくまで出発点です。</strong>自社の棚卸し時にこのリストと照らし合わせ、「自社にはあるがリストにない業務」を追加していくことで、漏れのない業務棚卸しが完成します。
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section id="ecrs" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. ECRS分析でムダを見つける方法
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              業務の棚卸しが完了したら、<strong className="text-navy-900">ECRS（イクルス）の原則</strong>を使って、1つ1つの業務を見直します。E→C→R→Sの順番で問いかけることが重要です。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">原則</th>
                    <th className="px-4 py-3 text-left font-medium">問いかけ</th>
                    <th className="px-4 py-3 text-left font-medium">EC業務での具体例</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["E：Eliminate（排除）", "この業務はなくせないか？", "誰も見ていない社内報告レポートの廃止、効果のない販促施策の停止"],
                    ["C：Combine（結合）", "他の業務とまとめられないか？", "各モール別の売上チェックを一括レポートに統合、撮影と採寸の同時実施"],
                    ["R：Rearrange（入替）", "順序や担当を変えられないか？", "モール別担当から業務別担当への変更、商品登録の順序最適化"],
                    ["S：Simplify（簡素化）", "もっとシンプルにできないか？", "承認フローの簡略化、テンプレート統一による作業削減"],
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

            <h3 className="text-lg font-bold text-navy-900 mb-4">ECRS分析のポイント</h3>
            <ul className="space-y-3 mb-6">
              {[
                "Eが最もコスト削減効果が高い。まず「やめられないか？」から考える",
                "順番を守ること。いきなりSimplify（簡素化）から始めない",
                "E（排除）の判断は慎重に。「この業務がないとどうなるか」を必ず確認する",
                "複数モールで重複している業務はCombine（結合）の有力候補",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">ECRS分析の効果：</strong>ある企業では、ECRS分析の結果、全業務の約15%が「排除」可能、約20%が「結合」可能であることが判明し、ツール導入なしで月間40時間以上の工数削減を実現しました。
              </p>
            </div>
          </section>

          {/* Section 6 */}
          <section id="hidden" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. 見落としがちな「隠れた業務」の洗い出し方
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              EC運営には、<strong className="text-navy-900">誰も工数としてカウントしていない「名もなき業務」</strong>が多く存在します。棚卸しではこうした隠れた業務を意識的に拾い上げることが重要です。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">よくある「隠れた業務」</h3>
            <ul className="space-y-3 mb-8">
              {[
                "モール管理画面のお知らせ確認と、ルール変更への調査・対応",
                "競合ショップの価格・施策の日常的なチェック",
                "ツール間のデータ連携の手動作業（CSVダウンロード→加工→アップロード）",
                "セール前の商品ページ調整と、セール後の元に戻す作業",
                "各モールのポイント設定・クーポン条件の個別調整",
                "社内の他部署への状況報告・説明",
                "外部パートナーとのチャット・メールでの細かいやりとり",
                "在庫数の目視確認・手動での微調整",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="text-lg font-bold text-navy-900 mb-4">隠れた業務を見つける3つの方法</h3>
            {[
              {
                num: "1",
                title: "1日の業務を時間軸で記録する",
                body: "始業から終業まで、30分〜1時間単位で実際にやったことを記録します。1週間続けると、棚卸しリストにない業務が浮かび上がります。",
              },
              {
                num: "2",
                title: "担当者にヒアリングする",
                body: "管理者の想像ではなく、実務担当者に直接聞くことが不可欠です。「リストに載っていないけど、日常的にやっていることはありますか？」という問いかけが有効です。",
              },
              {
                num: "3",
                title: "「割り込み業務」を記録する",
                body: "予定外の割り込み（モールからの緊急通知、トラブル対応、社内問い合わせなど）を1週間記録すると、計画に含まれない業務の実態が見えてきます。",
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

          {/* Section 7 */}
          <section id="mistakes" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. 業務整理でよくある失敗パターン
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              業務整理は正しく進めれば大きな効果がありますが、<strong className="text-navy-900">やり方を間違えると時間だけかかって成果が出ない</strong>という結果になります。
            </p>

            {[
              {
                title: "詳細にしすぎて終わらない",
                body: "最初から細かい粒度で洗い出そうとすると、2〜3か月かかっても完了しません。まず「大分類→中分類」レベルで全体像を把握し、詳細は優先度の高い領域から段階的に掘り下げましょう。",
              },
              {
                title: "業務名を並べるだけで時間・頻度を計測しない",
                body: "タスク名だけ並べても「どこが問題か」は見えません。最低でも「頻度」と「1回あたりの所要時間」は必ず記録してください。月間工数が算出できなければ、改善のインパクトを判断できません。",
              },
              {
                title: "実務担当者を巻き込まない",
                body: "管理者やマネージャーだけで棚卸しをすると、現場の実態と乖離します。「隠れた業務」や「非公式な手順」は現場担当者しか知りません。必ず実務者へのヒアリングを実施しましょう。",
              },
              {
                title: "一度やって終わりにする",
                body: "業務は常に変化します（モールのルール変更、新商品追加、季節変動など）。棚卸し表が古くなると誰も参照しなくなります。四半期に1回など、定期的な見直しをルール化しましょう。",
              },
              {
                title: "対象範囲を決めずに始める",
                body: "スコープが曖昧なまま着手すると議論が発散し、いつまでも終わりません。最初に「どの部門の、どの業務範囲を対象にするか」を明確に決めてから始めてください。",
              },
            ].map((item) => (
              <div key={item.title} className="mb-6">
                <h4 className="text-base font-bold text-navy-900 mb-2 flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  {item.title}
                </h4>
                <p className="text-gray-700 leading-relaxed ml-[1.125rem]">{item.body}</p>
              </div>
            ))}
          </section>

          {/* Section 8 */}
          <section id="after" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              8. 整理した後、どう活かすか
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              業務整理が完了すると、<strong className="text-navy-900">3つの重要な判断</strong>ができるようになります。
            </p>

            {[
              {
                num: "1",
                title: "何をやめるべきかがわかる",
                body: "成果に寄与していない業務を特定し、廃止・縮小できます。ECRS分析のE（排除）で見つけた業務は、ツールも仕組みも不要で、すぐにコスト削減につながります。",
              },
              {
                num: "2",
                title: "何を標準化すべきかがわかる",
                body: "属人化している業務や、人によって手順が異なる業務が見えてきます。これらをマニュアル化・ルール化することで、特定の人に依存しない運営体制をつくれます。",
              },
              {
                num: "3",
                title: "何を自動化すべきかがわかる",
                body: "「定型的」「高頻度」「月間工数が大きい」業務が自動化の有力候補です。業務整理なしにツールを導入するのと、整理後に導入するのでは、成功率がまったく異なります。",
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

            <div className="bg-gray-50 rounded-xl p-6 mt-4">
              <p className="text-sm text-gray-700 leading-relaxed mb-3">
                <strong className="text-navy-900">業務整理 → 改善の全体ステップ</strong>
              </p>
              <div className="flex flex-wrap items-center gap-2 text-sm text-gray-700">
                <span className="bg-accent/10 text-accent font-bold px-3 py-1 rounded-full">業務整理（本記事）</span>
                <span>→</span>
                <span className="bg-gray-100 text-navy-900 font-medium px-3 py-1 rounded-full">標準化</span>
                <span>→</span>
                <span className="bg-gray-100 text-navy-900 font-medium px-3 py-1 rounded-full">自動化</span>
                <span>→</span>
                <span className="bg-gray-100 text-navy-900 font-medium px-3 py-1 rounded-full">継続的改善</span>
              </div>
            </div>
          </section>

          {/* Section 9: まとめ */}
          <section id="summary" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              9. まとめ
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              EC運営が「忙しいのに改善できない」のは、努力不足ではなく、<strong className="text-navy-900">現状が見えていないことが根本原因</strong>です。業務整理は地味な作業ですが、改善・標準化・自動化のすべての出発点になります。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "業務整理の本質",
                    value: "見えないものは改善できない。まず全体像を可視化する",
                  },
                  {
                    label: "棚卸しの鍵",
                    value: "頻度×所要時間＝月間工数の算出が必須",
                  },
                  {
                    label: "ムダの発見法",
                    value: "ECRS分析でE（排除）→C（結合）→R（入替）→S（簡素化）の順に見直す",
                  },
                  {
                    label: "見落とし防止",
                    value: "「隠れた業務」は時間記録とヒアリングで洗い出す",
                  },
                  {
                    label: "よくある失敗",
                    value: "最初から細かくしすぎず、大分類から段階的に掘り下げる",
                  },
                  {
                    label: "次のステップ",
                    value: "整理結果をもとに「やめる・標準化・自動化」を判断する",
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
