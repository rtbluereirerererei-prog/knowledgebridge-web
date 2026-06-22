import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "楽天のささげ業務は外注すべき？｜ささげとは何か・判断基準・失敗を防ぐポイント",
  description:
    "楽天の「ささげ業務（撮影・採寸・原稿）」とは何かをわかりやすく解説。質が検索・転換に効く理由、自社でやる場合と外注する場合のメリット・デメリット、外注すべきか判断する基準、外注時の失敗を防ぐポイントまで実務目線で整理します。",
  keywords: [
    "楽天 ささげ業務 外注",
    "ささげ とは",
    "楽天 ささげ 外注",
    "ささげ業務 撮影 採寸 原稿",
    "楽天 商品ページ 外注",
    "EC ささげ 外注 判断",
  ],
  openGraph: {
    title: "楽天のささげ業務は外注すべき？｜ささげとは何か・判断基準・失敗を防ぐポイント",
    description:
      "楽天の「ささげ業務（撮影・採寸・原稿）」とは何か、外注すべきかの判断基準を解説。自社／外注のメリット・デメリット、失敗を防ぐ品質基準と指示の型までまとめます。",
    type: "article",
    publishedTime: "2026-04-23",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "楽天のささげ業務は外注すべき？｜ささげとは何か・判断基準・失敗を防ぐポイント",
  datePublished: "2026-04-23",
  dateModified: "2026-04-23",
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
    "楽天の「ささげ業務（撮影・採寸・原稿）」とは何かをわかりやすく解説。質が検索・転換に効く理由、自社でやる場合と外注する場合のメリット・デメリット、外注すべきか判断する基準、外注時の失敗を防ぐポイントまで実務目線で整理します。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/rakuten-sasage-outsourcing",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "ささげ業務とは何ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "「ささげ」は、撮影（さ）・採寸（さ）・原稿（げ）の頭文字をとった言葉で、商品ページを作るための基礎情報をそろえる業務をまとめて指します。商品写真を撮り、サイズを測り、商品説明の原稿を書く一連の作業のことで、ECの商品登録に欠かせない工程です。",
      },
    },
    {
      "@type": "Question",
      name: "ささげ業務は外注したほうがよいですか、自社でやったほうがよいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "一概には言えません。商品点数が多い、更新頻度が高い、社内に撮影や原稿のリソースがない場合は外注が向きやすく、点数が少なくブランドの世界観を細かく作り込みたい場合は自社が向きやすい傾向があります。商品点数・更新頻度・社内リソースの3点で判断するのがおすすめです。",
      },
    },
    {
      "@type": "Question",
      name: "ささげの質は楽天の売上に影響しますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "影響すると考えられます。写真や原稿の質はページの転換率（CVR）に直結しやすく、原稿に含まれる情報は楽天内検索で見つけられるかにも関わると言われています。ただし検索の仕様は変わることがあるため、原稿の作り込みは楽天公式の最新情報もあわせて確認することをおすすめします。",
      },
    },
    {
      "@type": "Question",
      name: "ささげを外注して失敗するのはどんなときですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "品質基準や指示があいまいなまま丸投げすると、写真のトーンがばらつく、原稿の言葉が自店らしくない、といった失敗が起きやすくなります。撮影の構図・背景・原稿に必ず入れる項目などを「指示の型」として用意し、初回に基準をすり合わせることが失敗を防ぐ鍵です。",
      },
    },
    {
      "@type": "Question",
      name: "ささげの一部だけ外注することはできますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "できます。撮影だけ外注して原稿は自社で書く、原稿だけ外注して撮影は自社で行う、といった分け方も可能です。自社の強み（商品知識やブランドの言葉）が活きる工程は残し、手間がかかり標準化しやすい工程から外注する、という切り分けが現実的です。",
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
              商品ページ・運用
            </span>
            <time dateTime="2026-04-23" className="text-gray-400">
              2026.04.23
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            楽天の「ささげ業務」は外注すべきか？｜
            <br className="hidden md:inline" />
            ささげとは何か・自社／外注の判断基準・失敗を防ぐポイント
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            楽天で商品ページを作るたびに発生する「<strong className="text-navy-900">ささげ業務（撮影・採寸・原稿）</strong>」は、地味ながら手間がかかり、店舗の時間を大きく奪う工程です。商品点数が増えるほど、ここがボトルネックになりがちです。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            「外注したほうがいいのか、自社でやり続けるべきか」は多くの店舗が悩むところです。本記事では、まず<strong className="text-navy-900">ささげ業務とは何かをわかりやすく整理</strong>し、ささげの質が売上に効く理由、自社／外注のメリット・デメリット、そして<strong className="text-navy-900">外注すべきかを判断する基準と、外注で失敗しないポイント</strong>を、楽天運営支援の現場目線でまとめます。
          </p>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#what-is-sasage" className="hover:text-accent transition-colors">1. ささげ業務とは（撮影・採寸・原稿）</a></li>
              <li><a href="#why-quality" className="hover:text-accent transition-colors">2. ささげの質が検索・転換に効く理由</a></li>
              <li><a href="#compare" className="hover:text-accent transition-colors">3. 自社でやる場合と外注する場合のメリット・デメリット</a></li>
              <li><a href="#criteria" className="hover:text-accent transition-colors">4. 外注すべきか判断する基準</a></li>
              <li><a href="#avoid-fail" className="hover:text-accent transition-colors">5. 外注時の失敗を防ぐポイント</a></li>
              <li><a href="#insight" className="hover:text-accent transition-colors">6. 楽天実運営で見たささげ改善の勘所</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">7. よくある質問（FAQ）</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">8. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="what-is-sasage" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. ささげ業務とは（撮影・採寸・原稿）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論から言うと、「ささげ」とは<strong className="text-navy-900">撮影（さ）・採寸（さ）・原稿（げ）</strong>の頭文字をとった言葉で、商品ページを作るための基礎情報をそろえる一連の業務をまとめて指します。アパレルを中心に広く使われる言い方ですが、考え方はどのジャンルの商品にも当てはまります。
            </p>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">ささげ ＝ 撮影（写真を撮る）＋ 採寸（サイズを測る）＋ 原稿（商品説明を書く）</strong>
              </p>
            </div>

            <h3 className="text-lg font-bold text-navy-900 mb-4">撮影（さ）</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              商品写真を撮る工程です。商品単体のカット、着用・使用イメージ、素材や細部のアップなど、買い手が手に取れない代わりに「目で確かめる」ための情報をそろえます。明るさ・背景・トーンの統一が見やすさを左右します。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">採寸（さ）</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              サイズや寸法を測って記載する工程です。アパレルなら着丈・身幅・袖丈など、雑貨なら幅・高さ・重さなど、買う前に知りたい数値を正確にそろえます。採寸のばらつきや誤りは、サイズ違いの返品やクレームに直結しやすい部分です。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">原稿（げ）</h3>
            <p className="text-gray-700 leading-relaxed">
              商品名や商品説明の文章を書く工程です。特徴・素材・使うシーン・注意点などを、買い手が知りたい順に言葉にします。原稿は転換率だけでなく、楽天内検索で見つけてもらえるかにも関わる、ささげの中でも特に奥が深い工程です。商品情報を整理して管理する考え方は<Link href="/blog/ec-product-master-guide" className="text-accent font-medium underline">商品マスタ整備のガイド</Link>もあわせてご覧ください。
            </p>
          </section>

          {/* Section 2 */}
          <section id="why-quality" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. ささげの質が検索・転換に効く理由
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、ささげは<strong className="text-navy-900">「見つけてもらう（検索）」と「買ってもらう（転換）」の両方に効く土台</strong>です。ページの土台が弱いと、その上に広告や施策を積んでも成果が出にくくなります。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">転換（CVR）に効く理由</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              ネット通販では、買い手は実物に触れられません。写真で質感を確かめ、採寸で自分に合うかを判断し、原稿で疑問を解消してから購入します。写真が暗い、サイズが分からない、説明が薄いといった状態は、それだけで「やめておこう」の理由になります。つまりささげの質は、アクセスが同じでも<strong className="text-navy-900">転換率（CVR）を大きく左右</strong>します。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">検索に効く理由</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              原稿に含まれる言葉は、楽天内検索で買い手のキーワードと結びつくため、検索で見つけてもらえるかに関わると言われています。買い手が実際に使う言葉を原稿に過不足なく入れられているかは、流入の入り口を広げる要素です。アクセスはあるのに売れない状態の切り分けは、<Link href="/blog/rakuten-traffic-no-sales" className="text-accent font-medium underline">アクセスはあるのに売れない原因の記事</Link>も参考になります。
            </p>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※楽天内検索の評価の仕組みは公開されている範囲が限られ、仕様も変わることがあります。「このキーワードを入れれば必ず上位」といった断定は避け、原稿は買い手が実際に使う言葉で自然に作り込むことを基本に、楽天公式（RMSのお知らせ等）の最新情報もあわせてご確認ください。
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section id="compare" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. 自社でやる場合と外注する場合のメリット・デメリット
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、自社・外注のどちらが正解ということはなく、<strong className="text-navy-900">店舗の状況によって向き不向きが変わる</strong>だけです。まずは両者の特徴を並べて、自店がどちらに近いかを見ます。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">観点</th>
                    <th className="px-4 py-3 text-left font-medium">自社でやる</th>
                    <th className="px-4 py-3 text-left font-medium">外注する</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["スピード（点数が多いとき）", "人手が足りず詰まりやすい", "体制次第でまとめてさばきやすい"],
                    ["商品知識・ブランドの言葉", "反映しやすい（強み）", "伝え方次第でばらつきやすい"],
                    ["品質の安定", "属人的で人によって差が出やすい", "型があれば一定に保ちやすい"],
                    ["コスト", "人件費として社内に分散", "費用が見えやすい一方で外部費が発生"],
                    ["立ち上げの手間", "すぐ始められる", "基準のすり合わせに初期工数が要る"],
                    ["社内ノウハウの蓄積", "残りやすい", "任せきりだと残りにくい"],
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
              ざっくり言えば、自社の強みは<strong className="text-navy-900">商品知識とブランドの言葉</strong>、外注の強みは<strong className="text-navy-900">物量をさばくスピードと品質の安定</strong>です。どちらかを全部選ぶ必要はなく、工程ごとに分けることもできます（例：撮影は外注、原稿は自社）。
            </p>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                判断の出発点は「どちらが安いか」ではなく、<strong className="text-navy-900">自店のボトルネックがどこにあるか</strong>です。時間が足りないのか、品質が安定しないのか、言葉が作れないのか。詰まっている工程に合わせて選ぶのが基本です。
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section id="criteria" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. 外注すべきか判断する基準
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、外注の判断は<strong className="text-navy-900">「商品点数」「更新頻度」「社内リソース」の3点</strong>で見ると、迷いが減ります。一つずつ見ていきます。
            </p>

            {[
              {
                num: "1",
                title: "商品点数 ── 多いほど外注が向きやすい",
                body: "扱う商品点数が多いほど、撮影・採寸・原稿の総量が膨らみ、自社だけでは回しきれなくなります。点数が多く、登録が追いつかずに機会損失が出ているなら、外注で物量をさばく価値が大きくなります。逆に点数が絞られているなら、自社で丁寧に作り込む選択も十分に成り立ちます。",
              },
              {
                num: "2",
                title: "更新頻度 ── 入れ替えが速いほど外注が向きやすい",
                body: "季節商品や新作の入れ替えが速い店舗ほど、ささげの発生が継続的かつ大量になります。更新のたびに社内の手が止まるなら、外注で平準化したほうがスピードを保てます。年に数回の更新で済むなら、その都度自社で対応するほうが身軽なこともあります。",
              },
              {
                num: "3",
                title: "社内リソース ── 撮影・原稿の人手とスキルがあるか",
                body: "社内に撮影できる人・原稿を書ける人がいて、本業を圧迫せずに回せているなら、無理に外注する必要はありません。逆に、担当者がささげに追われて本来やるべき企画や分析に時間を割けていないなら、外注で時間を買う判断が合理的です。",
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
                3点のうち<strong className="text-navy-900">2つ以上が「外注向き」に当てはまるなら、外注を前向きに検討する目安</strong>です。ただし全部を一度に任せる必要はなく、まず一部の工程・一部の商品から試すのが安全です。ささげが店舗全体のどの工程を圧迫しているかを把握するには、<Link href="/blog/rakuten-sales-improvement-guide" className="text-accent font-medium underline">楽天の売上改善ガイド</Link>の全体設計の視点もあわせてご覧ください。
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section id="avoid-fail" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. 外注時の失敗を防ぐポイント
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、ささげ外注の失敗はほぼ<strong className="text-navy-900">「基準があいまいなまま丸投げした」</strong>ことから生まれます。防ぐ鍵は、品質基準と指示の型をこちら側で用意することです。
            </p>

            <ul className="space-y-3 mb-8">
              {[
                "撮影の品質基準を決める（背景・明るさ・必須カット・トーン）。1枚お手本を渡すと早い",
                "採寸のルールを統一する（どこをどう測るか・小数の扱い・記載順）。基準がぶれると返品の原因に",
                "原稿の「型」を用意する（必ず入れる項目・順番・自店らしい言い回しの例・禁止表現）",
                "初回は少数で試す（いきなり全点ではなく、数点で基準をすり合わせてから本数を増やす）",
                "チェック工程を残す（外注の成果物を自社で確認する人・観点を決めておく）",
                "ノウハウが社内に残る形にする（指示の型をドキュメント化し、属人化させない）",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <p className="text-gray-700 leading-relaxed mb-6">
              特に効くのが<strong className="text-navy-900">「指示の型」</strong>です。撮影なら必須カットと構図、原稿なら必ず入れる項目と順番を、テンプレートとして渡します。型があれば、誰が作っても一定の品質に近づき、修正のやり取りも減ります。これは外注に限らず、自社の作業を標準化するときにも同じく有効です。
            </p>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                外注は「お任せ」ではなく「型を渡して任せる」もの、と考えるのが失敗を防ぐ最大のコツです。基準づくりに最初の手間をかけるほど、その後のばらつき・手戻り・クレームが減り、結果的に速くなります。外注先の選び方そのものに迷う場合は、<Link href="/blog/rakuten-ec-agency-comparison" className="text-accent font-medium underline">楽天EC支援会社の比較記事</Link>もあわせてご覧ください。ささげの型づくりからご一緒できますので、迷ったらお気軽に<Link href="/contact" className="text-accent font-medium underline">無料相談</Link>ください。
              </p>
            </div>
          </section>

          {/* Section 6 */}
          <section id="insight" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. 楽天実運営で見たささげ改善の勘所
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここからは一般論ではなく、当社が楽天店舗の運営支援の現場で実際に感じている、ささげ改善の<strong className="text-navy-900">勘所（考え方）</strong>です。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              現場で繰り返し見てきたのは、<strong className="text-navy-900">ささげの問題は「品質」より先に「型がない」ことから始まる</strong>という点です。多くの店舗で、撮影も原稿も担当者の感覚に依存していて、人が変わると見え方が変わってしまう。自社か外注かを議論する前に、まず「自分たちのささげの型」を言葉にできていないことのほうが、根の深い課題でした。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">私たちが大切にしている3つの勘所</h3>
            {[
              {
                num: "1",
                title: "外注の前に、まず型を言葉にする",
                body: "撮影の必須カット、原稿に必ず入れる項目を、自店の言葉で先に決める。型があれば、外注に出しても自社で続けても品質が安定します。型がないまま外注すると、ばらつきがそのまま外に広がります。",
              },
              {
                num: "2",
                title: "全工程を一括で考えず、工程ごとに切り分ける",
                body: "撮影・採寸・原稿は性質が違います。標準化しやすく手間のかかる工程から外注し、ブランドの言葉が効く工程は自社に残す。一律「全部外注／全部自社」で考えないことが、無駄を減らします。",
              },
              {
                num: "3",
                title: "ささげを「点」でなく「売上の土台」として見る",
                body: "ささげ単体の効率だけでなく、その質が検索や転換にどう効くかまで含めて判断する。ページの土台が弱いまま広告を足しても伸びにくいため、ささげは費用ではなく投資として捉えます。",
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
                ※ここで紹介しているのは私たちの「考え方・勘所」であり、特定の店舗の固有情報や数値は含みません。実際の改善は店舗ごとの商品・体制を見て行います。具体的な取り組みは<Link href="/cases" className="text-accent font-medium underline">導入事例</Link>もあわせてご覧ください。
              </p>
            </div>
          </section>

          {/* Section 7 / FAQ */}
          <section id="faq" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. よくある質問（FAQ）
            </h2>

            <div className="space-y-4">
              {[
                {
                  q: "ささげ業務とは何ですか？",
                  a: "「ささげ」は、撮影（さ）・採寸（さ）・原稿（げ）の頭文字をとった言葉で、商品ページを作るための基礎情報をそろえる業務をまとめて指します。商品写真を撮り、サイズを測り、商品説明の原稿を書く一連の作業のことで、ECの商品登録に欠かせない工程です。",
                },
                {
                  q: "ささげ業務は外注したほうがよいですか、自社でやったほうがよいですか？",
                  a: "一概には言えません。商品点数が多い、更新頻度が高い、社内に撮影や原稿のリソースがない場合は外注が向きやすく、点数が少なくブランドの世界観を細かく作り込みたい場合は自社が向きやすい傾向があります。商品点数・更新頻度・社内リソースの3点で判断するのがおすすめです。",
                },
                {
                  q: "ささげの質は楽天の売上に影響しますか？",
                  a: "影響すると考えられます。写真や原稿の質はページの転換率（CVR）に直結しやすく、原稿に含まれる情報は楽天内検索で見つけられるかにも関わると言われています。ただし検索の仕様は変わることがあるため、原稿の作り込みは楽天公式の最新情報もあわせて確認することをおすすめします。",
                },
                {
                  q: "ささげを外注して失敗するのはどんなときですか？",
                  a: "品質基準や指示があいまいなまま丸投げすると、写真のトーンがばらつく、原稿の言葉が自店らしくない、といった失敗が起きやすくなります。撮影の構図・背景・原稿に必ず入れる項目などを「指示の型」として用意し、初回に基準をすり合わせることが失敗を防ぐ鍵です。",
                },
                {
                  q: "ささげの一部だけ外注することはできますか？",
                  a: "できます。撮影だけ外注して原稿は自社で書く、原稿だけ外注して撮影は自社で行う、といった分け方も可能です。自社の強み（商品知識やブランドの言葉）が活きる工程は残し、手間がかかり標準化しやすい工程から外注する、という切り分けが現実的です。",
                },
              ].map((item, i) => (
                <div key={i} className="border border-gray-200 rounded-lg p-5">
                  <p className="text-sm text-navy-900 font-bold mb-2">Q. {item.q}</p>
                  <p className="text-sm text-gray-700 leading-relaxed">A. {item.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 8 / Summary */}
          <section id="summary" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              8. まとめ
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              ささげ業務（撮影・採寸・原稿）は、商品ページの土台であり、<strong className="text-navy-900">検索と転換の両方に効く</strong>大切な工程です。外注すべきかは「商品点数・更新頻度・社内リソース」の3点で判断し、2つ以上が外注向きなら前向きに検討する目安になります。そして外注を成功させる鍵は、お任せにせず<strong className="text-navy-900">「品質基準と指示の型」をこちら側で用意する</strong>こと。自社・外注のどちらを選ぶにせよ、まず自店のささげの型を言葉にすることが、品質を安定させる第一歩です。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "ささげとは",
                    value: "撮影・採寸・原稿。商品ページの基礎情報をそろえる工程",
                  },
                  {
                    label: "なぜ重要か",
                    value: "転換（CVR）と検索の両方に効く売上の土台",
                  },
                  {
                    label: "判断の3基準",
                    value: "商品点数・更新頻度・社内リソースで見る",
                  },
                  {
                    label: "外注の目安",
                    value: "3基準のうち2つ以上が外注向きなら検討",
                  },
                  {
                    label: "失敗を防ぐ鍵",
                    value: "品質基準と「指示の型」を用意して任せる",
                  },
                  {
                    label: "切り分け方",
                    value: "全部一括にせず工程ごとに自社／外注を分ける",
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
                  slug: "ec-product-master-guide",
                  title: "EC商品マスターの作り方｜モール横断運営を支える商品情報一元管理の実践ガイド",
                },
                {
                  slug: "rakuten-traffic-no-sales",
                  title: "楽天でアクセスはあるのに売れない原因｜転換率(CVR)が上がらない時に見直す4つの壁",
                },
                {
                  slug: "rakuten-sales-improvement-guide",
                  title: "楽天の売上を上げる方法【総合ガイド】｜アクセス×転換率×客単価×リピートで考える売上の上げ方",
                },
                {
                  slug: "rakuten-ec-agency-comparison",
                  title: "EC運営代行・楽天運営代行の選び方｜タイプ別の比較と失敗しない選定基準",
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
