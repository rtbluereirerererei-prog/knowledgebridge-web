import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "楽天で食品が売れない理由とEC売り方の手順｜差別化・賞味期限・ギフト・リピートで作る食品の売上",
  description:
    "楽天で食品が売れない理由を、差別化しにくさ・賞味期限/在庫・送料/温度帯・ギフト需要という食品EC特有の構造で整理し、売れる商品ページのコツ、のし・季節イベントの活かし方、消耗品ならではのリピート（F2）設計、広告・SEOの勘所、よくある失敗、今日できる第一歩までHowToで解説します。調味料・お酒・日本茶・和菓子・ギフト飲料など食品系の支援実績もあわせて紹介します。",
  keywords: [
    "楽天 食品 売れない",
    "楽天 食品 EC 売り方",
    "楽天 食品 商品ページ",
    "楽天 食品 ギフト",
    "楽天 食品 リピート",
    "楽天 食品 広告",
  ],
  openGraph: {
    title: "楽天で食品が売れない理由とEC売り方の手順｜差別化・ギフト・リピートで作る食品の売上",
    description:
      "楽天で食品が売れない理由を食品EC特有の構造で整理し、売れる商品ページ・ギフト/季節イベントの活かし方・リピート設計・広告/SEOの勘所・今日できる第一歩までHowToで解説します。",
    type: "article",
    publishedTime: "2026-05-18",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://knowledge-bridge.co.jp/blog/rakuten-food-ec",
  headline:
    "楽天で食品が売れない理由とEC売り方の手順｜差別化・賞味期限・ギフト・リピートで作る食品の売上",
  datePublished: "2026-05-18",
  dateModified: "2026-05-18",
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
    "楽天で食品が売れない理由を、差別化しにくさ・賞味期限/在庫・送料/温度帯・ギフト需要という食品EC特有の構造で整理し、売れる商品ページのコツ、のし・季節イベントの活かし方、消耗品ならではのリピート（F2）設計、広告・SEOの勘所、よくある失敗、今日できる第一歩までHowToで解説します。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/rakuten-food-ec",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "楽天で食品が売れないのは、何が原因のことが多いですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "食品は「同じような商品が多くて差別化しにくい」「賞味期限・在庫・温度帯・送料の制約がある」「ギフト需要を取りこぼしている」「一度買って終わりでリピートに繋がっていない」のいずれか、または複数が重なって売れないことが多いです。まずは自店の数字を、集客（アクセス）・転換率（買ってもらえるか）・リピート（また買ってもらえるか）のどこが弱いかに分けて見ると、原因を絞り込みやすくなります。",
      },
    },
    {
      "@type": "Question",
      name: "食品の商品ページでは、何を書けば転換率が上がりますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "食品では「おいしそうに見えること（シズル感のある写真）」と「不安の解消」を両立させることが転換率に効きます。具体的には、内容量・人数の目安・原材料やアレルゲン・賞味期限の目安・保存方法・配送の温度帯と日数を、買う前に迷わないよう明記します。味の伝わる写真と、これらの情報がそろっているだけで、買うかどうかの判断がしやすくなり、購入につながりやすくなります。なお食品表示は法令に沿って正確に記載してください。",
      },
    },
    {
      "@type": "Question",
      name: "食品でギフト需要を取り込むには、何から手をつければいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "まずは「ギフトとして買える状態」を整えることからです。のし・包装・メッセージカードへの対応を明記し、贈答用途（お中元・お歳暮・お祝い・お礼など）を商品名や写真で分かるようにします。そのうえで、季節イベントの少し前から準備し、贈り先に届く配送日の目安を示すと、ギフト目的の購入を取りこぼしにくくなります。自家用とギフトで入口を分けて見せるのも有効です。",
      },
    },
    {
      "@type": "Question",
      name: "食品はリピートが大事と聞きますが、具体的に何をすればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "消耗品である食品は、2回目の購入（F2）に繋げる設計が売上を安定させる鍵です。初回購入のお客様に、同梱物（次回使えるクーポンやおすすめの案内）、購入後のフォローメール、メルマガやLINEでの再案内といった「また買う理由ときっかけ」を用意します。一度きりで終わらせず、初回から2回目への導線を最初に設計しておくことが、食品ECでは特に効きます。",
      },
    },
    {
      "@type": "Question",
      name: "送料や温度帯（冷蔵・冷凍）が売れない原因になりますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "なり得ます。食品は送料や冷蔵・冷凍便のコストが価格に乗りやすく、購入のハードルになりがちです。対策としては、まとめ買いやセットで一回あたりの送料感を下げる、送料込みの見せ方を検討する、温度帯ごとに同梱可否を分かりやすく示す、といった工夫があります。「いくらで・どう届くか」を買う前に明確にするだけでも、配送への不安によるカゴ落ちを減らせます。",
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
            <time dateTime="2026-05-18" className="text-gray-400">
              2026.05.18
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            楽天で食品が売れない理由とECの売り方｜
            <br className="hidden md:inline" />
            差別化・ギフト・リピートで作る、食品ならではの売上の伸ばし方
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            楽天で食品が売れないとき、原因はだいたい決まっています。結論として、食品ECは<strong className="text-navy-900">「差別化しにくい・賞味期限や在庫の制約がある・送料や温度帯のハードルがある・ギフト需要がある」という食品ならではの構造</strong>を踏まえないと、良い商品でも売上に繋がりません。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            本記事では、<strong className="text-navy-900">食品ECが難しい理由、売れる商品ページのコツ、ギフト・季節イベントの活かし方、消耗品ならではのリピート設計、広告・SEOの勘所、よくある失敗、今日できる第一歩</strong>までを、楽天運営支援の現場目線でHowToとして整理します。調味料・お酒・日本茶・和菓子・ギフト飲料といった食品系の支援実績も交えて解説します。
          </p>

          {/* What you'll learn box */}
          <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">この記事でわかること</p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>・楽天で食品が売れない理由（食品EC特有の4つの難しさ）</li>
              <li>・食品で売れる商品ページのコツ（シズル＋不安の解消）</li>
              <li>・ギフト・のし・季節イベントの活かし方</li>
              <li>・消耗品だからこそ効くリピート（F2）の設計</li>
              <li>・食品での広告・SEOの勘所と、よくある失敗</li>
              <li>・今日できる第一歩（チェックリスト）</li>
            </ul>
          </div>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#difficulty" className="hover:text-accent transition-colors">1. 食品ECならではの難しさ（売れない理由の正体）</a></li>
              <li><a href="#page" className="hover:text-accent transition-colors">2. 食品で売れる商品ページのコツ</a></li>
              <li><a href="#gift" className="hover:text-accent transition-colors">3. ギフト・のし・季節イベントの活かし方</a></li>
              <li><a href="#repeat" className="hover:text-accent transition-colors">4. リピート設計（消耗品＝F2が命）</a></li>
              <li><a href="#ad-seo" className="hover:text-accent transition-colors">5. 広告・SEOの食品での勘所</a></li>
              <li><a href="#mistakes" className="hover:text-accent transition-colors">6. よくある失敗</a></li>
              <li><a href="#first-step" className="hover:text-accent transition-colors">7. 今日できる第一歩（チェックリスト）</a></li>
              <li><a href="#know-how" className="hover:text-accent transition-colors">8. 食品系の支援実績から（当社の現場より）</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">9. よくある質問（FAQ）</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">10. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="difficulty" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. 食品ECならではの難しさ（売れない理由の正体）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、楽天で食品が売れない理由は<strong className="text-navy-900">「食品という商材そのものが持つ4つの構造的な難しさ」</strong>に集約されます。商品の良し悪しの前に、この構造を踏まえているかで売れ方が変わります。まずは自店がどこで詰まっているかを見極めるところから始めます。
            </p>

            <div className="space-y-5 mb-8">
              {[
                {
                  title: "①差別化しにくい",
                  body: "食品は見た目や味の違いがページ上で伝わりにくく、似た商品が並ぶと価格で比べられがちです。「何が・どう違うのか」を言葉と写真で伝えないと、選ぶ理由が生まれません。",
                },
                {
                  title: "②賞味期限・在庫の制約",
                  body: "賞味期限があるため、作りすぎ・仕入れすぎは廃棄リスクに、欠品は機会損失になります。売れ方の波を読んで在庫を持つ難しさが、攻めの施策を打ちにくくします。",
                },
                {
                  title: "③送料・温度帯のハードル",
                  body: "冷蔵・冷凍便や送料が価格に乗りやすく、購入のハードルになります。「いくらで・どう届くか」が分かりにくいと、カゴに入れても買わずに離脱されやすくなります。",
                },
                {
                  title: "④ギフト需要の存在",
                  body: "食品はお中元・お歳暮・お祝いなどギフト需要が大きい商材です。ギフトとして買える状態（のし・包装・贈答の見せ方）が整っていないと、大きな需要をまるごと取りこぼします。",
                },
              ].map((item) => (
                <div key={item.title} className="border border-gray-200 rounded-lg p-5">
                  <p className="text-base font-bold text-navy-900 mb-2">{item.title}</p>
                  <p className="text-sm text-gray-700 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              第一原理で考えると、お客様が本当に解きたいのは「失敗せずに、おいしいものを・安心して・ちゃんと届く形で買いたい」という欲求です。食品ECの難しさは、裏を返せば<strong className="text-navy-900">この不安を一つずつ消すだけで、選ばれる理由になる</strong>ということでもあります。
            </p>
            <p className="text-gray-700 leading-relaxed">
              なお、売れない原因をアクセス・転換率・リピートの構造で切り分ける考え方は、食品に限らず共通です。全体像から整理したい場合は<Link href="/blog/rakuten-sales-improvement-guide" className="text-accent font-medium underline">楽天の売上を上げる方法【総合ガイド】</Link>もあわせてご覧ください。
            </p>
          </section>

          {/* Section 2 */}
          <section id="page" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. 食品で売れる商品ページのコツ
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、食品の商品ページは<strong className="text-navy-900">「おいしそうに見せる（シズル）」と「不安を消す（情報）」の両輪</strong>で作ると転換率が上がります。どちらか一方では足りません。味の魅力で惹きつけ、安心情報で背中を押す、という順番です。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">シズル感で「おいしそう」を伝える</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              食品は味が直接伝えられない分、写真が決め手になります。湯気・断面・盛り付け・食べているシーンなど、<strong className="text-navy-900">「食べたくなる瞬間」</strong>を見せます。文字よりも一枚の写真が、味の想像をつくります。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">買う前の不安を、先回りして消す</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              食品で離脱を生むのは「分からない」です。次の情報は、買う前に迷わないよう必ず明記します。
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "内容量・人数の目安（何人で・どれくらい楽しめるか）",
                "原材料・アレルゲン・賞味期限の目安・保存方法（法令に沿って正確に）",
                "配送の温度帯（常温／冷蔵／冷凍）と、届くまでの日数の目安",
                "送料の考え方（まとめ買い・セットでのお得感）",
                "ギフト対応（のし・包装・メッセージカードの可否）",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                ポイントは<strong className="text-navy-900">「おいしそう」と「安心」をセットで見せる</strong>ことです。味で惹きつけても、届き方や中身が分からなければ買われません。逆に情報だけ並べても、食べたくならなければ選ばれません。
              </p>
            </div>

            <p className="text-gray-700 leading-relaxed">
              ファーストビューの作り方や訴求の順番など、商品ページ全体の作り込みは<Link href="/blog/rakuten-product-page-guide" className="text-accent font-medium underline">売れる楽天商品ページの作り方</Link>で詳しく解説しています。あわせてご覧ください。
            </p>
          </section>

          {/* Section 3 */}
          <section id="gift" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. ギフト・のし・季節イベントの活かし方
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、食品ECは<strong className="text-navy-900">ギフト需要と季節イベントを取り込めるかで、売上の上限が大きく変わります</strong>。自家用だけを見ていると、食品最大の需要であるギフトをまるごと逃します。「ギフトとして買える状態」を整えるのが先決です。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">「ギフトとして買える状態」を整える</h3>
            <ul className="space-y-3 mb-8">
              {[
                "のし・包装・メッセージカードへの対応を、ページ上で分かりやすく明記する",
                "贈答用途（お中元・お歳暮・お祝い・お礼・内祝いなど）を商品名や写真で示す",
                "自家用とギフトで入口を分け、それぞれの不安に答える（贈り先への配送日など）",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="text-lg font-bold text-navy-900 mb-4">季節イベントは「少し前」から準備する</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              食品はお中元・お歳暮・母の日・敬老の日・年末年始など、季節の需要がはっきりしています。需要の山が来てから動くのでは遅く、<strong className="text-navy-900">少し前から準備し、贈り先に届く配送日の目安を示しておく</strong>ことで取りこぼしを防げます。楽天のイベント（スーパーSALEやお買い物マラソン）と季節需要が重なる時期は、特に設計が効きます。
            </p>
            <p className="text-gray-700 leading-relaxed">
              イベント前の準備から当日運用までの具体的な手順は、<Link href="/blog/rakuten-event-strategy" className="text-accent font-medium underline">楽天スーパーSALE・お買い物マラソンで売上を作る対策手順</Link>をご覧ください。
            </p>
          </section>

          {/* Section 4 */}
          <section id="repeat" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. リピート設計（消耗品＝F2が命）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、食品は消耗品だからこそ<strong className="text-navy-900">2回目の購入（F2）に繋げられるかで売上の安定が決まります</strong>。新規をいくら集めても一度きりで終われば、広告に頼り続ける不安定な店舗になります。食品ECでは「また買う理由ときっかけ」を最初から設計しておくことが効きます。
            </p>

            <p className="text-gray-700 leading-relaxed mb-4">
              初回購入から2回目へ繋ぐために、次の導線を用意します。
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "同梱物（次回使えるクーポン・おすすめの案内・ブランドの想いを伝える一枚）",
                "購入後のフォローメール（届いた頃合いでのお礼と、おいしい食べ方・次回案内）",
                "メルマガ・LINEでの再案内（季節商品や定番の買い時を、タイミング良く届ける）",
                "定番品への誘導（一度気に入ったものを、迷わず買い直せる導線）",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                考え方は<strong className="text-navy-900">「蛇口（新規）と受け皿（リピート）はセット」</strong>です。新規だけを増やしても、受け皿がなければ水は溜まりません。初回購入の瞬間に、2回目への一歩を必ず用意しておきます。
              </p>
            </div>

            <p className="text-gray-700 leading-relaxed">
              リピート率とLTVを上げるCRMの仕組みづくりは、<Link href="/blog/rakuten-repeat-ltv-crm" className="text-accent font-medium underline">楽天のリピート率を上げてLTVを改善するCRM設計</Link>で詳しく解説しています。
            </p>
          </section>

          {/* Section 5 */}
          <section id="ad-seo" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. 広告・SEOの食品での勘所
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、食品の広告・SEOは<strong className="text-navy-900">「ギフト用途や季節の言葉まで含めて狙う」「広告は勝てる商品に絞る」</strong>のが勘所です。一般的な商品名だけで戦うと、似た商品の価格競争に巻き込まれます。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">SEO：用途・季節・贈答の言葉まで拾う</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              食品は「商品名＋用途（ギフト・お中元・内祝い・お取り寄せ）」「商品名＋特徴（個包装・無添加の表記は事実に基づいて）」など、お客様が実際に探す言葉まで含めて商品名・説明文を整えると、価格以外の入口でアクセスを取れます。検索される言葉は、自家用とギフトで違う点にも注意します。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">広告：勝てる商品・時期に絞る</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              食品は粗利が薄いカテゴリも多く、広告を全商品に薄く広げると採算が合いません。<strong className="text-navy-900">転換率が良い商品・ギフト需要が立ち上がる時期に絞って配信</strong>し、無駄なキーワードを削ってから配分し直すのが基本です。客単価を上げやすいセットやギフトに広告を寄せると、費用対効果が改善しやすくなります。
            </p>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※商品名・説明文に書く表現は、必ず事実に基づいて正確に記載してください。効果・効能の断定や、根拠のない最上級表現は、食品表示や景品表示の観点から避ける必要があります。「おいしさ」や「使い方」を伝えることと、効能をうたうことは分けて考えます。
              </p>
            </div>
          </section>

          {/* Section 6 */}
          <section id="mistakes" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. よくある失敗
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、食品ECでよく見る失敗は<strong className="text-navy-900">「不安を残したまま売ろうとする」「ギフトを取りこぼす」「新規だけを追う」</strong>の3つに集約されます。どれも、構造を知っていれば避けられるものです。
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "配送・温度帯・送料が分かりにくく、カゴに入れても離脱される",
                "おいしそうな写真がなく、味の魅力が伝わらないまま価格で比べられる",
                "のし・包装の案内がなく、ギフト需要をまるごと逃している",
                "新規獲得ばかりに広告費を使い、2回目購入の導線がない",
                "賞味期限を気にして攻めの在庫が持てず、売れる時期に欠品する",
                "粗利を見ずに全商品へ広告を薄く配信し、費用対効果が合わない",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-700 leading-relaxed">
              共通するのは<strong className="text-navy-900">「お客様の不安や需要の形に、店舗の作りが追いついていない」</strong>という点です。商品を変えなくても、見せ方と導線を整えるだけで改善できる余地が大きいのが食品ECの特徴です。
            </p>
          </section>

          {/* Section 7 */}
          <section id="first-step" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. 今日できる第一歩（チェックリスト）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、まずは<strong className="text-navy-900">「主力商品ページの不安を消す」「ギフト対応を明記する」「2回目への一言を足す」</strong>の3つから始めれば十分です。大きな改修は要りません。今日、主力商品1つから手をつけられます。
            </p>

            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <p className="text-sm font-bold text-navy-900 mb-4">今日のチェックリスト（主力商品1つで）</p>
              <ul className="space-y-3">
                {[
                  "内容量・賞味期限の目安・保存方法・アレルゲンを、ページ上で明記したか",
                  "配送の温度帯と届くまでの日数、送料の考え方を分かりやすく書いたか",
                  "「食べたくなる」写真（断面・盛り付け・湯気など）が1枚以上あるか",
                  "のし・包装・贈答用途の案内を、買う前に分かる位置に置いたか",
                  "同梱物か購入後メールに「次回また買いたくなる一言」を入れたか",
                ].map((item, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="text-accent font-bold shrink-0">{i + 1}.</span>
                    <span className="text-sm text-gray-700 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-gray-700 leading-relaxed">
              この5つを主力商品で一通り整えてから、商品数や広告を広げます。順番を守ると、無駄な工程を増やさずに改善が回ります。
            </p>
          </section>

          {/* Section 8 / Original + 実績 */}
          <section id="know-how" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              8. 食品系の支援実績から（当社の現場より）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここからは一般論ではなく、当社が食品系の店舗を支援してきた中で<strong className="text-navy-900">実際に効いた「考え方」</strong>を、現場の手応えとあわせてお伝えします。当社は調味料・お酒・日本茶・和菓子・ギフト飲料・フルーツスイーツなど、食品系の楽天店舗を数多く支援してきました。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">食品で当社が大切にしている見方</h3>
            {[
              {
                num: "1",
                title: "価格を下げる前に「実質値引き」で守る",
                body: "高単価の食品ほど、値下げは利益とブランドを削ります。私たちは価格を据え置いたまま、送料無料クーポンやポイントをイベントに集中させる「実質値引き」で転換率を動かすことを優先します。安売りに逃げないのが、食品で勝ち続ける条件です。",
              },
              {
                num: "2",
                title: "新規より先に「2回目の受け皿」を作る",
                body: "消耗品である食品は、リピートが整っていない状態で新規を増やしても水が溜まりません。私たちは初回購入の同梱物・フォロー・再案内という受け皿を先に作ってから集客を強めます。順番を逆にしないことを徹底しています。",
              },
              {
                num: "3",
                title: "ギフトと自家用を分けて設計する",
                body: "食品はギフトと自家用で、買う理由も探す言葉も配送の不安も違います。私たちは入口・見せ方・訴求を分けて設計し、季節需要の少し前から仕込みます。ギフトを「ついで」にせず、独立した売上の柱として扱います。",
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

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg my-8">
              <p className="font-bold text-navy-900 mb-2">支援実績から（実際の現場より）</p>
              <p className="text-gray-700 leading-relaxed mb-3">
                高級フルーツスイーツの店舗では、アクセスはあるのに転換率が伸びない状態に対し、値下げをせず「実質値引き」の設計に切り替えたところ、転換率が大きく改善し、月商が過去最高水準まで伸びました。京都の日本茶店舗では、急須など器具の新規購入者を茶葉の2回目購入へ繋ぐ設計に変えたことで、広告への依存度を下げながら売上を前年比プラスに伸ばせました。和菓子のギフト店舗では、イベント仕様への全面切替で指名・カテゴリ検索の上位に入り、リピート比率が大きく高まりました。お酒の店舗では、高粗利商品と人気商品を組み合わせた「選べるセット」で利益を確保しながら年間売上が大きく伸びています。共通するのは、商品そのものより「見せ方・導線・タイミング」を食品の構造に合わせて直したことです。
              </p>
              <Link href="/cases" className="text-accent font-medium underline">公開している事例はこちら</Link>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※ここで紹介しているのは当社の「考え方」と現場での手応えであり、数値は概数・定性に丸めています。具体的な設定や個別店舗の固有情報は含みません。実際の改善は店舗ごとの数字と商材を見て行います。食品系の支援を一緒に進めた事例は、<Link href="/cases" className="text-accent font-medium underline">導入事例</Link>をご覧ください。
              </p>
            </div>
          </section>

          {/* Section 9 / FAQ */}
          <section id="faq" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              9. よくある質問（FAQ）
            </h2>

            <div className="space-y-4">
              {[
                {
                  q: "楽天で食品が売れないのは、何が原因のことが多いですか？",
                  a: "食品は「同じような商品が多くて差別化しにくい」「賞味期限・在庫・温度帯・送料の制約がある」「ギフト需要を取りこぼしている」「一度買って終わりでリピートに繋がっていない」のいずれか、または複数が重なって売れないことが多いです。まずは自店の数字を、集客（アクセス）・転換率（買ってもらえるか）・リピート（また買ってもらえるか）のどこが弱いかに分けて見ると、原因を絞り込みやすくなります。",
                },
                {
                  q: "食品の商品ページでは、何を書けば転換率が上がりますか？",
                  a: "食品では「おいしそうに見えること（シズル感のある写真）」と「不安の解消」を両立させることが転換率に効きます。具体的には、内容量・人数の目安・原材料やアレルゲン・賞味期限の目安・保存方法・配送の温度帯と日数を、買う前に迷わないよう明記します。味の伝わる写真と、これらの情報がそろっているだけで、買うかどうかの判断がしやすくなり、購入につながりやすくなります。なお食品表示は法令に沿って正確に記載してください。",
                },
                {
                  q: "食品でギフト需要を取り込むには、何から手をつければいいですか？",
                  a: "まずは「ギフトとして買える状態」を整えることからです。のし・包装・メッセージカードへの対応を明記し、贈答用途（お中元・お歳暮・お祝い・お礼など）を商品名や写真で分かるようにします。そのうえで、季節イベントの少し前から準備し、贈り先に届く配送日の目安を示すと、ギフト目的の購入を取りこぼしにくくなります。自家用とギフトで入口を分けて見せるのも有効です。",
                },
                {
                  q: "食品はリピートが大事と聞きますが、具体的に何をすればいいですか？",
                  a: "消耗品である食品は、2回目の購入（F2）に繋げる設計が売上を安定させる鍵です。初回購入のお客様に、同梱物（次回使えるクーポンやおすすめの案内）、購入後のフォローメール、メルマガやLINEでの再案内といった「また買う理由ときっかけ」を用意します。一度きりで終わらせず、初回から2回目への導線を最初に設計しておくことが、食品ECでは特に効きます。",
                },
                {
                  q: "送料や温度帯（冷蔵・冷凍）が売れない原因になりますか？",
                  a: "なり得ます。食品は送料や冷蔵・冷凍便のコストが価格に乗りやすく、購入のハードルになりがちです。対策としては、まとめ買いやセットで一回あたりの送料感を下げる、送料込みの見せ方を検討する、温度帯ごとに同梱可否を分かりやすく示す、といった工夫があります。「いくらで・どう届くか」を買う前に明確にするだけでも、配送への不安によるカゴ落ちを減らせます。",
                },
              ].map((item, i) => (
                <div key={i} className="border border-gray-200 rounded-lg p-5">
                  <p className="text-sm text-navy-900 font-bold mb-2">Q. {item.q}</p>
                  <p className="text-sm text-gray-700 leading-relaxed">A. {item.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 10 / Summary */}
          <section id="summary" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              10. まとめ
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              楽天で食品が売れないのは、商品が悪いからではなく<strong className="text-navy-900">食品ならではの構造（差別化しにくさ・賞味期限/在庫・送料/温度帯・ギフト需要）に店舗の作りが追いついていない</strong>ことが多いです。やることはシンプルで、商品ページで「おいしそう」と「安心」を両立させ、ギフトと季節需要を取り込み、消耗品だからこそ2回目（F2）への受け皿を先に作る。広告は勝てる商品と時期に絞る。まずは主力商品1つから、不安を消し・ギフトを明記し・2回目への一言を足すところから始めれば十分です。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "売れない理由",
                    value: "差別化・賞味期限/在庫・送料/温度帯・ギフトの4つの構造",
                  },
                  {
                    label: "商品ページ",
                    value: "シズル（おいしそう）＋不安の解消をセットで",
                  },
                  {
                    label: "ギフト・季節",
                    value: "のし・包装を明記し、需要の少し前から準備",
                  },
                  {
                    label: "リピート",
                    value: "消耗品はF2が命。受け皿を先に作る",
                  },
                  {
                    label: "広告・SEO",
                    value: "用途・季節の言葉を拾い、広告は勝てる商品に絞る",
                  },
                  {
                    label: "第一歩",
                    value: "主力1つで不安を消し・ギフト明記・2回目導線",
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
              <p className="text-lg font-bold mb-3">食品の売り方、構造から見直してみませんか？</p>
              <p className="text-sm text-gray-300 leading-relaxed mb-6">
                調味料・お酒・日本茶・和菓子・ギフト飲料など、食品系の楽天店舗を数多く支援してきました。商品ページ・ギフト設計・リピート導線を、御社の商材に合わせて一緒に組み立てます。まずはお気軽にご相談ください。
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
                  slug: "rakuten-product-page-guide",
                  title: "売れる楽天商品ページの作り方｜ファーストビュー・訴求順・スマホ最適化の手順",
                },
                {
                  slug: "rakuten-repeat-ltv-crm",
                  title: "楽天のリピート率を上げてLTVを改善するCRM設計｜新規依存から抜け出す仕組みの作り方",
                },
                {
                  slug: "rakuten-event-strategy",
                  title: "楽天スーパーSALE・お買い物マラソンで売上を作る対策手順｜事前準備から当日運用・反動防止まで",
                },
                {
                  slug: "rakuten-sales-improvement-guide",
                  title: "楽天の売上を上げる方法【総合ガイド】｜アクセス×転換率×客単価×リピートで考える売上の上げ方",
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
