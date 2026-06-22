import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "楽天で売上が上がらない原因とは｜伸び悩みを集客・転換・リピートに分けて構造で見つける",
  description:
    "楽天市場で売上が上がらない・伸び悩む構造的な原因を解説。売上をアクセス×転換率×客単価×リピートに分解し、集客が足りない・転換しない・リピートが無いのどこが詰まっているかを切り分けます。ボトルネックの見つけ方、自己診断の手順と限界まで実務目線でまとめます。",
  keywords: [
    "楽天 売上 上がらない 原因",
    "楽天 売上 伸び悩み",
    "楽天 売上 上がらない",
    "楽天 アクセス 増えない",
    "楽天 転換率 上がらない",
    "楽天 リピート 増えない",
  ],
  openGraph: {
    title: "楽天で売上が上がらない原因とは｜伸び悩みを集客・転換・リピートに分けて構造で見つける",
    description:
      "楽天市場で売上が上がらない・伸び悩む構造的な原因を解説。アクセス×転換率×客単価×リピートに分解し、集客・転換・リピートのどこが詰まっているかを切り分け、ボトルネックの見つけ方と自己診断の限界までまとめます。",
    type: "article",
    publishedTime: "2026-04-18",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "楽天で売上が上がらない原因とは｜伸び悩みを集客・転換・リピートに分けて構造で見つける",
  datePublished: "2026-04-18",
  dateModified: "2026-04-18",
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
    "楽天市場で売上が上がらない・伸び悩む構造的な原因を解説。売上をアクセス×転換率×客単価×リピートに分解し、集客が足りない・転換しない・リピートが無いのどこが詰まっているかを切り分けます。ボトルネックの見つけ方、自己診断の手順と限界まで実務目線でまとめます。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/rakuten-sales-not-growing-causes",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "楽天で売上が上がらないとき、まず何から見ればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "施策を増やす前に、売上を「アクセス×転換率×客単価×リピート」に分解し、どの数字が弱いか（詰まっているか）を一つに絞ってください。伸び悩みは、たいていこの4つのどこかが他より極端に低い状態です。一番弱い変数（ボトルネック）から手をつけるのが、最も効率の良い順番です。",
      },
    },
    {
      "@type": "Question",
      name: "アクセスはあるのに売上が伸びません。原因は何ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "アクセスがあるのに伸びない場合は、転換率（CVR）の弱さが疑われます。商品ページの情報不足、写真や説明（いわゆる「ささげ」）の弱さ、価格やレビューの不利、買う理由が伝わっていないことが代表的な原因です。集客を増やす前に、まずページ・価格・レビュー側を見直すのが先決です。",
      },
    },
    {
      "@type": "Question",
      name: "アクセス自体が増えません。集客のどこが弱いのですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "アクセスが増えない場合、楽天内検索からの流入、広告経由の流入、店舗内の回遊（関連商品・特集への移動）のどれかが弱いことが多いです。検索で表示される主要キーワードを取れているか、広告が機能しているか、1商品で入ってきた人が他商品も見ているかを切り分けて確認します。",
      },
    },
    {
      "@type": "Question",
      name: "新規は取れているのに売上が頭打ちです。なぜですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "新規が取れているのに頭打ちになる場合、リピートが無く新規依存になっている可能性が高いです。買ってくれた人が二度目を買わない状態だと、新規を取り続けても売上は積み上がりません。フォローやCRM（再購入を促す仕組み）の有無を確認してください。",
      },
    },
    {
      "@type": "Question",
      name: "どこが弱いのか自分では判断できません。どうすればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "伸び悩みは複数の変数が同時に弱いことが多く、一番のボトルネックを自己診断で見極めるのは難しい場合があります。手を打っても伸びない、どこから着手すべきか決められない状態が続くなら、現状の数字をもとにプロと一緒にボトルネックを切り分けるのが近道です。当社の無料相談では、伸び悩みの構造的な切り分けからお手伝いします。",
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
            <time dateTime="2026-04-18" className="text-gray-400">
              2026.04.18
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            楽天で売上が「上がらない」構造的な原因とは｜
            <br className="hidden md:inline" />
            伸び悩みを集客・転換・リピートに分けて見つける
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            楽天市場で売上が上がらない・伸び悩むとき、原因は「努力が足りない」ことではなく、たいてい<strong className="text-navy-900">どこか一カ所が詰まっていて、他をいくら頑張っても抜けない</strong>という構造の問題です。売上は「アクセス×転換率×客単価×リピート」に分解でき、伸び悩みはこのどれかがボトルネックになっている状態です。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            一番弱い場所を放置したまま広告を増やしたりページを直したりしても、効果は限定的です。本記事では、伸び悩みを<strong className="text-navy-900">集客が足りない・転換しない・リピートが無いの3つに切り分け、どこから手をつけるか（ボトルネックの見つけ方）まで</strong>を、楽天運営支援の現場目線で整理します。なお「ある日を境に急に下がった」ケースは原因の探し方が異なるため、<Link href="/blog/rakuten-sales-drop-causes" className="text-accent font-medium underline">売上が急に下がった原因の特定手順</Link>を参照してください。本記事は「構造的に上がらない・伸び悩む」状態に絞ります。
          </p>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#decompose" className="hover:text-accent transition-colors">1. 売上は「アクセス×転換率×客単価×リピート」に分解できる</a></li>
              <li><a href="#cause-traffic" className="hover:text-accent transition-colors">2. 原因①集客が足りない（流入・回遊の弱さ）</a></li>
              <li><a href="#cause-cvr" className="hover:text-accent transition-colors">3. 原因②転換しない（ページ・価格・レビュー・ささげ）</a></li>
              <li><a href="#cause-repeat" className="hover:text-accent transition-colors">4. 原因③リピートが無く新規依存（CRM・LTVの不在）</a></li>
              <li><a href="#bottleneck" className="hover:text-accent transition-colors">5. どこから手をつけるか（ボトルネックの見つけ方）</a></li>
              <li><a href="#patterns" className="hover:text-accent transition-colors">6. 伸び悩みの典型パターン（当社の現場知見）</a></li>
              <li><a href="#limit" className="hover:text-accent transition-colors">7. 自己診断の限界 ── 複合要因は見落としやすい</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">8. よくある質問（FAQ）</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">9. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="decompose" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. 売上は「アクセス×転換率×客単価×リピート」に分解できる
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論から言うと、売上が上がらない状態は「アクセス×転換率×客単価×リピート」のどれかが<strong className="text-navy-900">他より極端に弱く、そこが全体の伸びを止めている</strong>状態です。まずこの4つに分解することが、伸び悩み脱出の出発点になります。
            </p>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">売上 ＝ アクセス数（流入）× 転換率（CVR）× 客単価 × リピート（再購入）</strong>
              </p>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              この式は掛け算です。だから、どれか一つが極端に低いと、他をいくら強化しても全体は伸びません。たとえばアクセスは十分でも転換率が低ければ、せっかく集めた人がほとんど買わずに帰っていきます。逆に転換率が高くても、アクセスが少なければ母数が増えません。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              「急に下がった」のではなく「ずっと上がらない」伸び悩みは、たいてい<strong className="text-navy-900">最初から弱い変数（ボトルネック）が一つあり、そこが天井になっている</strong>パターンです。第一原理に立ち返ると、店舗が本当に解きたいのは「売上を伸ばす」ことであり、そのためには増やす施策を足すより先に、<strong className="text-navy-900">どこが詰まっているか</strong>を一つに絞るのが近道です。
            </p>
            <p className="text-gray-700 leading-relaxed">
              以降では、伸び悩みを「①集客が足りない」「②転換しない」「③リピートが無い」の3つの詰まりに分けて、それぞれの見分け方を整理します。
            </p>
          </section>

          {/* Section 2 */}
          <section id="cause-traffic" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. 原因①集客が足りない（流入・回遊の弱さ）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、そもそもアクセス（流入）が少ないなら、いくらページを磨いても売上の母数は増えません。集客の弱さは大きく<strong className="text-navy-900">「検索流入」「広告」「店舗内の回遊」</strong>の3つに分けて見ます。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">集客の入口</th>
                    <th className="px-4 py-3 text-left font-medium">弱いとどうなるか</th>
                    <th className="px-4 py-3 text-left font-medium">主な確認ポイント</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["楽天内検索からの流入", "主要キーワードで見つけてもらえない", "狙うキーワードで自店が表示・上位に入っているか"],
                    ["広告経由の流入", "新規との接点が増えない", "RPP等の広告が機能しているか、母数を増やせているか"],
                    ["店舗内の回遊", "1商品で来た人が他を見ずに帰る", "関連商品・特集・カテゴリへの導線があるか"],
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

            <h3 className="text-lg font-bold text-navy-900 mb-4">検索流入の弱さ</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              楽天の流入の多くは楽天内検索からと言われています。狙いたいキーワードで自店の商品が見つけてもらえていなければ、そもそも候補に入れません。主要キーワードでの自店の見え方を、まず確認します。検索での見え方は楽天側の仕様にも左右されるため、ルールの詳細は楽天公式の最新情報で裏を取ることをおすすめします。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">広告の弱さ</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              検索だけで新規が頭打ちなら、広告で接点を増やす設計が必要になることがあります。ただし広告は「とりあえず出す」と採算を削るだけになりやすいため、KPIを決めて回すことが前提です。広告運用の型は<Link href="/blog/ec-ad-operations-guide" className="text-accent font-medium underline">EC広告運用のKPI設計と週次改善</Link>で詳しく整理しています。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">回遊の弱さ</h3>
            <p className="text-gray-700 leading-relaxed">
              1商品で入ってきたお客様が、他の商品を見ずに帰っていないかも見落としがちなポイントです。関連商品や特集への導線が弱いと、せっかく集めた流入を1商品で使い切ってしまいます。回遊は「集めた流入を最大限活かす」という意味で、新規集客と同じくらい効きます。
            </p>
          </section>

          {/* Section 3 */}
          <section id="cause-cvr" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. 原因②転換しない（ページ・価格・レビュー・ささげ）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、アクセスはあるのに売上が伸びないなら、転換率（CVR）が弱い、つまり<strong className="text-navy-900">来てくれた人が買わずに帰っている</strong>状態です。転換が弱くなる原因は、主に商品ページ・価格・レビュー・「ささげ」（撮影・採寸・原稿の作り込み）に分けられます。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">転換が弱る要因</th>
                    <th className="px-4 py-3 text-left font-medium">お客様側で起きること</th>
                    <th className="px-4 py-3 text-left font-medium">主な確認ポイント</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["商品ページの情報不足", "不安が解消されず買えない", "サイズ・素材・使い方・送料が一目で分かるか"],
                    ["ささげ（写真・説明）の弱さ", "魅力が伝わらず選ばれない", "写真の点数・質、訴求文が買う理由を語れているか"],
                    ["価格の不利", "他店と比べて割高に見える", "送料込み・クーポン込みの実質価格で比較されているか"],
                    ["レビューの不足・不利", "判断材料がなく不安が残る", "レビュー数・評価が競合に対して見劣りしていないか"],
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

            <h3 className="text-lg font-bold text-navy-900 mb-4">商品ページとささげ</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              お客様は実物を触れません。だから、写真・採寸・説明文（いわゆる「ささげ」）が弱いと、不安が残り買えません。サイズ感・素材・使い方・届くまでのイメージが、ページ上で一通り解消できるかを確認します。「自分が初めてこのページを見たら買えるか」を素直に問い直すと、足りない情報が見えてきます。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">価格とレビュー</h3>
            <p className="text-gray-700 leading-relaxed">
              お客様は同カテゴリの他店と並べて比較します。送料やクーポンを含めた「実質いくらか」で割高に見えていないか、判断材料となるレビューが競合に対して見劣りしていないかが、転換に効きます。商品力そのものが弱いのか、伝え方・見せ方で損をしているのかを切り分けるのが、ここでの肝です。
            </p>
          </section>

          {/* Section 4 */}
          <section id="cause-repeat" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. 原因③リピートが無く新規依存（CRM・LTVの不在）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、新規は取れているのに売上が頭打ちなら、<strong className="text-navy-900">リピートが無く、新規依存になっている</strong>可能性が高いです。買ってくれた人が二度目を買わない状態では、新規を取り続けても売上は穴の空いたバケツのように積み上がりません。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              リピートが弱い店舗には、共通して「<strong className="text-navy-900">買ってくれた後に何もしていない</strong>」傾向があります。サンクスメールやフォロー、再購入のきっかけづくり（CRM）が無いと、お客様は次に思い出してもらえません。一度の購入で関係が終わってしまうと、一人あたりの生涯価値（LTV）が低いまま伸びません。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              新規獲得は広告費もかかり、競争も激しい領域です。一方リピートは、すでに買ってくれた人との関係なので、相対的に低いコストで売上を積みやすい層です。<strong className="text-navy-900">新規ばかりに目が向き、既存客の取りこぼしに気づいていない</strong>のが、伸び悩み店舗の典型です。
            </p>
            <p className="text-gray-700 leading-relaxed">
              ただし、リピート設計は配信のルールや運用負荷が絡むため、属人的な手作業のままだと続きません。仕組みとして回すには、業務の整理が前提になります。何をどう仕組み化するかは<Link href="/blog/ec-workflow-mapping" className="text-accent font-medium underline">EC業務整理・見える化のやり方</Link>もあわせてご覧ください。
            </p>
          </section>

          {/* Section 5 */}
          <section id="bottleneck" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. どこから手をつけるか（ボトルネックの見つけ方）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、伸び悩みの打ち手は<strong className="text-navy-900">「一番弱い変数（ボトルネック）から直す」</strong>のが鉄則です。掛け算なので、一番低いところを引き上げるのが、全体への効果が最も大きいからです。次の3ステップで自己診断できます。
            </p>

            {[
              {
                num: "1",
                title: "4変数を並べて、明らかに弱い場所を探す",
                body: "RMSで「アクセス・転換率・客単価・リピート（再購入の有無）」を並べ、他より極端に弱い変数が無いかを見ます。「アクセスはあるのにCVRが低い」のように、突出して弱い場所がボトルネックの候補です。",
              },
              {
                num: "2",
                title: "弱い変数を、その下位要素まで掘る",
                body: "たとえばCVRが弱いなら、ページ・価格・レビュー・ささげのどれが効いているかまで掘ります。集客が弱いなら、検索・広告・回遊のどれかまで。原因を一段深く特定すると、打ち手が具体的になります。",
              },
              {
                num: "3",
                title: "一番弱い一カ所に絞って手を打つ",
                body: "あれもこれも同時にやると、何が効いたか分からなくなります。まず一番弱い場所だけを引き上げ、変化を見る。これが、限られたリソースで伸びを取り戻す最短ルートです。",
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
                <strong className="text-navy-900">「足りないものを増やす」前に、「詰まっている場所を一つに絞る」</strong>。この順番を守るだけで、伸び悩みの打ち手は驚くほどシンプルになります。施策の数ではなく、効く一点に集中することが効率を生みます。
              </p>
            </div>
          </section>

          {/* Section 6 */}
          <section id="patterns" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. 伸び悩みの典型パターン（当社の現場知見）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここからは一般論ではなく、当社が支援現場で実際に出会う、楽天店舗の<strong className="text-navy-900">「伸び悩みの典型パターン」</strong>を定性的に共有します（特定の店舗の固有情報や数値は含みません）。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">よく見る3つのパターン</h3>
            {[
              {
                num: "1",
                title: "集客は頑張っているのに転換が弱い「ザル型」",
                body: "広告や検索対策で人は集めているのに、ページや価格・レビューが弱く、来た人がほとんど買わずに帰る状態。集めるほど広告費だけがかさみ、採算が悪化していきます。本来は転換を直すのが先です。",
              },
              {
                num: "2",
                title: "転換は悪くないのに母数が小さい「井戸型」",
                body: "買ってくれる人の割合は悪くないのに、そもそも見に来る人が少なく、売上の天井が低い状態。商品力はあるのに知られていないケースで、集客の入口を広げる余地が残っています。",
              },
              {
                num: "3",
                title: "新規は取れるのに積み上がらない「バケツ型」",
                body: "新規獲得は回っているのにリピートが無く、毎月ゼロから積み直しになる状態。新規の数字だけ見ていると好調に見えますが、既存客の取りこぼしで成長が頭打ちになっています。",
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
              現場で感じるのは、<strong className="text-navy-900">伸び悩んでいる店舗ほど「足りないものを足す」発想になりがち</strong>だということです。集客が弱いと感じれば広告を足し、転換が弱いと感じればページを増やす。けれど本当のボトルネックがリピートにあれば、どちらも効きません。「どのパターンか」を先に見極めることが、遠回りを避ける鍵になります。
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              この見極めを毎回ゼロから手作業でやるのは大変です。だからこそ私たちは、伸び悩みの切り分け手順そのものを型として持ち、<Link href="/blog/rakuten-ai-insourcing" className="text-accent font-medium underline">AIに下書きや整理をさせ、人が最終判断を握るハイブリッド</Link>で回しています。どこが詰まっているかの読み違いは打ち手をまるごと誤らせるため、最終判断は必ず人が握る、と決めています。
            </p>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※ここで紹介しているのは私たちが現場で見る「傾向・考え方」であり、特定店舗の固有情報や数値は含みません。実際の診断は店舗ごとの数字を見て行います。複数の支援先で、ボトルネックを一点に絞ったことで打ち手が定まり、伸び悩みから抜け出した例もあります。具体的な事例は<Link href="/cases" className="text-accent font-medium underline">導入事例</Link>をご覧ください。
              </p>
            </div>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg my-8">
              <p className="font-bold text-navy-900 mb-2">支援実績から（実際の現場より）</p>
              <p className="text-gray-700 leading-relaxed mb-3">
                「新規は獲れるのにリピートに繋がらない（蛇口は開くが受け皿がない）」状態の日本茶の店舗を支援した際は、急須など器具の購入者を茶葉の2回目購入へ繋ぐ設計に変えたところ、広告依存度を下げながら売上を前年比プラスに伸ばすことができました。また、カラーごとに分かれていた商品ページを1つに統合してSEO実績を集約した釣具の店舗では、指名検索で上位を取り、イベント頼みだった売上が積み上げ型に変わりました。いずれも「足りないものを足す」のではなく、詰まっている一点を直したことが転機でした。
              </p>
              <Link href="/cases" className="text-accent font-medium underline">公開している事例はこちら</Link>
            </div>
          </section>

          {/* Section 7 */}
          <section id="limit" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. 自己診断の限界 ── 複合要因は見落としやすい
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、自己診断は「ボトルネックが一カ所に明確にある」場合には強い一方、<strong className="text-navy-900">複数の変数が同時に弱い伸び悩み</strong>は構造的に見落としやすい、という限界があります。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              たとえば「集客が弱い」と思って広告を増やしたものの、実は転換とリピートも同時に弱かった場合、流入だけ増やしても買われず・続かず、広告費だけが膨らみます。一つの弱点に納得して手を打った結果、本当のボトルネックを見逃す、というのはよくある落とし穴です。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              人が手で見る診断は、最初に見つけた弱点で納得して止まりやすいという弱点を持ちます。伸び悩みが長引いているときほど、<strong className="text-navy-900">「本当に一番弱いのはそこか」「裏にもう一つ詰まりが無いか」を疑う視点</strong>が必要です。ここが、自己診断とプロの構造的な切り分けの分かれ目になります。
            </p>
            <p className="text-gray-700 leading-relaxed">
              手を打っても伸びない、どこから着手すべきか決められない状態が続くなら、それは「自分の手を離れた」サインかもしれません。原因の切り分けからご一緒できますので、お気軽に<Link href="/contact" className="text-accent font-medium underline">ご相談</Link>ください。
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
                  q: "楽天で売上が上がらないとき、まず何から見ればいいですか？",
                  a: "施策を増やす前に、売上を「アクセス×転換率×客単価×リピート」に分解し、どの数字が弱いか（詰まっているか）を一つに絞ってください。伸び悩みは、たいていこの4つのどこかが他より極端に低い状態です。一番弱い変数（ボトルネック）から手をつけるのが、最も効率の良い順番です。",
                },
                {
                  q: "アクセスはあるのに売上が伸びません。原因は何ですか？",
                  a: "アクセスがあるのに伸びない場合は、転換率（CVR）の弱さが疑われます。商品ページの情報不足、写真や説明（いわゆる「ささげ」）の弱さ、価格やレビューの不利、買う理由が伝わっていないことが代表的な原因です。集客を増やす前に、まずページ・価格・レビュー側を見直すのが先決です。",
                },
                {
                  q: "アクセス自体が増えません。集客のどこが弱いのですか？",
                  a: "アクセスが増えない場合、楽天内検索からの流入、広告経由の流入、店舗内の回遊（関連商品・特集への移動）のどれかが弱いことが多いです。検索で表示される主要キーワードを取れているか、広告が機能しているか、1商品で入ってきた人が他商品も見ているかを切り分けて確認します。",
                },
                {
                  q: "新規は取れているのに売上が頭打ちです。なぜですか？",
                  a: "新規が取れているのに頭打ちになる場合、リピートが無く新規依存になっている可能性が高いです。買ってくれた人が二度目を買わない状態だと、新規を取り続けても売上は積み上がりません。フォローやCRM（再購入を促す仕組み）の有無を確認してください。",
                },
                {
                  q: "どこが弱いのか自分では判断できません。どうすればいいですか？",
                  a: "伸び悩みは複数の変数が同時に弱いことが多く、一番のボトルネックを自己診断で見極めるのは難しい場合があります。手を打っても伸びない、どこから着手すべきか決められない状態が続くなら、現状の数字をもとにプロと一緒にボトルネックを切り分けるのが近道です。当社の無料相談では、伸び悩みの構造的な切り分けからお手伝いします。",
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
              楽天で売上が上がらない・伸び悩むときの鉄則は、<strong className="text-navy-900">「足すより先に、詰まっている一点を見つける」</strong>ことです。売上を「アクセス×転換率×客単価×リピート」に分解し、集客・転換・リピートのどこが弱いかを切り分ければ、効く打ち手は一つに絞れます。掛け算なので、一番弱い場所を引き上げるのが、全体への効果が最も大きいからです。一方で、複数の変数が同時に弱い伸び悩みは、手で見ると一つの弱点で納得して止まりがちです。手を打っても伸びないときは、裏にもう一つ詰まりが隠れているサインかもしれません。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "出発点",
                    value: "売上をアクセス×転換率×客単価×リピートに分解する",
                  },
                  {
                    label: "原因①集客",
                    value: "検索流入・広告・店舗内回遊のどこが弱いか",
                  },
                  {
                    label: "原因②転換",
                    value: "ページ・ささげ・価格・レビューで買う理由が伝わっているか",
                  },
                  {
                    label: "原因③リピート",
                    value: "CRM・フォローが無く新規依存になっていないか",
                  },
                  {
                    label: "打ち手の順番",
                    value: "一番弱いボトルネックを一点に絞って手を打つ",
                  },
                  {
                    label: "自己診断の限界",
                    value: "複数の変数が同時に弱いと一点で納得して見落としやすい",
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
                  slug: "rakuten-sales-drop-causes",
                  title: "楽天で売上が急に下がった原因の特定手順｜まず見る順番と切り分けチェックフロー",
                },
                {
                  slug: "ec-ad-operations-guide",
                  title: "EC広告運用の型を作る｜RPP・TDA・スポンサー広告で成果を出すKPI設計と週次改善",
                },
                {
                  slug: "rakuten-ai-insourcing",
                  title: "楽天運営のAI内製化とは｜商品ページ・RPP広告・月次レポートを人とAIのハイブリッドで型にする方法",
                },
                {
                  slug: "ec-workflow-mapping",
                  title: "EC業務整理のやり方｜忙しいのに改善できない状態を見える化する方法",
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
