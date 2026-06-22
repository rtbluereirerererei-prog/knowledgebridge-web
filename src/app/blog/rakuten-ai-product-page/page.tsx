import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "楽天の商品ページ・説明文をAIで作る手順｜量産しても平凡にならない型と事実確認の進め方",
  description:
    "楽天の商品ページや商品説明をAIで作る・量産する具体手順を解説。AIで作れる範囲（説明文・特徴・FAQ・キャッチ）、丸投げが平凡になる理由、前提情報の渡し方→ドラフト生成→人の事実確認という手順、誇大・誤情報・数値の創作を防ぐチェックリスト、ブランドトーンを統一した量産の型まで、楽天運営支援の現場目線で整理します。",
  keywords: [
    "楽天 商品ページ AI",
    "商品説明 AI 作成",
    "楽天 商品説明文 AI",
    "AI 商品ページ 量産",
    "楽天 商品ページ 作り方 AI",
    "商品説明 自動生成",
  ],
  openGraph: {
    title: "楽天の商品ページ・説明文をAIで作る手順｜量産しても平凡にならない型と事実確認の進め方",
    description:
      "楽天の商品ページや商品説明をAIで作る・量産する具体手順を解説。前提情報の渡し方→ドラフト生成→人の事実確認という手順、誇大・誤情報・数値の創作を防ぐチェックリスト、量産の型まで現場目線で整理します。",
    type: "article",
    publishedTime: "2026-05-07",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://knowledge-bridge.co.jp/blog/rakuten-ai-product-page",
  headline:
    "楽天の商品ページ・説明文をAIで作る手順｜量産しても平凡にならない型と事実確認の進め方",
  datePublished: "2026-05-07",
  dateModified: "2026-05-07",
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
    "楽天の商品ページや商品説明をAIで作る・量産する具体手順を解説。AIで作れる範囲、丸投げが平凡になる理由、前提情報の渡し方→ドラフト生成→人の事実確認という手順、誇大・誤情報・数値の創作を防ぐチェックリスト、ブランドトーンを統一した量産の型まで、楽天運営支援の現場目線で整理します。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/rakuten-ai-product-page",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "楽天の商品ページはAIに丸投げで作れますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "丸投げはおすすめしません。AIは前提情報をもとに整った文章を素早く作るのは得意ですが、商品名だけを渡して丸投げすると、どの商品にも当てはまる平凡で当たり障りのない説明になりがちです。AIにはドラフト作成を任せ、前提情報の用意と、事実確認・独自性の追加は人が担う、という役割分担で使うと質が安定します。本記事ではその具体的な手順をご紹介しています。",
      },
    },
    {
      "@type": "Question",
      name: "AIに商品説明を作らせると、嘘や誇大な表現が混ざりませんか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "前提情報の渡し方と事実確認を省くと、その危険があります。AIは与えられていない数値や成分、実績などを、もっともらしく補ってしまうことがあるためです。対策はシンプルで、成分・数値・実績などの事実は必ず人が用意した一次情報だけをAIに渡し、生成後は「事実確認チェックリスト」で一つずつ裏取りをします。AIが創作した値をそのまま使わないことが、最大の防止策です。",
      },
    },
    {
      "@type": "Question",
      name: "AIで作った商品ページは、ほかの店舗と似てしまいませんか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "前提情報が薄いと似やすくなります。一般的な情報だけでドラフトを作ると、どの店舗でも書ける内容になるためです。差をつけるには、AIには整理を任せつつ、自店ならではの強み（こだわり・使い方の提案・想定する利用シーンなど、事実に基づくもの）を人が前提情報として渡し、生成後にも独自の視点を加えます。AIは土台づくり、独自性は人が乗せる、という分担が有効です。",
      },
    },
    {
      "@type": "Question",
      name: "商品ページをAIで量産するとき、トーンがバラバラになりません？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ブランドトーンを先に決めて固定すれば防げます。具体的には、文体（ですます調など）・呼びかけ方・使ってよい言葉と避ける言葉・構成の順番を、共通のテンプレートと指示文にまとめておきます。商品ごとに変わるのは前提情報だけにして、トーンと構成は固定すると、量産しても統一感を保てます。本記事の「量産の型」の章で考え方を説明しています。",
      },
    },
    {
      "@type": "Question",
      name: "AIで作った商品説明は、そのまま公開してよいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "そのまま公開せず、必ず人の事実確認と独自性の追加を経てから公開することをおすすめします。AIのドラフトは出発点であり、完成品ではありません。成分・数値・実績などの事実が正しいか、誇大や成果の保証になっていないか、自店らしさが出ているかを人が確認してから公開します。なお、表現や表示のルールは変わることがあるため、最新の規約やガイドラインは必ずご自身で確認してください。",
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
              AI内製化・商品ページ
            </span>
            <time dateTime="2026-05-07" className="text-gray-400">
              2026.05.07
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            楽天の商品ページ・説明文をAIで作る手順｜
            <br className="hidden md:inline" />
            量産しても平凡にならない型と、事実確認の進め方
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            楽天の商品ページや説明文づくりは時間がかかり、商品数が増えるほど追いつかなくなります。結論として、AIは大きな助けになります。ただし<strong className="text-navy-900">丸投げではなく「前提情報は人が渡し、ドラフトはAI、事実確認と独自性は人」という役割分担</strong>で使うことが、量産しても平凡にならず、誤情報も出さないための鍵です。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            本記事では、<strong className="text-navy-900">AIで商品ページのどこを作れるか、AIへの前提情報の渡し方、番号付きの作成手順、事実確認のチェックリスト、そしてトーンを揃えた量産の型</strong>を、楽天運営支援の現場目線で具体的に整理します。なお、商品ページの作り方の基本そのものは本記事の範囲外で、該当記事へご案内します。
          </p>

          {/* What you'll learn box */}
          <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">この記事でわかること</p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>・AIで作れる範囲（説明文・特徴・FAQ・キャッチコピー）</li>
              <li>・AIに丸投げすると平凡になる理由と、その回避策</li>
              <li>・AIへの前提情報の渡し方の型と、番号付きの作成手順</li>
              <li>・誇大・誤情報・数値の創作を防ぐ事実確認チェックリスト</li>
              <li>・トーンを揃えて量産する型と、やってはいけないこと</li>
            </ul>
          </div>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#scope" className="hover:text-accent transition-colors">1. AIで商品ページのどこを作れるか</a></li>
              <li><a href="#why-plain" className="hover:text-accent transition-colors">2. AIに丸投げすると平凡になる理由</a></li>
              <li><a href="#steps" className="hover:text-accent transition-colors">3. AIで作る手順（前提情報→ドラフト→事実確認）</a></li>
              <li><a href="#check" className="hover:text-accent transition-colors">4. 品質と事実確認（誇大・誤情報・数値の創作を防ぐ）</a></li>
              <li><a href="#mass" className="hover:text-accent transition-colors">5. 量産の型（テンプレ化・ブランドトーン統一）</a></li>
              <li><a href="#ng" className="hover:text-accent transition-colors">6. やってはいけないこと</a></li>
              <li><a href="#first-step" className="hover:text-accent transition-colors">7. 今日できる第一歩</a></li>
              <li><a href="#know-how" className="hover:text-accent transition-colors">8. 当社が現場で重視するAI活用の勘所</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">9. よくある質問（FAQ）</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">10. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="scope" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. AIで商品ページのどこを作れるか
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、AIが得意なのは<strong className="text-navy-900">「与えられた事実を、読みやすい文章に整える」部分</strong>です。商品ページの構成要素のうち、文章として組み立てる箇所はAIでドラフトを作れます。一方で、事実そのものを生み出す部分はAIに任せてはいけません。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">作れる箇所</th>
                    <th className="px-4 py-3 text-left font-medium">AIに任せる役割</th>
                    <th className="px-4 py-3 text-left font-medium">人が担う役割</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["商品説明文", "前提情報を読みやすい文章に整える", "事実の用意と最終確認"],
                    ["特徴・メリットの箇条書き", "強みを分かりやすく言い換える", "強みが事実かの確認"],
                    ["商品ページ内のFAQ", "想定される疑問の文章化", "回答内容が正しいかの確認"],
                    ["キャッチコピー案", "切り口を複数パターン出す", "誇大でない案を選ぶ"],
                    ["利用シーンの提案", "使い方の言語化", "実態に合うかの確認"],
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
              ポイントは、<strong className="text-navy-900">AIは「文章化」を担い、「事実」は人が用意する</strong>という線引きです。成分・数値・実績・在庫・価格といった事実は、人が一次情報として渡すもので、AIに作らせるものではありません。この線引きを守ると、速さと正確さを両立できます。
            </p>
            <p className="text-gray-700 leading-relaxed">
              なお、商品ページの構成そのもの（見出しの順番や写真の役割など、作り方の基本）は本記事の範囲外です。基本の作り方は<Link href="/blog/rakuten-product-page-guide" className="text-accent font-medium underline">楽天の商品ページの作り方</Link>を、AI内製化の全体像は<Link href="/blog/rakuten-ai-insourcing" className="text-accent font-medium underline">楽天運営のAI内製化</Link>をご覧ください。本記事は「AIで説明文を作る・量産する具体手順」に絞ります。
            </p>
          </section>

          {/* Section 2 */}
          <section id="why-plain" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. AIに丸投げすると平凡になる理由
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、AIに丸投げすると平凡になるのは、<strong className="text-navy-900">AIが「与えられていない情報」を一般論で埋めてしまう</strong>からです。商品名だけを渡しても、AIはその商品の本当の強みを知りません。だからどの店舗でも書ける、当たり障りのない説明になります。
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              丸投げで起こりがちな問題は、次の3つです。
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "平凡化：前提情報がないため、どの商品にも当てはまる一般的な表現になる",
                "事実のずれ：知らない数値や成分を、もっともらしく創作してしまう",
                "似てしまう：一般的な情報だけで作ると、競合店舗の説明と内容が重なる",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-700 leading-relaxed">
              裏を返すと、<strong className="text-navy-900">前提情報を十分に渡せば、AIの出力は一気に具体的で自店らしくなる</strong>ということです。平凡さの原因はAIの能力ではなく、渡す情報の薄さにあります。次の章では、その前提情報をどう渡すかを具体的に説明します。
            </p>
          </section>

          {/* Section 3 */}
          <section id="steps" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. AIで作る手順（前提情報→ドラフト→事実確認）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、AIで商品説明を作る手順は<strong className="text-navy-900">「前提情報を渡す → ドラフトを生成する → 人が事実確認と独自性追加をする」の3段階</strong>です。順番が大切で、前提情報を整える前に生成しないことが、質を決めます。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">前提情報の渡し方の型</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              まず、AIに渡す前提情報を次の型でそろえます。ここが充実しているほど、出力は具体的になります。すべて<strong className="text-navy-900">人が用意した事実だけ</strong>を入れます。
            </p>
            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <ul className="space-y-2 text-sm text-gray-700">
                <li>・商品の基本情報（用途・特徴・サイズや内容量など、確定している事実）</li>
                <li>・自店ならではの強み（こだわり・選ばれる理由。事実に基づくもの）</li>
                <li>・想定する購入者と利用シーン（誰が・どんな場面で使うか）</li>
                <li>・トーンの指定（ですます調・呼びかけ方・避けたい言葉）</li>
                <li>・使ってよい言葉／使ってはいけない言葉（誇大表現や禁止語の指定）</li>
                <li>・出力の形式（説明文・特徴の箇条書き・FAQなど、欲しい構成）</li>
              </ul>
            </div>

            <h3 className="text-lg font-bold text-navy-900 mb-4">作成手順（番号で）</h3>
            {[
              {
                num: "1",
                title: "前提情報をそろえる",
                body: "上の型に沿って、確定している事実だけを箇条書きで用意します。ここで成分・数値・実績などの事実を人が確定させておくのが最重要です。曖昧な点は空欄にし、AIに埋めさせないようにします。",
              },
              {
                num: "2",
                title: "指示文（プロンプト）を組み立てる",
                body: "「あなたは楽天店舗の担当者です」といった役割、上の前提情報、出力形式、守るべきルール（与えた事実以外を書かない・誇大表現を使わない）をひとまとめにして渡します。プロンプトの考え方としては、AIに自由を与えすぎず、事実とトーンを縛るほど安定します。",
              },
              {
                num: "3",
                title: "ドラフトを複数パターン生成する",
                body: "1案だけでなく、切り口の違う案を数パターン出させます。キャッチコピーや書き出しは特に複数案が有効です。良い表現を人が選び、組み合わせる前提でドラフトを受け取ります。",
              },
              {
                num: "4",
                title: "人が事実確認をする",
                body: "次章のチェックリストで、成分・数値・実績などの事実が正しいか、与えていない情報をAIが補っていないかを一つずつ確認します。創作された値があれば、その箇所を削除または事実に置き換えます。",
              },
              {
                num: "5",
                title: "人が独自性を加える",
                body: "AIのドラフトに、自店ならではの視点（こだわりの背景、使い方の提案など、事実に基づくもの）を人が乗せます。ここで平凡さが消え、自店らしいページになります。AIは土台、独自性は人、という分担です。",
              },
              {
                num: "6",
                title: "トーンと表記を整えて確定する",
                body: "文体・表記ゆれ・禁止語の有無を最終確認し、公開用に整えます。問題がなければ公開へ進みます。なお表現や表示のルールは変わることがあるため、最新の規約は必ず確認します。",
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
                この手順の核心は<strong className="text-navy-900">「事実は人、文章化はAI、仕上げは人」</strong>という流れです。生成を急がず、前提情報の用意（手順1）に時間をかけるほど、後工程の手直しが減ります。
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section id="check" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. 品質と事実確認（誇大・誤情報・数値の創作を防ぐ）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、AIの出力は<strong className="text-navy-900">必ず人が事実確認をしてから公開する</strong>のが鉄則です。AIは与えられていない情報をもっともらしく補うことがあるため、確認を省くと、誤情報や誇大な表現がそのまま出てしまいます。次のチェックリストで一つずつ確認します。
            </p>

            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <p className="text-sm font-bold text-navy-900 mb-3">事実確認チェックリスト</p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>☐ 成分・素材・原材料は、与えた事実と一致しているか（創作がないか）</li>
                <li>☐ サイズ・内容量・数値は、人が用意した値と完全に一致しているか</li>
                <li>☐ 実績や受賞などを、AIが勝手に書いていないか</li>
                <li>☐ 効果・効能をうたう表現や、最上級・成果保証の言葉が紛れていないか</li>
                <li>☐ 「No.1」「最高」「必ず」など、裏付けのない断定がないか</li>
                <li>☐ 与えていない情報を、AIが推測で補っていないか</li>
                <li>☐ 価格・在庫・型番が、実際のデータと一致しているか</li>
                <li>☐ 最新の規約・ガイドラインに照らして、表現に問題がないか</li>
              </ul>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              特に注意したいのは、<strong className="text-navy-900">AIが数値や成分を「それらしく」作ってしまう</strong>ことです。本当に渡した値かどうかを一つずつ突き合わせ、少しでも不明な点はAIの出力を採用せず、人が確認した事実だけを残します。
            </p>
            <p className="text-gray-700 leading-relaxed">
              なお、表示や表現に関するルールは変わることがあります。最上級表現や効果効能の扱いなど、最新の規約・ガイドラインは必ずご自身で確認したうえで判断してください。本記事は一般的な進め方の整理であり、個別の表示判断を保証するものではありません。
            </p>
          </section>

          {/* Section 5 */}
          <section id="mass" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. 量産の型（テンプレ化・ブランドトーン統一）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、商品ページを量産するコツは<strong className="text-navy-900">「変わるもの（前提情報）と変えないもの（トーン・構成）を分ける」</strong>ことです。トーンと構成を共通テンプレートで固定し、商品ごとに前提情報だけを差し替えると、数を作っても統一感を保てます。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">固定する（テンプレ化）</th>
                    <th className="px-4 py-3 text-left font-medium">商品ごとに変える</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["文体・トーン（ですます調・呼びかけ方）", "商品の基本情報（用途・特徴・サイズなど）"],
                    ["見出しの構成と順番", "自店ならではの強み・こだわり"],
                    ["使ってよい／避ける言葉のルール", "想定する購入者と利用シーン"],
                    ["指示文（プロンプト）の骨組み", "事実として渡す数値・成分など"],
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
              量産の手順はシンプルです。<strong className="text-navy-900">①共通テンプレートと指示文の骨組みを一度だけ作り込む、②商品ごとに前提情報を差し替えてドラフトを生成する、③各ドラフトを事実確認チェックリストにかける</strong>。この流れにすると、1商品目で型を固め、2商品目以降は前提情報の差し替えと確認が中心になります。
            </p>
            <p className="text-gray-700 leading-relaxed">
              ブランドトーンを最初に文章で言語化しておくと、誰が・どのAIで作っても出力がぶれにくくなります。トーンは「テンプレートの一部」として扱うのがコツです。量産の体制づくりや人とAIの分担は、<Link href="/blog/rakuten-ai-insourcing" className="text-accent font-medium underline">楽天運営のAI内製化</Link>の考え方も参考になります。
            </p>
          </section>

          {/* Section 6 */}
          <section id="ng" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. やってはいけないこと
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、AI活用で絶対に避けたいのは<strong className="text-navy-900">「事実をAIに創作させること」</strong>です。文章の整え方はAIに任せてよいですが、事実は人が用意し、人が確認するという線を越えてはいけません。
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "成分・素材・原材料をAIに創作させる（必ず人が確定した事実だけを渡す）",
                "サイズ・内容量・数値をAIに推測で埋めさせる（不明な値は空欄のまま渡さない）",
                "実績・受賞・導入数などをAIに書かせる（裏付けのある事実のみ人が記載）",
                "効果効能・最上級・成果保証の表現をそのまま使う（規約に照らして人が判断）",
                "事実確認をせずにAIの出力をそのまま公開する（必ず人の確認を挟む）",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-700 leading-relaxed">
              判断基準はシンプルです。<strong className="text-navy-900">「これは事実か、それとも文章表現か」</strong>を分け、事実にあたるものはすべて人が用意・確認する。これを守れば、AIで速く作りながら、誤情報や誇大表現のリスクを抑えられます。
            </p>
          </section>

          {/* Section 7 */}
          <section id="first-step" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. 今日できる第一歩
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、最初の一歩は<strong className="text-navy-900">「1商品で、前提情報の型を1枚作る」</strong>ことです。いきなり全商品を量産しようとせず、まず1商品で手順を通し、自店の型を固めるのが近道です。
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "主力商品を1つ選び、第3章の型に沿って前提情報を箇条書きで用意する",
                "ブランドトーン（文体・呼びかけ・避ける言葉）を一度だけ文章にする",
                "指示文を組み立て、ドラフトを複数案生成してみる",
                "事実確認チェックリストで一つずつ裏取りし、独自性を人が加える",
                "うまくいった前提情報と指示文を、テンプレートとして保存する",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-700 leading-relaxed">
              1商品で型ができれば、あとは前提情報を差し替えるだけで量産に進めます。自店に合った型づくりや、量産の体制設計でつまずいたときは、<Link href="/contact" className="text-accent font-medium underline">お問い合わせ</Link>からお気軽にご相談ください。
            </p>
          </section>

          {/* Section 8 / Original */}
          <section id="know-how" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              8. 当社が現場で重視するAI活用の勘所
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここからは一般論ではなく、当社が支援現場で実際に意識している、<strong className="text-navy-900">AIで商品ページを作るときの「勘所」（定性的な見方）</strong>です。同じAIを使っても、どこに人の手をかけるかで仕上がりは大きく変わります。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">当社が大切にしているAI活用の考え方</h3>
            {[
              {
                num: "1",
                title: "前提情報の質に、時間の大半をかける",
                body: "私たちは、生成そのものより前提情報の用意に時間を割きます。出力の良し悪しは、ほぼ前提情報の濃さで決まるからです。AIに何を渡すかを整える工程こそ、人が最も価値を出せる場所だと考えています。",
              },
              {
                num: "2",
                title: "事実と表現を、必ず分けて扱う",
                body: "私たちは「これは事実か、表現か」を毎回切り分けます。表現の工夫はAIに任せ、事実は人が用意・確認する。この線を一度も越えないことが、誤情報を出さないための一番確実な守りだと考えています。",
              },
              {
                num: "3",
                title: "独自性は、最後に人の手で必ず乗せる",
                body: "私たちはAIのドラフトを完成品とは見なしません。自店のこだわりや使い方の提案を人が加えて、はじめて「その店のページ」になるからです。平凡さを消す最後のひと手間を、いつも人が担います。",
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
              この「前提情報に時間をかけ、事実と表現を分け、独自性は人が乗せる」という進め方は、慣れるまで手間がかかります。だからこそ当社では、整理や下書きはAIに任せ、<strong className="text-navy-900">人は前提情報の設計と事実確認・独自性の付与に集中する</strong>体制を大切にしています。AIに丸投げで量産するのではなく、人とAIのハイブリッドで型にするという考え方です。
            </p>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※ここで紹介しているのは当社の「考え方・進め方」であり、特定の数値や個別店舗の固有情報は含みません。実際の制作は店舗ごとの事実をもとに行います。AIを活用した運営改善をご一緒した事例は、<Link href="/cases" className="text-accent font-medium underline">導入事例</Link>をご覧ください。
              </p>
            </div>
          </section>

          <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg my-8"><p className="font-bold text-navy-900 mb-2">支援実績から（実際の現場より）</p>
            <p className="text-sm text-gray-700 leading-relaxed mb-3">
              AIに渡す「前提情報」の質は、レビューや競合の実データを読み込むほど上がります。当社では美容ドリンクのレビューを実際に分析し、購入の決め手が配合量の数値より「味＝続けやすさ」であること、高評価レビューの多くがリピートに言及していることを掴みました。寝具カテゴリの競合レビューを大量に分析した際は、満足の最大要因が「暖かさ」だと分かりました。こうした一次データを土台にするからこそ、平凡なAI文章ではなく自店らしい説明文が作れます。私たち自身も、原因特定やデータのダッシュボード化など多数のAIツールを実運用しており、AIに丸投げするのではなく人とAIで型にする進め方を実践しています。
            </p>
            <Link href="/cases" className="text-accent font-medium underline">公開している事例はこちら</Link></div>

          {/* Section 9 / FAQ */}
          <section id="faq" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              9. よくある質問（FAQ）
            </h2>

            <div className="space-y-4">
              {[
                {
                  q: "楽天の商品ページはAIに丸投げで作れますか？",
                  a: "丸投げはおすすめしません。AIは前提情報をもとに整った文章を素早く作るのは得意ですが、商品名だけを渡して丸投げすると、どの商品にも当てはまる平凡で当たり障りのない説明になりがちです。AIにはドラフト作成を任せ、前提情報の用意と、事実確認・独自性の追加は人が担う、という役割分担で使うと質が安定します。本記事ではその具体的な手順をご紹介しています。",
                },
                {
                  q: "AIに商品説明を作らせると、嘘や誇大な表現が混ざりませんか？",
                  a: "前提情報の渡し方と事実確認を省くと、その危険があります。AIは与えられていない数値や成分、実績などを、もっともらしく補ってしまうことがあるためです。対策はシンプルで、成分・数値・実績などの事実は必ず人が用意した一次情報だけをAIに渡し、生成後は「事実確認チェックリスト」で一つずつ裏取りをします。AIが創作した値をそのまま使わないことが、最大の防止策です。",
                },
                {
                  q: "AIで作った商品ページは、ほかの店舗と似てしまいませんか？",
                  a: "前提情報が薄いと似やすくなります。一般的な情報だけでドラフトを作ると、どの店舗でも書ける内容になるためです。差をつけるには、AIには整理を任せつつ、自店ならではの強み（こだわり・使い方の提案・想定する利用シーンなど、事実に基づくもの）を人が前提情報として渡し、生成後にも独自の視点を加えます。AIは土台づくり、独自性は人が乗せる、という分担が有効です。",
                },
                {
                  q: "商品ページをAIで量産するとき、トーンがバラバラになりません？",
                  a: "ブランドトーンを先に決めて固定すれば防げます。具体的には、文体（ですます調など）・呼びかけ方・使ってよい言葉と避ける言葉・構成の順番を、共通のテンプレートと指示文にまとめておきます。商品ごとに変わるのは前提情報だけにして、トーンと構成は固定すると、量産しても統一感を保てます。本記事の「量産の型」の章で考え方を説明しています。",
                },
                {
                  q: "AIで作った商品説明は、そのまま公開してよいですか？",
                  a: "そのまま公開せず、必ず人の事実確認と独自性の追加を経てから公開することをおすすめします。AIのドラフトは出発点であり、完成品ではありません。成分・数値・実績などの事実が正しいか、誇大や成果の保証になっていないか、自店らしさが出ているかを人が確認してから公開します。なお、表現や表示のルールは変わることがあるため、最新の規約やガイドラインは必ずご自身で確認してください。",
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
              楽天の商品ページ・説明文づくりは、AIで大きく速くできます。ただし鉄則は<strong className="text-navy-900">「前提情報は人、ドラフトはAI、事実確認と独自性は人」</strong>という役割分担です。前提情報をそろえてからドラフトを生成し、事実確認チェックリストで誇大・誤情報・数値の創作を防ぎ、トーンと構成を固定して量産する。成分・数値・実績などの事実をAIに創作させないことだけは、絶対に外さないでください。まずは1商品で型を作るところから始めれば、無理なく量産へ進めます。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "AIで作れる箇所",
                    value: "説明文・特徴・FAQ・キャッチの文章化",
                  },
                  {
                    label: "丸投げが平凡な理由",
                    value: "前提情報がないと一般論で埋まる",
                  },
                  {
                    label: "作る手順",
                    value: "前提情報→ドラフト→人の事実確認・独自性",
                  },
                  {
                    label: "事実確認",
                    value: "成分・数値・実績の創作をチェックで防ぐ",
                  },
                  {
                    label: "量産の型",
                    value: "トーン・構成は固定、前提情報だけ差し替え",
                  },
                  {
                    label: "絶対NG",
                    value: "成分・数値・実績をAIに創作させない",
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
              <p className="text-lg font-bold mb-3">AIで商品ページを量産したいが、平凡化や事実確認が不安ではありませんか？</p>
              <p className="text-sm text-gray-300 leading-relaxed mb-6">
                前提情報の型づくりから、事実確認の仕組み、ブランドトーンを揃えた量産体制まで、店舗の状況に合わせて設計し、人とAIのハイブリッドで型にするところまで伴走します。まずはお気軽にご相談ください。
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
                  slug: "rakuten-ai-insourcing",
                  title: "楽天運営のAI内製化とは｜商品ページ・RPP広告・月次レポートを人とAIのハイブリッドで型にする方法",
                },
                {
                  slug: "rakuten-seo-guide",
                  title: "楽天SEOの上げ方｜検索で上位に表示されない店舗のための実践手順",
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
