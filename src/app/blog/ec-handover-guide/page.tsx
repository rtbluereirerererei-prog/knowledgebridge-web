import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "EC担当者の引き継ぎで成果が落ちる原因とは？失敗しない実践6ステップ",
  description:
    "EC担当者の引き継ぎが失敗する原因と、戦略・KPI・広告・イベント運用まで網羅した実践6ステップを解説。楽天・Amazon・Yahoo!ショッピング・Qoo10の横断引き継ぎ方法も紹介。",
  openGraph: {
    title: "EC担当者の引き継ぎで成果が落ちる原因とは？失敗しない実践6ステップ",
    description:
      "EC担当者の引き継ぎが失敗する原因と、戦略・KPI・広告・イベント運用まで網羅した実践6ステップを解説。",
    type: "article",
    publishedTime: "2026-04-07",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "EC担当者の引き継ぎで成果が落ちる原因とは？失敗しない実践6ステップ",
  datePublished: "2026-04-07",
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
    "EC担当者の引き継ぎが失敗する原因と、戦略・KPI・広告・イベント運用まで網羅した実践6ステップを解説。楽天・Amazon・Yahoo!ショッピング・Qoo10の横断引き継ぎ方法も紹介。",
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
              引き継ぎ・体制構築
            </span>
            <time dateTime="2026-04-07" className="text-gray-400">
              2026.04.07
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            EC担当者の引き継ぎで成果が落ちる原因とは？
            <br className="hidden md:inline" />
            失敗しない実践6ステップ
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
              <li><a href="#reason" className="hover:text-accent transition-colors">1. EC担当者の引き継ぎが失敗しやすい理由</a></li>
              <li><a href="#strategy" className="hover:text-accent transition-colors">2. まず引き継ぐべきは「作業」ではなく「戦略設計」</a></li>
              <li><a href="#kpi" className="hover:text-accent transition-colors">3. KPI・レポート・会議体の引き継ぎ</a></li>
              <li><a href="#ads" className="hover:text-accent transition-colors">4. 広告運用の引き継ぎで残すべきこと</a></li>
              <li><a href="#events" className="hover:text-accent transition-colors">5. モールイベント・販促の引き継ぎは横断で残す</a></li>
              <li><a href="#marketing" className="hover:text-accent transition-colors">6. マーケティング施策の引き継ぎ</a></li>
              <li><a href="#partners" className="hover:text-accent transition-colors">7. 外部パートナー・アカウント・権限の引き継ぎ</a></li>
              <li><a href="#steps" className="hover:text-accent transition-colors">8. EC担当者の引き継ぎを失敗しない6ステップ</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">9. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1: 引き継ぎが失敗しやすい理由 */}
          <section id="reason" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. EC担当者の引き継ぎが失敗しやすい理由
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              EC担当者の引き継ぎが難しい最大の理由は、<strong className="text-navy-900">業務範囲が広いことに加えて、成果を左右する重要な判断が個人の頭の中にあるから</strong>です。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              ページ更新や広告入稿のような表面的な作業は引き継げても、
            </p>
            <ul className="space-y-3 mb-6">
              {[
                "「この商品を優先的に売る理由」",
                "「このイベントでは利益より新規獲得を重視する理由」",
                "「この広告はCPAではなくROASで見ている理由」",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-700 leading-relaxed mb-6">
              こうした<strong className="text-navy-900">判断基準が抜けると、後任者は同じ運営を再現できません</strong>。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              また、EC運営は専門性が高く、広告、分析、販促、商品設計、クリエイティブ改善、モール独自ルールへの対応など、複数の知識が横断的に必要です。少人数で運営している企業ほど、一人の担当者が多くの判断を抱え込みやすく、その結果、引き継ぎ時に「何をどこまで伝えればよいか」が曖昧になります。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              さらに、外部パートナーや広告代理店、制作会社、モール担当者との関係性まで含めると、引き継ぎは単なる社内作業ではなくなります。前任者しか知らない相談先や、過去の経緯を踏まえた調整ルールが共有されていないと、引き継ぎ後の実務が停滞しやすくなります。
            </p>
            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                つまり、<strong className="text-navy-900">引き継ぎが失敗する本質は、業務の移管不足ではなく、判断の移管不足にあります</strong>。
              </p>
            </div>
          </section>

          {/* Section 2: 戦略設計 */}
          <section id="strategy" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. まず引き継ぐべきは「作業」ではなく「戦略設計」
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              EC担当者の引き継ぎで最初に整理すべきなのは、日々のタスク一覧ではありません。先に引き継ぐべきなのは、<strong className="text-navy-900">そのEC事業が何を目標にして、どの順番で成果をつくろうとしているのかという戦略設計</strong>です。
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              たとえば、同じ売上拡大でも、
            </p>
            <ul className="space-y-2 mb-6">
              {[
                "「新規顧客を増やしたいのか」",
                "「既存顧客のLTVを伸ばしたいのか」",
                "「利益率を改善したいのか」",
                "「モール内の検索順位を取りにいきたいのか」",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-700 leading-relaxed mb-8">
              で、打つべき施策は変わります。広告の配分、イベント参加の仕方、商品訴求、クーポン設計、CRM施策も変わるため、ここが曖昧なままでは後任者が正しい判断をしにくくなります。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-6">引き継ぎ時に最初に残すべき戦略設計5項目</h3>

            {/* 5項目 */}
            {[
              {
                num: "1",
                title: "事業目標",
                body: "月商、粗利、在庫消化、LTV、新規比率など、何を成功指標にしているのかを明文化します。",
                detail: "単なる数値だけでなく、「今は利益より新規獲得を優先」「イベント期は売上最大化、通常期は利益率重視」などの運営方針まで残すことが重要です。",
              },
              {
                num: "2",
                title: "顧客戦略",
                body: "誰に売るのか、主力顧客は新規か既存か、どのセグメントにどの訴求を当てているかを整理します。",
                detail: "たとえば楽天とAmazonでは購買行動が異なり、Yahoo!ショッピングではPayPayユーザー、Qoo10ではセール感度の高い層など、チャネルごとの違いも含めて残す必要があります。",
              },
              {
                num: "3",
                title: "商品戦略",
                body: "どの商品を主力とし、どの商品を集客商品・利益商品・育成商品として位置づけているかを整理します。",
                detail: "イベント時に使うSKU、広告をかける商品、レビューを集める商品などの役割分担が曖昧だと、施策の精度が落ちます。",
              },
              {
                num: "4",
                title: "チャネル戦略",
                body: "楽天、Amazon、Yahoo!ショッピング、Qoo10、自社ECなど、それぞれをどう使い分けているかを明文化します。",
                detail: "「楽天はイベントで売上を取りにいく」「Amazonは広告と検索流入で積み上げる」「Yahoo!はポイント施策とCRM」「Qoo10はメガ割で新規獲得」などの思想を言語化しておくことが大切です。",
              },
              {
                num: "5",
                title: "投資方針",
                body: "広告費、クーポン原資、ポイント原資、クリエイティブ制作費など、何にどれだけ投資するかの基準を残します。",
                detail: "「この商品はROAS 500%以上で継続」「イベント期は利益率を多少犠牲にしても検索順位を優先」など、予算判断の軸が共有されているかどうかで、引き継ぎ後の安定度は大きく変わります。",
              },
            ].map((item) => (
              <div key={item.num} className="mb-8">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-accent text-white text-sm font-bold w-7 h-7 rounded-full flex items-center justify-center shrink-0">{item.num}</span>
                  <h4 className="text-base font-bold text-navy-900">{item.title}</h4>
                </div>
                <p className="text-gray-700 leading-relaxed ml-10 mb-2">{item.body}</p>
                <p className="text-gray-700 leading-relaxed ml-10">{item.detail}</p>
              </div>
            ))}

            <div className="bg-gray-50 rounded-xl p-6 mt-8">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">引き継ぎ資料の冒頭には、少なくとも次の一文を置くことをおすすめします。</strong>
              </p>
              <p className="text-sm text-gray-600 italic mt-3">
                「当店は『誰に』『何を』『どのチャネルで』『どの数字を重視して』伸ばすのか。その判断基準をこの資料で共有する。」
              </p>
              <p className="text-sm text-gray-700 leading-relaxed mt-3">
                これがあるだけで、後任者は&ldquo;作業の引き継ぎ資料&rdquo;ではなく、<strong className="text-navy-900">&ldquo;運営の設計図&rdquo;として読み進められる</strong>ようになります。
              </p>
            </div>
          </section>

          {/* Section 3: KPI・レポート・会議体 */}
          <section id="kpi" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. KPI・レポート・会議体の引き継ぎ
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              戦略だけを引き継いでも、日々の数字の見方が統一されていなければ、運営はすぐにブレます。EC担当者の引き継ぎでは、<strong className="text-navy-900">KPIの定義、レポートの見方、会議で何を判断するかまでセットで残す</strong>ことが必要です。
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              Yahoo!ショッピングでは、売上推移、流入元、キーワード順位、商品ごとの閲覧数・売上など多様な分析項目が用意されています。楽天やAmazonでも、広告指標・転換率・SKU別成果・販促効果など、日々見るべき数字は多岐にわたります。これらを&ldquo;見られる状態&rdquo;にしておくだけでは不十分で、<strong className="text-navy-900">どの順番で見て、何を異常値と判断し、次に何を打つのかを残さなければなりません</strong>。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">引き継ぐべきKPI・レポートの例</h3>
            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="text-left px-4 py-3 font-bold rounded-tl-lg">カテゴリ</th>
                    <th className="text-left px-4 py-3 font-bold rounded-tr-lg">指標</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr className="bg-white">
                    <td className="px-4 py-4 font-bold text-navy-900">売上系</td>
                    <td className="px-4 py-4 text-gray-700">売上（月次 / 週次 / 日次）、粗利率、商品別売上構成比</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-4 font-bold text-navy-900">顧客系</td>
                    <td className="px-4 py-4 text-gray-700">新規顧客比率、リピート率</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="px-4 py-4 font-bold text-navy-900">集客系</td>
                    <td className="px-4 py-4 text-gray-700">流入元別売上、CTR / CVR / CPA / ROAS</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-4 font-bold text-navy-900">広告系</td>
                    <td className="px-4 py-4 text-gray-700">広告別売上、イベント前後比較</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="px-4 py-4 font-bold text-navy-900">販促系</td>
                    <td className="px-4 py-4 text-gray-700">クーポン・ポイント施策の反応率、メルマガ / LINE / CRM施策の反応</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-lg font-bold text-navy-900 mb-4">会議体で残すべきこと</h3>
            <ul className="space-y-3 mb-6">
              {[
                "日次で見る数字",
                "週次で確認する論点",
                "月次で見直す投資方針",
                "広告停止 / 強化の判断基準",
                "イベント参加可否の判断条件",
                "新商品のテスト投入条件",
                "クリエイティブ改善の優先順位",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="text-gray-700 leading-relaxed mb-6">
              大切なのは、レポートを&ldquo;記録&rdquo;ではなく<strong className="text-navy-900">&ldquo;意思決定の補助線&rdquo;として残す</strong>ことです。
            </p>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                たとえば「CVRが落ちたら広告を止める」では粗すぎます。「CTRは維持しているのにCVRだけ落ちた場合は商品ページを疑う」「流入数も落ちているなら検索順位や広告配信量を見る」のように、<strong className="text-navy-900">数字の読み方まで引き継げると、後任者の判断精度は大きく上がります</strong>。
              </p>
            </div>
          </section>

          {/* Section 4: 広告運用の引き継ぎ */}
          <section id="ads" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. 広告運用の引き継ぎで残すべきこと
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              広告運用の引き継ぎで最も多い失敗は、<strong className="text-navy-900">管理画面や入稿方法だけを共有してしまうこと</strong>です。しかし、成果に直結するのは操作方法ではなく、<strong className="text-navy-900">どの商品に、なぜ、どの条件で、どれだけ配分するのかという運用方針</strong>です。
            </p>

            {/* 楽天 */}
            <h3 className="text-lg font-bold text-navy-900 mb-4 mt-10">楽天市場の広告運用で残すべきこと</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              楽天の公式情報では、まずはRPP広告やアフィリエイトから始め、必要に応じてTDAなどを活用する考え方が紹介されています。ここで引き継ぐべきなのは、「どの広告メニューを使っているか」だけでなく、<strong className="text-navy-900">なぜその順番なのか</strong>です。
            </p>
            <ul className="space-y-3 mb-6">
              {[
                "新商品の露出確保にRPPを使う",
                "モールイベント時はRPPの入札を強める",
                "クリエイティブ訴求が重要な商材ではTDAも検討する",
                "アフィリエイトは新規露出の補完として使う",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-700 leading-relaxed mb-6">
              こうした考え方が残っていれば、後任者は単なる予算の踏襲ではなく、<strong className="text-navy-900">目的に応じた運用</strong>ができます。
            </p>
            <div className="bg-gray-50 rounded-xl p-5 mb-8">
              <p className="text-sm font-bold text-navy-900 mb-2">楽天広告の引き継ぎ項目例</p>
              <p className="text-sm text-gray-600">主要配信商品 / 除外商品 / 入札調整ルール / ROAS基準 / イベント時の増額ルール / 商品ページ改善と広告の連動ルール / 日次・週次で見るレポート項目</p>
            </div>

            {/* Amazon */}
            <h3 className="text-lg font-bold text-navy-900 mb-4">Amazonの広告運用で残すべきこと</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Amazonでは、スポンサープロダクト、スポンサーブランド、スポンサーディスプレイなど複数の広告手法があり、加えてブランド登録やFeatured Offerの状態など前提条件も重要です。<strong className="text-navy-900">広告タイプごとの役割分担</strong>を残す必要があります。
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="text-left px-4 py-3 font-bold rounded-tl-lg">広告タイプ</th>
                    <th className="text-left px-4 py-3 font-bold rounded-tr-lg">役割</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr className="bg-white">
                    <td className="px-4 py-4 font-bold text-navy-900">スポンサープロダクト</td>
                    <td className="px-4 py-4 text-gray-700">売上獲得</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-4 font-bold text-navy-900">スポンサーブランド</td>
                    <td className="px-4 py-4 text-gray-700">ブランド認知・複数商品の比較訴求</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="px-4 py-4 font-bold text-navy-900">スポンサーディスプレイ</td>
                    <td className="px-4 py-4 text-gray-700">再訪・再接触</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="bg-gray-50 rounded-xl p-5 mb-8">
              <p className="text-sm font-bold text-navy-900 mb-2">Amazon広告の引き継ぎ項目例</p>
              <p className="text-sm text-gray-600">主要キャンペーンの役割 / 目標KPI / 広告対象ASIN / 除外基準 / ブランドストアとの連動 / 商品ページ改善と広告配信の順序 / 在庫状況と広告強化・停止ルール</p>
            </div>

            {/* Yahoo */}
            <h3 className="text-lg font-bold text-navy-900 mb-4">Yahoo!ショッピングの広告・販促運用で残すべきこと</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Yahoo!ショッピングは、ポイント、クーポン、広告、ニュースレター、LINE公式アカウントなど、<strong className="text-navy-900">販促手段の組み合わせで成果が大きく変わります</strong>。単一の広告施策だけでなく、どの販促機能をどんな目的で使っているかを残す必要があります。
            </p>
            <div className="bg-gray-50 rounded-xl p-5 mb-8">
              <p className="text-sm font-bold text-navy-900 mb-2">Yahoo!ショッピングで残すべき項目例</p>
              <p className="text-sm text-gray-600">クーポン配布の目的 / ポイント強化のタイミング / メルマガ・LINE配信の使い分け / 広告施策との連動条件 / イベント日に強化する商品カテゴリ / 効果測定の基準</p>
            </div>

            {/* まとめ3点 */}
            <h3 className="text-lg font-bold text-navy-900 mb-4">広告運用の引き継ぎで最終的に残すべき3つの視点</h3>
            <div className="bg-navy-900 text-white rounded-xl p-8">
              <div className="space-y-4">
                {[
                  { num: "01", text: "何を目的に配信しているか" },
                  { num: "02", text: "何を見て良し悪しを判断しているか" },
                  { num: "03", text: "悪化したときに何を疑い、どう修正するか" },
                ].map((item) => (
                  <div key={item.num} className="flex items-center gap-4">
                    <span className="text-accent font-bold text-xl">{item.num}</span>
                    <p className="font-medium">{item.text}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-400 mt-6">
                ここまで残せて初めて、「広告アカウントの引き継ぎ」ではなく「広告運用力の引き継ぎ」になります。
              </p>
            </div>
          </section>

          {/* Section 5: モールイベント・販促 */}
          <section id="events" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. モールイベント・販促の引き継ぎは横断で残す
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              EC担当者の引き継ぎで見落とされやすいのが、<strong className="text-navy-900">モールイベント運用のノウハウ</strong>です。イベント施策は売上インパクトが大きい一方で、準備工程、参加条件、商品選定、広告配分、価格設計、ページ更新など複数の判断が絡むため、<strong className="text-navy-900">属人化しやすい領域</strong>でもあります。
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              引き継ぎで残すべきなのは、イベント名の一覧ではありません。重要なのは、<strong className="text-navy-900">どのイベントを重視し、いつ、何を準備し、どの基準で参加・予算配分・商品選定をするのか</strong>です。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">引き継ぎで最低限残すべき4項目</h3>
            <ul className="space-y-3 mb-10">
              {[
                "年間イベントカレンダー",
                "参加条件・準備期限",
                "商品選定基準",
                "広告・ポイント・値引き・ページ更新の判断ルール",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* 楽天イベント */}
            <h3 className="text-lg font-bold text-navy-900 mb-4">楽天市場のイベント引き継ぎ</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              楽天市場では、スーパーSALEやお買い物マラソンなどの大型イベントが売上の山をつくる重要な機会です。楽天の引き継ぎでは次のような情報を残す必要があります。
            </p>
            <ul className="space-y-2 mb-4">
              {[
                "どのイベントを最重要とするか",
                "いつまでに商品申請を行うか",
                "どのSKUをイベント対象にするか",
                "値引き条件をどう決めるか",
                "バナー・特設ページ・商品ページを誰がいつ更新するか",
                "RPPやアフィリエイトをどこで強化するか",
                "イベント終了後にどの数字を振り返るか",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700 text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="bg-gray-50 rounded-xl p-5 mb-10">
              <p className="text-sm font-bold text-navy-900 mb-2">楽天で残したい振り返り指標</p>
              <p className="text-sm text-gray-600">売上 / ROAS / SKU別実績 / 新規率 / イベント期間中の広告効率 / ページ改善との連動成果</p>
            </div>

            {/* Amazonイベント */}
            <h3 className="text-lg font-bold text-navy-900 mb-4">Amazonのイベント引き継ぎ</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Amazonでは、Prime Dayやホリデーシーズン、セール施策など、<strong className="text-navy-900">イベント時の在庫・価格・広告の連動</strong>が重要です。
            </p>
            <ul className="space-y-2 mb-4">
              {[
                "重点イベントの一覧",
                "FBA納品期限の管理方法",
                "事前の在庫積み増し基準",
                "Prime対象商品の確認ルール",
                "クーポン・プロモコード活用方針",
                "イベント時に広告を強化するASIN",
                "利益重視か新規獲得重視かの優先順位",
                "在庫消化率や獲得顧客数の評価方法",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700 text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="bg-accent/5 border-l-4 border-accent p-5 rounded-r-lg mb-10">
              <p className="text-sm text-gray-700 leading-relaxed">
                Amazonはイベント参加の前提条件が運用品質や在庫体制と密接に関わるため、<strong className="text-navy-900">広告だけ・価格だけでなく、在庫との接続まで含めて引き継ぐ</strong>ことが重要です。
              </p>
            </div>

            {/* Yahoo!イベント */}
            <h3 className="text-lg font-bold text-navy-900 mb-4">Yahoo!ショッピングのイベント引き継ぎ</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Yahoo!ショッピングでは、「5のつく日」「ゾロ目の日」「PayPay連動企画」「LYPプレミアム関連施策」など、<strong className="text-navy-900">販促イベントとポイント施策の組み合わせ</strong>が重要です。
            </p>
            <ul className="space-y-2 mb-10">
              {[
                "重点イベントの年間スケジュール",
                "ストアポイントやキャンペーン原資の考え方",
                "クーポンの活用条件",
                "メルマガ / LINE配信の実施タイミング",
                "イベントに合わせて露出強化する商品",
                "ポイント施策と広告の連動ルール",
                "効果測定で見る指標（流入元、商品PV、売上、キーワード順位など）",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700 text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Qoo10イベント */}
            <h3 className="text-lg font-bold text-navy-900 mb-4">Qoo10のイベント引き継ぎ</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Qoo10では、メガ割が代表的な大型イベントです。メガ割参加には一定期間の販売実績やキャンセル率の条件があり、QSMからの申請、価格設定、在庫・配送管理など複数の注意点があります。
            </p>
            <ul className="space-y-2 mb-4">
              {[
                "メガ割など重点イベントの参加方針",
                "参加条件の確認方法",
                "申請手順",
                "値付けルール",
                "手数料や割引負担を踏まえた利益設計",
                "除外商品の判断基準",
                "在庫積み増しの考え方",
                "配送遅延やキャンセル率の管理方法",
                "イベント後の振り返り項目",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700 text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="bg-accent/5 border-l-4 border-accent p-5 rounded-r-lg mb-10">
              <p className="text-sm text-gray-700 leading-relaxed">
                Qoo10はイベント時の集客インパクトが大きい一方で、<strong className="text-navy-900">価格・利益・配送品質のバランスを崩すと成果が悪化しやすい</strong>ため、売上だけでなく利益と運用品質の基準まで引き継ぐことが重要です。
              </p>
            </div>

            {/* イベント運用台帳 */}
            <h3 className="text-lg font-bold text-navy-900 mb-4">モール横断で残すべき「イベント運用台帳」</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              実務では、モールごとに別資料をつくるだけでなく、<strong className="text-navy-900">横断で見られる1枚の台帳</strong>を持つと引き継ぎしやすくなります。
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="text-left px-3 py-3 font-bold rounded-tl-lg">モール</th>
                    <th className="text-left px-3 py-3 font-bold">主要イベント</th>
                    <th className="text-left px-3 py-3 font-bold">参加条件 / 前提</th>
                    <th className="text-left px-3 py-3 font-bold">事前準備</th>
                    <th className="text-left px-3 py-3 font-bold">当日運用</th>
                    <th className="text-left px-3 py-3 font-bold rounded-tr-lg">振り返り指標</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr className="bg-white">
                    <td className="px-3 py-3 font-bold text-navy-900">楽天市場</td>
                    <td className="px-3 py-3 text-gray-700">スーパーSALE / お買い物マラソン</td>
                    <td className="px-3 py-3 text-gray-700">商品申請・ページ更新</td>
                    <td className="px-3 py-3 text-gray-700">セール設定、バナー、広告調整</td>
                    <td className="px-3 py-3 text-gray-700">RPP / アフィリエイト運用</td>
                    <td className="px-3 py-3 text-gray-700">売上、ROAS、新規率</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-3 py-3 font-bold text-navy-900">Amazon</td>
                    <td className="px-3 py-3 text-gray-700">Prime Day など</td>
                    <td className="px-3 py-3 text-gray-700">FBA、Prime対応、在庫確保</td>
                    <td className="px-3 py-3 text-gray-700">納品、価格調整、クーポン設定</td>
                    <td className="px-3 py-3 text-gray-700">スポンサー広告強化</td>
                    <td className="px-3 py-3 text-gray-700">売上、在庫消化率、広告効率</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="px-3 py-3 font-bold text-navy-900">Yahoo!</td>
                    <td className="px-3 py-3 text-gray-700">5のつく日、ゾロ目の日 など</td>
                    <td className="px-3 py-3 text-gray-700">ポイント / 原資設計</td>
                    <td className="px-3 py-3 text-gray-700">クーポン、配信、販促設定</td>
                    <td className="px-3 py-3 text-gray-700">広告・配信連動</td>
                    <td className="px-3 py-3 text-gray-700">流入、売上、キーワード順位</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-3 py-3 font-bold text-navy-900">Qoo10</td>
                    <td className="px-3 py-3 text-gray-700">メガ割</td>
                    <td className="px-3 py-3 text-gray-700">実績、キャンセル率条件</td>
                    <td className="px-3 py-3 text-gray-700">申請、価格設定、在庫準備</td>
                    <td className="px-3 py-3 text-gray-700">価格 / 在庫 / 配送管理</td>
                    <td className="px-3 py-3 text-gray-700">利益、配送品質、次回参加判断</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-gray-700 leading-relaxed">
              この台帳を持つことで、後任者は「何があるか」だけでなく、<strong className="text-navy-900">「何をどう運用するか」まで一目で把握</strong>できます。
            </p>
          </section>

          {/* Section 6: マーケティング施策 */}
          <section id="marketing" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. マーケティング施策の引き継ぎ
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              EC担当者の引き継ぎでは、広告やイベントだけでなく、<strong className="text-navy-900">日常的なマーケティング施策の思想</strong>も引き継ぐ必要があります。特に重要なのは、<strong className="text-navy-900">新規獲得、転換率改善、リピート促進</strong>の3領域です。
            </p>

            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              <div className="bg-gray-50 rounded-lg p-5">
                <p className="text-sm font-bold text-navy-900 mb-3">新規獲得施策</p>
                <ul className="space-y-1.5">
                  {["モール内広告", "検索対策（SEO）", "商品名 / 画像改善", "イベント露出", "アフィリエイト活用", "SNSや外部流入活用"].map((item) => (
                    <li key={item} className="text-xs text-gray-600 flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-accent mt-1.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-gray-50 rounded-lg p-5">
                <p className="text-sm font-bold text-navy-900 mb-3">転換率改善施策</p>
                <ul className="space-y-1.5">
                  {["商品ページ改善", "価格設計", "レビュー獲得", "クリエイティブABテスト", "競合比較", "同梱訴求やセット販売"].map((item) => (
                    <li key={item} className="text-xs text-gray-600 flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-accent mt-1.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-gray-50 rounded-lg p-5">
                <p className="text-sm font-bold text-navy-900 mb-3">リピート促進施策</p>
                <ul className="space-y-1.5">
                  {["メール / LINE / ニュースレター", "クーポン配布", "購入後フォロー", "定期的な販促訴求", "商品同梱物との連動"].map((item) => (
                    <li key={item} className="text-xs text-gray-600 flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-accent mt-1.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="text-gray-700 leading-relaxed mb-4">
              引き継ぎ時には、単に「何をやったか」ではなく、
            </p>
            <ul className="space-y-3 mb-6">
              {[
                "どの施策が効いたのか",
                "どんな条件で効いたのか",
                "どの施策は再現性があったのか",
                "逆に、何が失敗したのか",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <span><strong className="text-navy-900">{item}</strong></span>
                </li>
              ))}
            </ul>
            <p className="text-gray-700 leading-relaxed">
              まで履歴として残すことが重要です。この蓄積がないと、後任者は同じ失敗を繰り返しやすくなります。
            </p>
          </section>

          {/* Section 7: 外部パートナー */}
          <section id="partners" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. 外部パートナー・アカウント・権限の引き継ぎ
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              引き継ぎでは、外部パートナーとの関係や各種アカウント情報の整理も欠かせません。特にEC運営では、広告代理店、制作会社、システムベンダー、モール担当者など、複数の関係者が関わることが多く、<strong className="text-navy-900">前任者だけが知っているやり取りがボトルネック</strong>になりがちです。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">残すべき情報一覧</h3>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="text-left px-4 py-3 font-bold rounded-tl-lg">カテゴリ</th>
                    <th className="text-left px-4 py-3 font-bold rounded-tr-lg">項目</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr className="bg-white">
                    <td className="px-4 py-4 font-bold text-navy-900">関係者情報</td>
                    <td className="px-4 py-4 text-gray-700">支援会社 / 担当者名 / 連絡先 / 役割分担</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-4 font-bold text-navy-900">コミュニケーション</td>
                    <td className="px-4 py-4 text-gray-700">定例会議の有無 / 過去の相談経緯 / 承認フロー</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="px-4 py-4 font-bold text-navy-900">アカウント管理</td>
                    <td className="px-4 py-4 text-gray-700">重要アカウント一覧 / 権限保有者 / 2段階認証の管理方法</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-4 font-bold text-navy-900">契約管理</td>
                    <td className="px-4 py-4 text-gray-700">更新頻度 / 契約更新タイミング</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                ここが曖昧だと、後任者は施策を止めるか、過度に外部依存するかのどちらかになりやすくなります。<strong className="text-navy-900">引き継ぎは、運営そのものだけでなく、運営を支える人と権限の構造まで対象にすることが重要です。</strong>
              </p>
            </div>
          </section>

          {/* Section 8: 6ステップ */}
          <section id="steps" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              8. EC担当者の引き継ぎを失敗しない6ステップ
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              ここまでの内容を踏まえると、実務での引き継ぎは次の6ステップで進めると整理しやすくなります。
            </p>

            {[
              {
                num: "1",
                title: "目標ベースで全体方針を整理する",
                desc: "まず、事業目標、顧客戦略、商品戦略、チャネル戦略、投資方針を整理します。この段階で「今、何を優先するEC運営なのか」を言語化します。",
              },
              {
                num: "2",
                title: "KPI・レポート・会議体を固定する",
                desc: "見る数字、見る順番、異常値の判断基準、会議の論点を残します。\u201C資料\u201Dではなく\u201C判断の型\u201Dを引き継ぐ意識が重要です。",
              },
              {
                num: "3",
                title: "広告運用のルールを言語化する",
                desc: "広告管理画面の共有だけで終わらせず、商品選定、予算配分、停止基準、改善条件まで残します。",
              },
              {
                num: "4",
                title: "モールイベントの年間運用を台帳化する",
                desc: "楽天、Amazon、Yahoo!ショッピング、Qoo10などを横断し、イベントごとの準備、当日運用、振り返り指標を整理します。",
              },
              {
                num: "5",
                title: "マーケティング施策と外部関係者を一覧化する",
                desc: "広告以外の販促施策、CRM、制作、代理店、モール窓口など、運営に必要な人・情報・役割を可視化します。",
              },
              {
                num: "6",
                title: "30日 / 60日 / 90日で定着を確認する",
                desc: "引き継ぎは一度資料を渡して終わりではありません。1か月後、2か月後、3か月後に、後任者がどこで詰まっているかを確認し、追加で判断基準を補うことで、実際の再現性が高まります。",
              },
            ].map((step) => (
              <div key={step.num} className="mb-10">
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-accent text-white text-sm font-bold w-8 h-8 rounded-full flex items-center justify-center shrink-0">{step.num}</span>
                  <h3 className="text-lg font-bold text-navy-900">{step.title}</h3>
                </div>
                <p className="text-gray-700 leading-relaxed ml-11">
                  {step.desc}
                </p>
              </div>
            ))}
          </section>

          {/* Section 9: まとめ */}
          <section id="summary" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              9. まとめ
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              EC担当者の引き継ぎを失敗しないために最も重要なのは、<strong className="text-navy-900">作業の移管ではなく、戦略と判断の移管を行うこと</strong>です。
            </p>

            <div className="bg-navy-900 text-white rounded-xl p-8 mb-8">
              <p className="font-bold text-lg mb-4">引き継ぎで本当に残すべき5つ</p>
              <div className="grid sm:grid-cols-5 gap-4">
                {[
                  { stage: "何を伸ばすか", desc: "事業目標・戦略設計" },
                  { stage: "どの数字を重視するか", desc: "KPI・レポート・会議体" },
                  { stage: "どのイベントで何を行うか", desc: "モール横断のイベント運用" },
                  { stage: "広告をどう動かすか", desc: "運用方針・判断基準" },
                  { stage: "誰とどう進めるか", desc: "外部パートナー・権限" },
                ].map((s, i) => (
                  <div key={s.stage} className="text-center">
                    <span className="text-accent font-bold text-2xl">{String(i + 1).padStart(2, "0")}</span>
                    <p className="font-bold mt-2 text-sm">{s.stage}</p>
                    <p className="text-xs text-gray-400 mt-1">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              特に、楽天、Amazon、Yahoo!ショッピング、Qoo10のようにモールごとにイベント構造や販促ルールが異なる場合、<strong className="text-navy-900">イベント運用の経験値そのものが属人化しやすい資産</strong>になります。だからこそ、イベント名だけでなく、参加条件、準備期限、商品選定、広告配分、利益設計、振り返り指標まで文書化しておくことが重要です。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              担当者が変わるたびに成果が不安定になるEC運営は、事業として脆弱です。
            </p>
            <p className="text-gray-700 leading-relaxed">
              逆にいえば、<strong className="text-navy-900">引き継ぎを通じて戦略・判断・施策・イベント運用を資産化できれば、EC運営は一気に再現性の高い組織運営へ変わります</strong>。
            </p>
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
