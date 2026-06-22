import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "楽天で検索順位が下がった原因の特定と復旧｜下落の確認・切り分けフローと打ち手",
  description:
    "楽天で検索順位が下がったときの原因の特定と復旧手順を解説。転換率の低下・在庫切れ・レビューの悪化・競合の台頭・楽天仕様の変動・商品名のいじりすぎなど主な原因を整理し、順位下落の確認手順、原因の切り分けフロー、復旧の打ち手、やってはいけないこと、今日できるチェックリストまで、楽天運営支援の現場目線でまとめます。",
  keywords: [
    "楽天 検索順位 下がった 原因",
    "楽天 検索 順位 落ちた",
    "楽天 SEO 順位 下落",
    "楽天 検索順位 復旧",
    "楽天 検索 表示されない",
    "楽天 順位 戻らない",
  ],
  openGraph: {
    title: "楽天で検索順位が下がった原因の特定と復旧｜下落の確認・切り分けフローと打ち手",
    description:
      "楽天で検索順位が下がったときの原因の特定と復旧手順を解説。主な原因の整理、下落の確認手順、原因の切り分けフロー、復旧の打ち手、やってはいけないこと、今日できるチェックリストまで現場目線でまとめます。",
    type: "article",
    publishedTime: "2026-05-05",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://knowledge-bridge.co.jp/blog/rakuten-ranking-drop",
  headline:
    "楽天で検索順位が下がった原因の特定と復旧｜下落の確認・切り分けフローと打ち手",
  datePublished: "2026-05-05",
  dateModified: "2026-05-05",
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
    "楽天で検索順位が下がったときの原因の特定と復旧手順を解説。転換率の低下・在庫切れ・レビューの悪化・競合の台頭・楽天仕様の変動・商品名のいじりすぎなど主な原因を整理し、順位下落の確認手順、原因の切り分けフロー、復旧の打ち手、やってはいけないこと、今日できるチェックリストまでまとめます。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/rakuten-ranking-drop",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "楽天で検索順位が下がったら、まず何を確認すればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "まずは「本当に順位が下がったのか」を、対象キーワードと検索条件をそろえて確認することをおすすめします。同じキーワード・同じ並び順（楽天標準のおすすめ順など）・同じ日時帯で、複数日にわたって見て、実際に下がっているかを確かめます。次に、在庫が切れていないか、商品名や商品ページを直近で変更していないか、転換率やアクセスが落ちていないかを順に確認します。一時的な変動と本当の下落を切り分けるのが、最初の一歩です。",
      },
    },
    {
      "@type": "Question",
      name: "在庫切れや売り切れでも検索順位は下がりますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "在庫の状態が検索での見え方に影響する可能性は一般に指摘されますが、楽天検索の正確な仕様は公開範囲が限られ、変わることもあります。確実な仕様はRMSの管理画面や楽天公式の案内でご確認ください。実務上は、売り切れや在庫切れが続くと購入につながらず、結果として転換率やアクセスの低下を招きやすいため、順位の観点でも在庫を切らさない運用は重要だと考えています。まずは在庫状況を確認し、欠品があれば早めに解消することをおすすめします。",
      },
    },
    {
      "@type": "Question",
      name: "順位が下がったとき、商品名を変えれば戻りますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "焦って商品名を頻繁に変えることは、おすすめしません。商品名は検索での見え方に関わる要素のひとつとされますが、短期間に何度も変えると、何が効いて何が悪かったのかが分からなくなり、かえって復旧を遅らせやすくなります。まずは原因を切り分け、商品名以外（在庫・転換率・レビュー・競合・仕様変更）の可能性をつぶしたうえで、変える場合も一度に大きく変えず、影響を見ながら少しずつ調整することをおすすめします。",
      },
    },
    {
      "@type": "Question",
      name: "自分のミスではなく、楽天側の仕様変更で下がることはありますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "可能性はあります。検索の並び順に関わる仕様は変わることがあり、その場合は自店舗だけでなく同じジャンルの多くの店舗で同時に順位が動くことがあります。ただし楽天検索の仕様は公開範囲が限られるため、断定はできません。見分け方としては、競合も含めて広く順位が動いているか、特定の時期から一斉に変わっていないかを確認します。最新の仕様や変更の有無は、RMSの管理画面や楽天公式の案内で確認することをおすすめします。",
      },
    },
    {
      "@type": "Question",
      name: "順位が下がってから、どれくらいで復旧しますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "復旧までの期間は原因によって大きく異なり、一律にはお答えできません。在庫切れの解消のように比較的早く影響が出る場合もあれば、転換率やレビューの改善のように積み上げに時間がかかる場合もあります。大切なのは、原因を一つに絞って打ち手を打ち、変えたら結果を見て次を判断する、という地道な繰り返しです。早く戻したいからと複数を同時に変えると、何が効いたか分からなくなるため、原因を切り分けて順に対処することをおすすめします。",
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
              集客・SEO
            </span>
            <time dateTime="2026-05-05" className="text-gray-400">
              2026.05.05
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            楽天で検索順位が下がった原因の特定と復旧｜
            <br className="hidden md:inline" />
            下落の確認・原因の切り分けフローと、復旧の打ち手
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            楽天で検索順位が下がると、「何が原因か分からないまま、とりあえず商品名をいじってしまう」状態になりがちです。結論として、復旧の近道は<strong className="text-navy-900">原因を切り分けてから一つずつ手を打つ</strong>ことです。順位が下がる原因は、転換率の低下・在庫切れ・レビューの悪化・競合の台頭・楽天仕様の変動・商品名のいじりすぎなどに分けられます。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            本記事では、<strong className="text-navy-900">下落の確認手順、原因の切り分けフロー、復旧の打ち手、やってはいけないこと、今日できるチェックリスト</strong>を、楽天運営支援の現場目線で整理します。なお本記事は「検索順位が下がった原因の特定と復旧」に絞っており、売上そのものの急落や、順位の上げ方は別記事でご案内します。
          </p>

          {/* What you'll learn box */}
          <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">この記事でわかること</p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>・検索順位が下がる主な原因（6つの観点）</li>
              <li>・本当に下がったのかを確かめる確認手順</li>
              <li>・原因を絞り込む切り分けフロー（番号手順）</li>
              <li>・原因別の復旧の打ち手と、やってはいけないこと</li>
              <li>・今日できるチェックリストと、現場で見ている勘所</li>
            </ul>
          </div>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#causes" className="hover:text-accent transition-colors">1. 検索順位が下がる主な原因</a></li>
              <li><a href="#confirm" className="hover:text-accent transition-colors">2. 順位下落の確認手順（本当に下がったのか）</a></li>
              <li><a href="#flow" className="hover:text-accent transition-colors">3. 原因の切り分けフロー（番号手順）</a></li>
              <li><a href="#recover" className="hover:text-accent transition-colors">4. 原因別・復旧の打ち手</a></li>
              <li><a href="#dont" className="hover:text-accent transition-colors">5. やってはいけないこと</a></li>
              <li><a href="#checklist" className="hover:text-accent transition-colors">6. 今日できるチェックリスト</a></li>
              <li><a href="#know-how" className="hover:text-accent transition-colors">7. 当社が現場で見ている順位下落の勘所</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">8. よくある質問（FAQ）</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">9. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="causes" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. 検索順位が下がる主な原因
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、楽天で検索順位が下がる原因は<strong className="text-navy-900">大きく6つの観点に分けて疑う</strong>と、思い込みで対処を誤りにくくなります。以下はいずれも「下がる要因になり得る」ものであり、確実な仕様ではない点はあらかじめ押さえておいてください。
            </p>

            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※楽天検索の並び順に関わる仕様は公開範囲が限られ、変わることがあります。本記事で挙げる原因は、現場での経験と一般的な考え方にもとづく「疑うべき観点」であり、各要素が順位に与える正確な影響は、RMSの管理画面や楽天公式の案内でご確認ください。
              </p>
            </div>

            <div className="space-y-6 mb-8">
              {[
                {
                  num: "1",
                  title: "転換率（CVR）の低下",
                  body: "アクセスはあるのに売れない状態が続くと、順位に影響する可能性があります。価格・送料・ページの分かりにくさ・競合との見劣りなどで、買われにくくなっていないかを疑います。",
                },
                {
                  num: "2",
                  title: "在庫切れ・売り切れ",
                  body: "欠品や売り切れが続くと購入につながらず、結果として評価を下げやすいと考えられます。主力商品が一時的にでも在庫切れになっていなかったかを確認します。",
                },
                {
                  num: "3",
                  title: "レビューの悪化",
                  body: "低評価の増加やレビュー数の伸び悩みは、購入の判断に影響し、転換率を通じて順位にも響きやすい要素です。直近で目立つ低評価が付いていないかを見ます。",
                },
                {
                  num: "4",
                  title: "競合の台頭",
                  body: "自店舗が変わっていなくても、競合が値下げ・ページ改善・広告強化などで伸びれば、相対的に順位が下がることがあります。下落は自分のミスとは限りません。",
                },
                {
                  num: "5",
                  title: "楽天仕様の変動",
                  body: "検索の並び順に関わる仕様が変わると、同ジャンルの多くの店舗で同時に順位が動くことがあります。ただし仕様は公開範囲が限られるため、断定せず広く確認します。",
                },
                {
                  num: "6",
                  title: "商品名をいじりすぎている",
                  body: "短期間に商品名や商品ページを何度も変えると、検索での見え方が安定せず、何が効いたか分からなくなりがちです。直近の変更履歴がないかを振り返ります。",
                },
              ].map((item) => (
                <div key={item.num} className="flex gap-4">
                  <span className="bg-accent text-white text-sm font-bold w-7 h-7 rounded-full flex items-center justify-center shrink-0">{item.num}</span>
                  <div>
                    <h4 className="text-base font-bold text-navy-900 mb-1">{item.title}</h4>
                    <p className="text-gray-700 leading-relaxed text-sm">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-gray-700 leading-relaxed">
              なお本記事は「検索順位が下がった原因の特定と復旧」に絞っています。順位そのものの上げ方は<Link href="/blog/rakuten-seo-guide" className="text-accent font-medium underline">楽天SEOの上げ方</Link>を、売上そのものが急に落ちたときの原因特定は<Link href="/blog/rakuten-sales-drop-causes" className="text-accent font-medium underline">楽天で売上が急に下がった原因の特定手順</Link>をご覧ください。順位と売上は連動しますが、見る切り口が異なります。
            </p>
          </section>

          {/* Section 2 */}
          <section id="confirm" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. 順位下落の確認手順（本当に下がったのか）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、原因を探す前に<strong className="text-navy-900">「本当に・どのキーワードで・どれくらい下がったのか」を条件をそろえて確認する</strong>ことが先決です。一時的なぶれを下落と勘違いして対処すると、かえって状態を悪化させかねません。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">条件をそろえて見る</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              検索順位は見る条件で変わります。次の条件をそろえて確認してください。
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "同じキーワードで見る（複数の主要キーワードを決めておく）",
                "同じ並び順で見る（楽天標準のおすすめ順など、条件を固定する）",
                "同じ時間帯・複数日で見る（一日だけのぶれと、続く下落を分ける）",
                "広告枠と通常の検索結果を混同しない（広告での表示は順位とは別）",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                ポイントは<strong className="text-navy-900">「順位」と「アクセス・転換率」を合わせて見る</strong>ことです。順位が下がっていればアクセスも減りやすいはずで、両方の動きが食い違うときは、見ている条件や計測の問題を疑います。日々の数字の見方は<Link href="/blog/rakuten-rms-kpi-guide" className="text-accent font-medium underline">楽天RMSで見るべきKPIと数字の見方</Link>もあわせてご覧ください。
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section id="flow" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. 原因の切り分けフロー（番号手順）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、原因は<strong className="text-navy-900">「自分側で変えたこと → 商品の状態 → 外部要因」の順に上から潰す</strong>と、最短で絞り込めます。次の番号手順に沿って、上から確認してください。途中で当てはまる原因が見つかったら、まずそこを手当てします。
            </p>

            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <ol className="space-y-4 text-sm text-gray-700">
                <li className="flex gap-3">
                  <span className="bg-navy-900 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shrink-0">1</span>
                  <span className="leading-relaxed"><strong className="text-navy-900">直近で自分が変えたことを洗い出す。</strong>商品名・商品ページ・価格・送料・カテゴリ設定などを、下落の前後で変更していないかを振り返る。変更があれば、まずそれを疑う。</span>
                </li>
                <li className="flex gap-3">
                  <span className="bg-navy-900 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shrink-0">2</span>
                  <span className="leading-relaxed"><strong className="text-navy-900">在庫・売り切れを確認する。</strong>対象商品やその関連商品が、下落の時期に在庫切れ・売り切れになっていなかったかを確認する。</span>
                </li>
                <li className="flex gap-3">
                  <span className="bg-navy-900 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shrink-0">3</span>
                  <span className="leading-relaxed"><strong className="text-navy-900">転換率の変化を見る。</strong>アクセスは保てているのに転換率だけが落ちていないかを確認する。落ちていれば、価格・ページ・レビューなど「買われない理由」を疑う。</span>
                </li>
                <li className="flex gap-3">
                  <span className="bg-navy-900 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shrink-0">4</span>
                  <span className="leading-relaxed"><strong className="text-navy-900">レビューの直近の動きを見る。</strong>目立つ位置に低評価が付いていないか、レビューの伸びが止まっていないかを確認する。</span>
                </li>
                <li className="flex gap-3">
                  <span className="bg-navy-900 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shrink-0">5</span>
                  <span className="leading-relaxed"><strong className="text-navy-900">競合の動きを確認する。</strong>同じキーワードの上位に、最近伸びてきた競合がいないか、値下げやページ刷新をしていないかを見る。自分は変わっていなくても相対的に下がることがある。</span>
                </li>
                <li className="flex gap-3">
                  <span className="bg-navy-900 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shrink-0">6</span>
                  <span className="leading-relaxed"><strong className="text-navy-900">仕様変更の可能性を確認する。</strong>同ジャンルの多くの店舗で同時に順位が動いているなら、楽天側の仕様変動を疑う。最新情報はRMSや楽天公式の案内で確認する。</span>
                </li>
              </ol>
            </div>

            <p className="text-gray-700 leading-relaxed">
              この順番に意味があります。<strong className="text-navy-900">自分で変えたことは取り消せば検証しやすく、外部要因は自分では動かせない</strong>からです。コントロールできるものから順に潰すことで、無駄打ちを減らせます。1〜4で原因が見つからず、競合や仕様変動が疑われる場合は、慌てて自店舗をいじらず、まず観察に回るのが安全です。
            </p>
          </section>

          {/* Section 4 */}
          <section id="recover" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. 原因別・復旧の打ち手
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、復旧は<strong className="text-navy-900">原因を一つに絞り、変えたら結果を見て次を判断する</strong>のが基本です。複数を同時に変えると、何が効いたか分からなくなります。下表は原因ごとの代表的な打ち手の考え方です。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">疑う原因</th>
                    <th className="px-4 py-3 text-left font-medium">復旧の打ち手（考え方）</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["転換率の低下", "価格・送料の見直し、ページの分かりにくさの改善、レビューや在庫表示の整理など、買われない理由を一つずつ取り除く"],
                    ["在庫切れ・売り切れ", "欠品を早期に解消し、再発しない発注・在庫管理に整える。主力商品は特に切らさない"],
                    ["レビューの悪化", "低評価の内容を改善に反映し、購入後の案内や同梱物などで満足度を高める運用を整える"],
                    ["競合の台頭", "競合との違い（価格・ページ・品揃え）を見直し、自店舗の見劣りしている点を具体的に直す"],
                    ["楽天仕様の変動", "自店舗をむやみにいじらず、RMS・楽天公式で最新情報を確認。基本（在庫・転換率・レビュー）を整えて様子を見る"],
                    ["商品名のいじりすぎ", "頻繁な変更を止め、変える場合も一度に大きく変えず、影響を見ながら少しずつ調整する"],
                  ].map((row) => (
                    <tr key={row[0]} className="border-t border-gray-200">
                      <td className="px-4 py-3 text-navy-900 font-medium">{row[0]}</td>
                      <td className="px-4 py-3 text-gray-700">{row[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              どの打ち手にも共通するのは、<strong className="text-navy-900">「一度に一つだけ変え、変えた日付と内容を記録し、結果を見て次を決める」</strong>という進め方です。これを守るだけで、復旧のスピードと再現性が大きく変わります。
            </p>

            {/* Inline CTA #1 */}
            <div className="bg-navy-900 text-white rounded-xl p-8">
              <p className="text-lg font-bold mb-3">原因の切り分けで止まっていませんか？</p>
              <p className="text-sm text-gray-300 leading-relaxed mb-6">
                順位が下がった原因がどこにあるのか、自店舗の数字を一緒に見ながら切り分け、復旧の打ち手まで伴走します。まずはお気軽にご相談ください。
              </p>
              <Link
                href="/contact"
                className="inline-block bg-accent text-white font-medium px-6 py-3 rounded-lg hover:opacity-90 transition-opacity text-sm"
              >
                無料で相談する →
              </Link>
            </div>
          </section>

          {/* Section 5 */}
          <section id="dont" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. やってはいけないこと
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、順位が下がったときに<strong className="text-navy-900">焦って動くことが、いちばん復旧を遅らせます</strong>。次の行動は、原因を見えなくし、状態をさらに悪化させやすいので避けてください。
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "焦って商品名を頻繁に変える（何が効いたか分からなくなり、検索での見え方も安定しない）",
                "複数の施策を一度にまとめて変える（効いた要因も悪かった要因も特定できなくなる）",
                "原因を確かめずに値下げに走る（採算を崩すだけで、根本原因が転換率やレビューなら戻らない）",
                "一日だけのぶれで大きく動く（一時変動を下落と誤認し、不要な改変を加えてしまう）",
                "根拠の不確かな「裏ワザ」に頼る（仕様は変わるため、確実でない手法はリスクが大きい）",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✕</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-700 leading-relaxed">
              共通する考え方は<strong className="text-navy-900">「変えるなら一度に一つ、変えたら記録して結果を見る」</strong>です。順位の復旧は、派手な一手ではなく、原因の切り分けと地道な検証の積み重ねで進みます。
            </p>
          </section>

          {/* Section 6 */}
          <section id="checklist" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. 今日できるチェックリスト
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、まずは<strong className="text-navy-900">下のチェックリストを上から確認する</strong>ところから始めてください。特別なツールは要りません。RMSの管理画面と、自分の変更履歴・在庫・レビューを見れば、今日のうちに原因の当たりが付きます。
            </p>

            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <ul className="space-y-3 text-sm text-gray-700">
                {[
                  "対象キーワードと並び順を固定し、複数日で本当に下がっているか確認した",
                  "下落の前後で、商品名・ページ・価格・送料・設定を変えていないか振り返った",
                  "主力商品が在庫切れ・売り切れになっていないか確認した",
                  "アクセスは保てているのに転換率だけ落ちていないか見た",
                  "直近で目立つ低評価が付いていないか確認した",
                  "同キーワードの上位に、伸びてきた競合がいないか見た",
                  "同ジャンルの多くの店舗で同時に順位が動いていないか確認した",
                  "変える施策を一つに絞り、変更日と内容を記録する準備をした",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-accent font-bold shrink-0">☐</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-gray-700 leading-relaxed">
              このチェックを習慣にすると、順位が動いたときに慌てず、原因の切り分けから入れるようになります。記録の置き場所を一箇所に固定しておくと、後から「いつ何を変えて、順位がどう動いたか」を照合しやすくなります。記録や定型の確認を仕組みに寄せる考え方は、当社の<Link href="/blog/rakuten-ai-insourcing" className="text-accent font-medium underline">楽天運営のAI内製化</Link>もあわせてご覧ください。
            </p>
          </section>

          {/* Section 7 / Original */}
          <section id="know-how" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. 当社が現場で見ている順位下落の勘所
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここからは一般論ではなく、当社が支援現場で実際に意識している、<strong className="text-navy-900">順位下落を見るときの「勘所」（定性的な見方）</strong>です。同じ下落でも、どこに目を留めるかで、復旧までの道のりが変わります。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">当社が大切にしている下落の見方</h3>
            {[
              {
                num: "1",
                title: "「自分のせいか・外のせいか」を先に分ける",
                body: "私たちはまず、下落が自店舗の変更によるものか、競合や仕様などの外部要因かを切り分けます。自分側の原因なら取り消して検証でき、外部要因なら慌てて自店舗をいじらない、と対応がまるで変わるからです。",
              },
              {
                num: "2",
                title: "順位だけでなく、転換率とセットで読む",
                body: "順位の数字だけを追うと判断を誤ります。私たちは「アクセスと転換率がどう動いたか」を必ずセットで見ます。順位の下落が、買われにくさ（転換率の低下）から来ているのか、流入そのものの問題なのかで、打ち手が分かれるためです。",
              },
              {
                num: "3",
                title: "焦って戻そうとしない（一度に一つ）",
                body: "下がると一気に色々変えたくなりますが、私たちはあえて一度に一つしか変えません。複数を同時に動かすと、効いた要因が分からず、次に再現できないからです。地味でも、変えて・記録して・見る、を崩しません。",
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
              この「内か外かを分け、転換率とセットで読み、一度に一つだけ変える」という見方は、知っていても、いざ順位が下がると守るのが難しいものです。だからこそ当社では、確認と記録は仕組みに寄せ、<strong className="text-navy-900">人は「どこに原因がありそうか」の判断に集中する</strong>体制を大切にしています。
            </p>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※ここで紹介しているのは当社の「考え方・見方」であり、楽天検索の具体的な仕様や、個別店舗の固有情報は含みません。実際の原因特定は店舗ごとの数字と状況を見て行います。順位下落の切り分けから復旧までご一緒した事例は、<Link href="/cases" className="text-accent font-medium underline">導入事例</Link>をご覧ください。
              </p>
            </div>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg my-8">
              <p className="font-bold text-navy-900 mb-2">支援実績から（実際の現場より）</p>
              <p className="text-gray-700 leading-relaxed mb-3">
                カラーごとにページが分かれていた釣具店で、検索実績がページごとに分散して順位が伸び悩んでいたことがあります。同じ商品のページを1つに統合して検索実績を集約し、商品説明文にも検索される語を入れ込んだところ、指名検索で1位を獲得し、同シリーズで検索上位を占有できるまで戻りました。順位が下がる・伸びない背景を「ページが分かれて評価が薄まっていないか」という構造から見直したことが効いた現場でした。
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
                  q: "楽天で検索順位が下がったら、まず何を確認すればいいですか？",
                  a: "まずは「本当に順位が下がったのか」を、対象キーワードと検索条件をそろえて確認することをおすすめします。同じキーワード・同じ並び順（楽天標準のおすすめ順など）・同じ日時帯で、複数日にわたって見て、実際に下がっているかを確かめます。次に、在庫が切れていないか、商品名や商品ページを直近で変更していないか、転換率やアクセスが落ちていないかを順に確認します。一時的な変動と本当の下落を切り分けるのが、最初の一歩です。",
                },
                {
                  q: "在庫切れや売り切れでも検索順位は下がりますか？",
                  a: "在庫の状態が検索での見え方に影響する可能性は一般に指摘されますが、楽天検索の正確な仕様は公開範囲が限られ、変わることもあります。確実な仕様はRMSの管理画面や楽天公式の案内でご確認ください。実務上は、売り切れや在庫切れが続くと購入につながらず、結果として転換率やアクセスの低下を招きやすいため、順位の観点でも在庫を切らさない運用は重要だと考えています。まずは在庫状況を確認し、欠品があれば早めに解消することをおすすめします。",
                },
                {
                  q: "順位が下がったとき、商品名を変えれば戻りますか？",
                  a: "焦って商品名を頻繁に変えることは、おすすめしません。商品名は検索での見え方に関わる要素のひとつとされますが、短期間に何度も変えると、何が効いて何が悪かったのかが分からなくなり、かえって復旧を遅らせやすくなります。まずは原因を切り分け、商品名以外（在庫・転換率・レビュー・競合・仕様変更）の可能性をつぶしたうえで、変える場合も一度に大きく変えず、影響を見ながら少しずつ調整することをおすすめします。",
                },
                {
                  q: "自分のミスではなく、楽天側の仕様変更で下がることはありますか？",
                  a: "可能性はあります。検索の並び順に関わる仕様は変わることがあり、その場合は自店舗だけでなく同じジャンルの多くの店舗で同時に順位が動くことがあります。ただし楽天検索の仕様は公開範囲が限られるため、断定はできません。見分け方としては、競合も含めて広く順位が動いているか、特定の時期から一斉に変わっていないかを確認します。最新の仕様や変更の有無は、RMSの管理画面や楽天公式の案内で確認することをおすすめします。",
                },
                {
                  q: "順位が下がってから、どれくらいで復旧しますか？",
                  a: "復旧までの期間は原因によって大きく異なり、一律にはお答えできません。在庫切れの解消のように比較的早く影響が出る場合もあれば、転換率やレビューの改善のように積み上げに時間がかかる場合もあります。大切なのは、原因を一つに絞って打ち手を打ち、変えたら結果を見て次を判断する、という地道な繰り返しです。早く戻したいからと複数を同時に変えると、何が効いたか分からなくなるため、原因を切り分けて順に対処することをおすすめします。",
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
              楽天で検索順位が下がったときの鉄則は<strong className="text-navy-900">「焦って動かず、原因を切り分けてから一つずつ手を打つ」</strong>ことです。まず条件をそろえて本当に下がったのかを確認し、「自分が変えたこと → 商品の状態 → 外部要因」の順に潰していきます。原因は、転換率の低下・在庫切れ・レビューの悪化・競合の台頭・楽天仕様の変動・商品名のいじりすぎに分けて疑います。打ち手は一度に一つ、変えたら記録して結果を見る。これを守るだけで、復旧のスピードと再現性が大きく変わります。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "まず確認",
                    value: "条件をそろえ、本当に下がったかを複数日で見る",
                  },
                  {
                    label: "切り分けの順番",
                    value: "自分の変更→商品の状態→外部要因",
                  },
                  {
                    label: "主な原因",
                    value: "転換率・在庫・レビュー・競合・仕様・商品名",
                  },
                  {
                    label: "復旧の基本",
                    value: "原因を一つに絞り、結果を見て次を判断する",
                  },
                  {
                    label: "やってはいけない",
                    value: "焦って商品名を頻繁に変える・同時に複数変える",
                  },
                  {
                    label: "仕様は確認",
                    value: "楽天検索の仕様はRMS・楽天公式で確認する",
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

          {/* Inline CTA #2 */}
          <section className="mb-16">
            <div className="bg-navy-900 text-white rounded-xl p-8">
              <p className="text-lg font-bold mb-3">順位が下がった原因が分からず、手が止まっていませんか？</p>
              <p className="text-sm text-gray-300 leading-relaxed mb-6">
                どこに原因があるのかを店舗の数字から切り分け、復旧の打ち手と、その後の運用づくりまで伴走します。まずはお気軽にご相談ください。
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
                  slug: "rakuten-seo-guide",
                  title: "楽天SEOの上げ方｜検索で上位に表示されない店舗のための実践手順",
                },
                {
                  slug: "rakuten-sales-drop-causes",
                  title: "楽天で売上が急に下がった原因の特定手順｜まず見る順番と切り分けチェックフロー",
                },
                {
                  slug: "rakuten-rms-kpi-guide",
                  title: "楽天RMSで見るべきKPIと数字の見方｜日次・週次・月次の最小セットと判断軸",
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
