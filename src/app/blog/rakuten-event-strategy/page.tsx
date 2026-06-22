import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "楽天スーパーSALE・お買い物マラソンで売上を作る対策手順｜事前準備から当日運用・反動防止まで",
  description:
    "楽天スーパーSALE・お買い物マラソンの売上対策を手順で解説。事前準備チェックリスト、クーポン・ポイント・買い回りの設計、当日の運用、イベント後の反動を防ぐ方法、イベント依存から抜ける平常時の底上げまで、いつ・何を・どの順でやるかを実務目線でまとめます。",
  keywords: [
    "楽天 スーパーSALE 売上",
    "お買い物マラソン 対策",
    "楽天 イベント 対策",
    "楽天 買い回り 設計",
    "楽天 クーポン 設計",
    "楽天 イベント 準備",
  ],
  openGraph: {
    title:
      "楽天スーパーSALE・お買い物マラソンで売上を作る対策手順｜事前準備から当日運用・反動防止まで",
    description:
      "楽天スーパーSALE・お買い物マラソンの売上対策を手順で解説。事前準備チェックリスト、クーポン・ポイント・買い回りの設計、当日運用、反動を防ぐ方法、イベント依存から抜ける平常時の底上げまでまとめます。",
    type: "article",
    publishedTime: "2026-04-27",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "楽天スーパーSALE・お買い物マラソンで売上を作る対策手順｜事前準備から当日運用・反動防止まで",
  datePublished: "2026-04-27",
  dateModified: "2026-04-27",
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
    "楽天スーパーSALE・お買い物マラソンの売上対策を手順で解説。事前準備チェックリスト、クーポン・ポイント・買い回りの設計、当日の運用、イベント後の反動を防ぐ方法、イベント依存から抜ける平常時の底上げまで、いつ・何を・どの順でやるかを実務目線でまとめます。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/rakuten-event-strategy",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "楽天イベントの準備は、いつから始めればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "おおまかな目安として、在庫とページの仕込みは早め（2〜3週間前）、クーポンや広告などイベント機能の設定はイベント開催が確定してから、と段階を分けると動きやすくなります。ただしイベントのエントリー条件や設定可能な期間は都度変わるため、開始時期は必ず楽天公式・RMSのお知らせで最新を確認してください。",
      },
    },
    {
      "@type": "Question",
      name: "スーパーSALEとお買い物マラソンは、対策を変えるべきですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "基本の準備（在庫・ページ・クーポン・広告）は共通です。買い回り（複数店舗での購入数に応じてポイントが上がる仕組み）を軸に考える点も共通します。違いやエントリー条件、ポイントの仕様は時期により変わるため、両者の最新の仕様は楽天公式・RMSで確認したうえで、共通の準備を土台に細部を合わせるのが現実的です。",
      },
    },
    {
      "@type": "Question",
      name: "クーポンやポイントは、どのくらい付ければいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "金額や率は、商品ごとの粗利と、その値引き・付与でどれだけ採算が残るかから逆算して決めます。「周りが出しているから」で横並びに決めると採算を削るだけになりがちです。なお付与の上限や設定方法は都度変わるため、設定前に楽天公式・RMSで最新の仕様を確認してください。",
      },
    },
    {
      "@type": "Question",
      name: "イベント後に売上が落ち込むのは普通ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "イベント期に需要が前倒しされるため、直後に反動で落ち込むこと自体はよく起こります。問題は「落ちること」ではなく「落ちたまま戻らないこと」です。イベントで獲得した新規購入者を平常時の再購入につなげる導線を用意しておくと、反動の谷を浅くしやすくなります。",
      },
    },
    {
      "@type": "Question",
      name: "イベントに頼らないと売上が作れません。どうすればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "イベントは「需要の山を取りに行く」施策で、平常時の集客・転換・リピートの底上げとは別レイヤーです。イベント依存から抜けるには、平常時の検索流入・商品ページの転換率・リピート導線を地道に積み上げる必要があります。当社の無料相談では、イベント対策と平常時の底上げのどちらに先に手を入れるべきかの切り分けからお手伝いします。",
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
              イベント・売上設計
            </span>
            <time dateTime="2026-04-27" className="text-gray-400">
              2026.04.27
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            楽天スーパーSALE・お買い物マラソンで売上を作る対策手順｜
            <br className="hidden md:inline" />
            事前準備から当日運用・反動防止まで
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            楽天のスーパーSALE・お買い物マラソンで売上を作る鍵は、当日にがんばることではなく、<strong className="text-navy-900">「いつ・何を・どの順で仕込むか」を前もって決めておくこと</strong>です。イベントは需要が一気に集まる山であり、準備が間に合っていないと、せっかくのアクセスを取りこぼします。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            本記事では、<strong className="text-navy-900">事前準備のチェックリスト、クーポン・ポイント・買い回りの設計、当日の運用、イベント後の反動を防ぐ方法、そしてイベント依存から抜ける平常時の底上げ</strong>までを手順でまとめます。なお楽天のイベント仕様・エントリー条件・ポイント上限などは都度変わるため、設定前に必ず楽天公式・RMSの最新情報を確認してください。
          </p>

          {/* What you'll learn */}
          <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">この記事でわかること</p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>・楽天イベント（スーパーSALE／お買い物マラソン）の基本の考え方</li>
              <li>・事前準備を「いつ・何を・どの順で」やるチェックリスト</li>
              <li>・クーポン／ポイント／買い回りの具体的な設計手順</li>
              <li>・当日にやることと、イベント後の反動を防ぐ手順</li>
              <li>・イベント依存から抜けるための平常時の底上げ</li>
            </ul>
          </div>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#basics" className="hover:text-accent transition-colors">1. 楽天イベントの基本（スーパーSALE／お買い物マラソンの考え方）</a></li>
              <li><a href="#prepare" className="hover:text-accent transition-colors">2. ①事前準備チェックリスト（在庫・ページ・クーポン・広告）</a></li>
              <li><a href="#design" className="hover:text-accent transition-colors">3. ②クーポン・ポイント・買い回りの設計</a></li>
              <li><a href="#onday" className="hover:text-accent transition-colors">4. ③当日の運用（やること）</a></li>
              <li><a href="#rebound" className="hover:text-accent transition-colors">5. ④イベント後の反動（落ち込み）を防ぐ</a></li>
              <li><a href="#independence" className="hover:text-accent transition-colors">6. イベント依存から抜けるには（平常時の底上げ）</a></li>
              <li><a href="#insight" className="hover:text-accent transition-colors">7. 【独自】当社が見ているイベント運用の勘所</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">8. よくある質問（FAQ）</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">9. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="basics" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. 楽天イベントの基本（スーパーSALE／お買い物マラソンの考え方）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、楽天のイベントは「<strong className="text-navy-900">買い物のモチベーションが最も高まる期間に、自店の商品を見つけてもらい・選んでもらう</strong>」ための場です。スーパーSALEもお買い物マラソンも、ポイントが上がる仕組み（とくに複数店舗で買うほどポイント倍率が上がる「買い回り」）によって、ユーザーがいつもより多く・まとめて買う期間になります。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              第一原理に立ち返ると、イベント中にユーザーが本当に解きたいのは「お得なうちに、ほしいものをまとめて買いたい」という欲求です。だから店舗側の打ち手は、<strong className="text-navy-900">①そのタイミングに見つけてもらう（集客）→②比べられても選ばれる（転換）→③ついで買い・まとめ買いを後押しする（客単価）</strong>の順で考えると整理しやすくなります。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              逆に言えば、値引きやクーポンだけを大きくしても、見つけてもらえなければ意味がなく、見つけてもらえても選ばれる理由（ページ・レビュー・価格）が弱ければ買われません。<strong className="text-navy-900">「集客・転換・客単価」を一通りそろえる</strong>のが基本です。
            </p>
            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※スーパーSALEとお買い物マラソンの細かな違い、エントリー条件、ポイントの倍率や上限、開催の有無・期間は時期によって変わります。本記事では「都度変わる前提」で考え方と手順を扱います。具体的な数値・条件は必ず楽天公式・RMSのお知らせで最新を確認してください。
              </p>
            </div>
          </section>

          {/* Section 2 */}
          <section id="prepare" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. ①事前準備チェックリスト（在庫・ページ・クーポン・広告）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、イベントの成否は<strong className="text-navy-900">準備で8割が決まります</strong>。当日はトラブル対応で手一杯になりやすいため、「在庫 → ページ → クーポン → 広告」の順で、前もって仕込みを終えておくのが鉄則です。下のチェックリストを「いつ・何を」の目安として使ってください（時期は楽天のエントリー期間に合わせて調整）。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">時期の目安</th>
                    <th className="px-4 py-3 text-left font-medium">やること</th>
                    <th className="px-4 py-3 text-left font-medium">狙い</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["2〜3週間前", "主力商品の在庫を確保・補充発注", "イベント中の在庫切れ＝機会損失と順位低下を防ぐ"],
                    ["2週間前", "主力商品ページの見直し（写真・説明・レビュー導線）", "比較されても選ばれる状態にしておく"],
                    ["2週間前", "対象商品とイベント用の値付け・原価/粗利の確認", "値引き後も採算が残る価格を先に決める"],
                    ["1〜2週間前", "クーポン・ポイント施策の設計（次章）", "買い回り・まとめ買いを後押しする設計を固める"],
                    ["1週間前", "イベントへのエントリー手続き（公式条件を確認）", "エントリー漏れ＝そもそも土俵に乗れないを防ぐ"],
                    ["1週間前", "広告（RPP等）の予算・対象商品の仕込み", "イベント期の流入増に合わせて配信を準備"],
                    ["数日前", "サムネ・バナー・特集ページの最終チェック", "クリックされる入口を整える"],
                    ["前日", "在庫数・クーポン設定・広告配信の最終確認", "当日に慌てないよう設定ミスを潰す"],
                  ].map((row, i) => (
                    <tr key={i} className="border-t border-gray-200">
                      <td className="px-4 py-3 text-navy-900 font-medium whitespace-nowrap">{row[0]}</td>
                      <td className="px-4 py-3 text-navy-900">{row[1]}</td>
                      <td className="px-4 py-3 text-gray-700">{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="text-lg font-bold text-navy-900 mb-4">在庫：切らさない・余らせない</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              イベント中の在庫切れは、売れる機会を失うだけでなく、販売実績が途切れて検索順位にも影響することがあると言われています。主力商品はいつもより多めに確保し、同時に「売れ残ったらどう捌くか」も先に決めておきます。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">ページ：比較されても選ばれる状態に</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              イベント中はユーザーが多くの店舗を見比べます。1枚目の写真、ベネフィットが伝わる説明、レビューの見え方を整えておくと、同じアクセスでも選ばれやすくなります。ページ改善の考え方は<Link href="/blog/rakuten-sales-improvement-guide" className="text-accent font-medium underline">楽天で売上を上げる総合ガイド</Link>もあわせてご覧ください。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">広告：流入が増える期間に合わせて仕込む</h3>
            <p className="text-gray-700 leading-relaxed">
              イベント期は検索する人が増えるため、広告の効きどころも変わります。対象商品と予算を前もって設定し、配信が止まらない状態にしておきます。RPPの調整の考え方は<Link href="/blog/rakuten-rpp-roas-improvement" className="text-accent font-medium underline">楽天RPPのROAS改善手順</Link>を参考にしてください。
            </p>
          </section>

          {/* Section 3 */}
          <section id="design" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. ②クーポン・ポイント・買い回りの設計
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、クーポン・ポイントは「<strong className="text-navy-900">採算が残る範囲で、買い回りとまとめ買いを後押しする</strong>」ように設計します。横並びで値引きするのではなく、商品ごとの粗利から逆算して決めるのが基本です。次の順で組み立ててください。
            </p>

            {[
              {
                num: "1",
                title: "商品を「集客役」と「利益役」に分ける",
                body: "全商品を一律で値引きしません。お得感を出して人を呼ぶ集客役（目玉）と、利益を確保する利益役に分けます。集客役で来てもらい、利益役やまとめ買いで採算を取る、という役割分担を先に決めます。",
              },
              {
                num: "2",
                title: "値引き・付与の幅を粗利から逆算する",
                body: "商品ごとに「この値引き・このポイント付与をしても採算が残るか」を計算します。周りが出しているからで決めず、自店の原価・送料・手数料を引いて残るかで判断します。残らない値引きは、売れるほど赤字が膨らみます。",
              },
              {
                num: "3",
                title: "買い回り（複数購入）を後押しする導線を作る",
                body: "イベント期はまとめ買いが起きやすいため、関連商品の提案やセット販売で「ついで買い」を後押しします。1点だけ買いに来た人に、もう1点の理由を用意しておくイメージです。",
              },
              {
                num: "4",
                title: "クーポンの条件（対象・期間・下限）を決める",
                body: "誰に・いつ・いくら以上で使えるかを設計します。たとえば一定額以上の購入で使えるクーポンは、客単価を引き上げる方向に働きます。条件設計で、値引きを「ばらまき」から「狙った行動の後押し」に変えます。",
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
                ポイントの倍率・付与の上限・クーポンの設定方法やルールは時期により変わります。具体的な数値や設定の可否は、設計を固める前に必ず楽天公式・RMSで最新を確認してください。本章はあくまで「採算から逆算して設計する」という考え方と手順です。
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section id="onday" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. ③当日の運用（やること）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、当日は「<strong className="text-navy-900">新しい施策を始める日ではなく、仕込んだものが正しく動いているかを見守り、ほころびを直す日</strong>」です。準備が終わっていれば、当日やることは多くありません。次の順でチェックします。
            </p>

            {[
              {
                num: "1",
                title: "開始直後：設定が正しく反映されているか確認",
                body: "クーポンが使えるか、対象商品の価格・ポイントが正しく表示されているか、広告が配信されているかを、自分で買い物画面をたどって確認します。設定ミスは開始直後に潰すほど損失が小さく済みます。",
              },
              {
                num: "2",
                title: "在庫を定期的にチェックし、欠品を防ぐ",
                body: "主力商品の在庫残を時間帯ごとに確認します。売れ筋が想定より早く減っているなら、追加できる分は補充し、難しければ売り切れ後の見え方を整えます。",
              },
              {
                num: "3",
                title: "売れ筋・反応を見て広告と露出を寄せる",
                body: "想定外に伸びている商品があれば、広告予算や店舗トップでの露出をそこに寄せます。逆に動きの鈍い枠は無理に押さず、勝っている商品を伸ばす方が効率的です。",
              },
              {
                num: "4",
                title: "問い合わせ・レビューに素早く反応する",
                body: "イベント期は問い合わせも増えます。返信の遅れは購入機会の損失や低評価につながりやすいため、当日は対応の優先度を上げます。",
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
                当日に慌てて値引きを足したくなることがありますが、採算を崩す原因になりがちです。<strong className="text-navy-900">当日の追加施策は最小限</strong>にし、「仕込んだものを正しく動かす」に集中するのが、結果的にいちばん安定します。
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section id="rebound" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. ④イベント後の反動（落ち込み）を防ぐ
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、イベント直後の落ち込みは起こって当然であり、防ぐべきは「<strong className="text-navy-900">落ちたまま戻らないこと</strong>」です。イベントで需要が前倒しされるため反動は避けにくい一方、獲得した新規購入者をその後につなげられるかで、谷の深さは大きく変わります。
            </p>

            {[
              {
                num: "1",
                title: "新規購入者を「次」につなぐ導線を残す",
                body: "イベントで初めて買ってくれた人に、フォローやお礼、再購入のきっかけを届けます。買って終わりにせず、次の購入理由を用意しておくことが反動対策の中心です。リピート設計は次章とあわせて考えます。",
              },
              {
                num: "2",
                title: "イベント後の数値を「想定内か」で見る",
                body: "直後に落ちても、前年同イベント後や前々月と比べて周期で説明がつくなら「想定内の波」です。慌てて値引きを再開する前に、落ち込みが想定内かどうかを切り分けます。",
              },
              {
                num: "3",
                title: "在庫と価格を平常モードに戻す",
                body: "イベント用に積んだ在庫・値付けを、平常時の採算に戻します。値引きを引きずると、平常時の利益を削り続けることになります。",
              },
              {
                num: "4",
                title: "次回イベントの改善メモを残す",
                body: "今回うまくいった点・取りこぼした点を、記憶が新しいうちに残します。これが次回の準備チェックリストの精度を上げ、毎回ゼロから準備する無駄をなくします。",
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

            <p className="text-gray-700 leading-relaxed">
              なお「イベント後に落ちた」のか「別の原因で落ちた」のかの切り分けは、混同しやすいポイントです。落ち込みが想定外に感じるときは、売上を分解して原因を特定する考え方が役立ちます。
            </p>
          </section>

          {/* Section 6 */}
          <section id="independence" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. イベント依存から抜けるには（平常時の底上げ）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、イベント依存から抜ける唯一の道は、<strong className="text-navy-900">平常時の集客・転換・リピートを地道に底上げすること</strong>です。イベントは「需要の山を取りに行く」施策であり、それ自体が平常時の売上を作るわけではありません。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              イベントのたびに売上が乱高下する店舗は、平常時の土台が薄く、山の日だけで数字を作っている状態です。この状態は採算（値引き原資）を毎回削るため、長く続けるほど苦しくなります。第一原理で言えば、解くべきは「イベントで稼ぐ方法」ではなく「<strong className="text-navy-900">イベントがなくても回る土台</strong>」です。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">底上げするレバー</th>
                    <th className="px-4 py-3 text-left font-medium">平常時にやること</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["集客（流入）", "楽天内検索で見つかる商品名・ページの最適化、広告の常時運用"],
                    ["転換（CVR）", "イベント以外でも選ばれるページ・レビュー・価格の整備"],
                    ["リピート（LTV）", "一度買った人が戻ってくる仕組み（フォロー・再購入導線）"],
                  ].map((row, i) => (
                    <tr key={i} className="border-t border-gray-200">
                      <td className="px-4 py-3 text-navy-900 font-medium whitespace-nowrap">{row[0]}</td>
                      <td className="px-4 py-3 text-gray-700">{row[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              とくに効くのがリピートの底上げです。イベントで獲得した新規を平常時の再購入につなげられれば、イベント後の谷が浅くなり、依存が徐々に減ります。リピート・LTVの考え方は<Link href="/blog/rakuten-repeat-ltv-crm" className="text-accent font-medium underline">楽天のリピート・LTVを伸ばすCRM設計</Link>をご覧ください。
            </p>
            <p className="text-gray-700 leading-relaxed">
              また、毎回のイベント準備に追われて平常時の底上げに手が回らないなら、運用そのものを効率化する選択肢もあります。AIを活用して運用を内製化する考え方は<Link href="/blog/rakuten-ai-insourcing" className="text-accent font-medium underline">楽天運営のAI内製化</Link>を参考にしてください。
            </p>
          </section>

          {/* Section 7 / Original */}
          <section id="insight" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. 【独自】当社が見ているイベント運用の勘所
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここからは一般論ではなく、当社が支援現場でイベント運用を見るときに大切にしている<strong className="text-navy-900">勘所（定性的な判断軸）</strong>です。具体的な設定値や個別店舗の固有情報は含みませんが、現場で繰り返し効くと感じている考え方です。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">私たちが大切にしている3つの視点</h3>
            {[
              {
                num: "1",
                title: "イベントは「採算を確かめる場」と考える",
                body: "イベントは売上の絶対額に目が行きがちですが、私たちはまず「この値引き・付与で採算が残ったか」を見ます。売れても利益が残らない設計は、回数を重ねるほど店舗を弱らせます。額より採算で振り返るのが第一の視点です。",
              },
              {
                num: "2",
                title: "山の高さより、谷の深さを見る",
                body: "イベント当日の盛り上がりより、その後の落ち込み幅と戻り方に注目します。谷が深く戻らない店舗は、イベントで人は来ているのに次につなげられていません。私たちはイベント単体ではなく、前後を一続きで見ます。",
              },
              {
                num: "3",
                title: "準備の型を残し、毎回ゼロから始めない",
                body: "イベントごとに準備を一から組むと、ミスも疲弊も増えます。私たちは準備チェックリスト・値付けの考え方・振り返りを型として残し、回を重ねるほど精度が上がる運用にしています。当社憲法の『削除→簡素化→高速化』の順で、毎回の無駄な作り直しを削ることを大切にしています。",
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

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※ここで紹介しているのは私たちの「考え方・判断軸」であり、具体的な設定値や個別店舗の固有情報は含みません。実際の運用設計は、店舗ごとの数字・商材・採算を見て行います。具体的な支援の様子は<Link href="/cases" className="text-accent font-medium underline">導入事例</Link>をご覧ください。
              </p>
            </div>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg my-8">
              <p className="font-bold text-navy-900 mb-2">支援実績から（実際の現場より）</p>
              <p className="text-gray-700 leading-relaxed mb-3">
                前年並みで頭打ちになっていたギフトスイーツの店舗で、商品ページや訴求をイベント仕様へ全面的に切り替え、マラソンや5と0の日にメルマガ・LINEを同時に発火させる形に組み直したことがあります。その結果、リピートが大きく伸びてリピート比率が初めて2割を超え、前年は売上がゼロの日もあった店舗が毎日売上の立つ常時稼働の店舗へ変わりました。イベント当日の山だけでなく、その後のリピートまで一続きで設計したことが効いた現場でした。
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
                  q: "楽天イベントの準備は、いつから始めればいいですか？",
                  a: "おおまかな目安として、在庫とページの仕込みは早め（2〜3週間前）、クーポンや広告などイベント機能の設定はイベント開催が確定してから、と段階を分けると動きやすくなります。ただしイベントのエントリー条件や設定可能な期間は都度変わるため、開始時期は必ず楽天公式・RMSのお知らせで最新を確認してください。",
                },
                {
                  q: "スーパーSALEとお買い物マラソンは、対策を変えるべきですか？",
                  a: "基本の準備（在庫・ページ・クーポン・広告）は共通です。買い回り（複数店舗での購入数に応じてポイントが上がる仕組み）を軸に考える点も共通します。違いやエントリー条件、ポイントの仕様は時期により変わるため、両者の最新の仕様は楽天公式・RMSで確認したうえで、共通の準備を土台に細部を合わせるのが現実的です。",
                },
                {
                  q: "クーポンやポイントは、どのくらい付ければいいですか？",
                  a: "金額や率は、商品ごとの粗利と、その値引き・付与でどれだけ採算が残るかから逆算して決めます。「周りが出しているから」で横並びに決めると採算を削るだけになりがちです。なお付与の上限や設定方法は都度変わるため、設定前に楽天公式・RMSで最新の仕様を確認してください。",
                },
                {
                  q: "イベント後に売上が落ち込むのは普通ですか？",
                  a: "イベント期に需要が前倒しされるため、直後に反動で落ち込むこと自体はよく起こります。問題は「落ちること」ではなく「落ちたまま戻らないこと」です。イベントで獲得した新規購入者を平常時の再購入につなげる導線を用意しておくと、反動の谷を浅くしやすくなります。",
                },
                {
                  q: "イベントに頼らないと売上が作れません。どうすればいいですか？",
                  a: "イベントは「需要の山を取りに行く」施策で、平常時の集客・転換・リピートの底上げとは別レイヤーです。イベント依存から抜けるには、平常時の検索流入・商品ページの転換率・リピート導線を地道に積み上げる必要があります。当社の無料相談では、イベント対策と平常時の底上げのどちらに先に手を入れるべきかの切り分けからお手伝いします。",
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
              楽天イベントで売上を作る鉄則は、<strong className="text-navy-900">「当日がんばる」のではなく「前もって仕込む」</strong>ことです。在庫→ページ→クーポン→広告の順で準備を終え、クーポン・ポイントは採算から逆算して設計し、当日は仕込んだものを正しく動かす。そしてイベント後は新規購入者を次につなぎ、反動の谷を浅くする。さらに本質的には、平常時の集客・転換・リピートを底上げして、イベント依存そのものから抜けていくことが、売上の乱高下を止める唯一の道です。
            </p>

            <div className="bg-gray-50 rounded-xl p-8 mb-12">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { label: "基本の考え方", value: "集客→転換→客単価の順で、需要の山を取りに行く" },
                  { label: "事前準備の順番", value: "在庫→ページ→クーポン→広告を前もって仕込む" },
                  { label: "クーポン設計", value: "横並びでなく粗利から逆算し、買い回りを後押し" },
                  { label: "当日の運用", value: "新施策は最小限、仕込みが動いているか見守る" },
                  { label: "反動防止", value: "新規を次につなぎ、落ち込みが想定内か切り分ける" },
                  { label: "依存からの脱却", value: "平常時の集客・転換・リピートを地道に底上げ" },
                ].map((item) => (
                  <div key={item.label} className="bg-white rounded-lg p-4 border border-gray-100">
                    <p className="text-xs text-accent font-bold mb-1">{item.label}</p>
                    <p className="text-sm text-gray-700">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-gray-700 leading-relaxed">
              イベント対策と平常時の底上げのどちらに先に手を入れるべきか迷ったら、現状の数字をもとに切り分けるのが近道です。当社では、イベント運用の設計から平常時の土台づくりまで、店舗の状況に合わせてご一緒できます。まずはお気軽に<Link href="/contact" className="text-accent font-medium underline">ご相談</Link>ください。
            </p>
          </section>

          {/* Related */}
          <section className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              関連記事
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  slug: "rakuten-sales-improvement-guide",
                  title: "楽天の売上を上げる方法【総合ガイド】｜アクセス×転換率×客単価×リピートで考える売上の上げ方",
                },
                {
                  slug: "rakuten-rpp-roas-improvement",
                  title: "楽天RPP広告の費用対効果（ROAS）を上げる実践手順｜入札・キーワード・ページの直し方",
                },
                {
                  slug: "rakuten-repeat-ltv-crm",
                  title: "楽天のリピート率を上げてLTVを改善するCRM設計｜新規依存から抜け出す仕組みの作り方",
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
