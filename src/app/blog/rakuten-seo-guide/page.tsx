import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "楽天SEOの上げ方｜検索で上位に表示されない店舗のための実践手順",
  description:
    "楽天SEO（楽天内検索）で上位に出すための実践手順を解説。商品名のキーワード設計、ジャンル・タグ・属性の最適化、転換率を上げて検索を底上げする方法、やってはいけないNG施策、今日からできるチェックリストまで、RMSの操作レベルでまとめます。",
  keywords: [
    "楽天 SEO 上げ方",
    "楽天 検索 上位 表示されない",
    "楽天 SEO 対策",
    "楽天内検索 上位表示",
    "楽天 商品名 キーワード",
    "楽天 検索 順位 上げる",
  ],
  openGraph: {
    title: "楽天SEOの上げ方｜検索で上位に表示されない店舗のための実践手順",
    description:
      "楽天SEO（楽天内検索）で上位に出すための実践手順を解説。商品名のキーワード設計、ジャンル・タグ・属性の最適化、転換率を底上げする方法、NG施策、チェックリストまでRMSの操作レベルでまとめます。",
    type: "article",
    publishedTime: "2026-04-24",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "楽天SEOの上げ方｜検索で上位に表示されない店舗のための実践手順",
  datePublished: "2026-04-24",
  dateModified: "2026-04-24",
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
    "楽天SEO（楽天内検索）で上位に出すための実践手順を解説。商品名のキーワード設計、ジャンル・タグ・属性の最適化、転換率を上げて検索を底上げする方法、やってはいけないNG施策、今日からできるチェックリストまで、RMSの操作レベルでまとめます。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/rakuten-seo-guide",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "楽天SEOは何から手をつければいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "まず商品名のキーワード設計から始めてください。お客様が実際に検索する語を、商品名・キャッチコピー・タグへ盛り込むのが基本です。次にジャンルと商品属性が正しく設定されているかを確認し、最後に転換率（買われる確率）を上げる、という順番が効率的です。検索順位は転換率と連動するため、見せ方だけでなく売れる状態づくりまでが楽天SEOの範囲です。",
      },
    },
    {
      "@type": "Question",
      name: "楽天で検索しても自分の店舗が上位に表示されません。なぜですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "上位に出ない主な理由は、商品名に検索される語が入っていない、ジャンルや属性の設定がずれている、転換率や販売実績が競合より低い、のいずれかであることが多いです。まず狙うキーワードで実際に検索し、自店がどの位置にいるか、上位の競合がどんな商品名・ジャンルで出ているかを確認するところから始めてください。",
      },
    },
    {
      "@type": "Question",
      name: "商品名にキーワードを詰め込めば上位に出ますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "おすすめしません。同じ語の繰り返しや無関係なキーワードの羅列は、読みにくくなって転換率を下げるうえ、楽天のガイドラインで制限される場合があります。検索順位は転換率とも連動するため、詰め込みは逆効果になりやすいです。お客様が実際に使う語を、自然に読める範囲で過不足なく入れるのが基本です。",
      },
    },
    {
      "@type": "Question",
      name: "楽天SEOの効果はどれくらいで出ますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "効果が出るまでの期間は商品・ジャンル・競合状況によって変わるため、一律には言えません。商品名や属性の修正は反映までに時間がかかることがあり、転換率や販売実績による順位の底上げはさらに継続的な積み上げが必要です。短期で結果を断定せず、検索順位とアクセス・転換率を時系列で記録しながら改善を続けることをおすすめします。",
      },
    },
    {
      "@type": "Question",
      name: "楽天内検索の仕様はどこで確認すればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "楽天内検索のアルゴリズムは公開されている範囲が限られており、仕様は変わることがあります。商品名の文字数ルールや禁止事項、ジャンル・属性の設定方法などはRMS（店舗運営システム）のお知らせやガイドラインで最新情報を確認してください。本記事の手順も、最終的にはRMSの最新仕様に合わせて実行することをおすすめします。",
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
              楽天SEO・検索上位
            </span>
            <time dateTime="2026-04-24" className="text-gray-400">
              2026.04.24
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            楽天SEOの上げ方｜
            <br className="hidden md:inline" />
            検索で上位に表示されない店舗のための実践手順
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            楽天で検索しても自店が上位に出ないとき、やるべきことは大きく4つに絞れます。<strong className="text-navy-900">①商品名のキーワード設計／②ジャンル・タグ・属性の最適化／③転換率を上げて検索を底上げ／④NG施策を避ける</strong>、この順に手を入れるのが最短です。楽天SEO（楽天内検索）は、見せ方だけでなく「実際に売れているか（転換率）」とも連動するからです。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            本記事では、それぞれを<strong className="text-navy-900">RMS（店舗運営システム）のどこで・何を・どの順で直すか</strong>という操作レベルの手順で解説します。今日から自分で着手できるチェックリスト付きです。なお楽天内検索の仕様は公開範囲が限られ、変わることがあります。最終的な設定はRMSの最新情報で確認してください。
          </p>

          {/* What you'll learn */}
          <div className="bg-accent/5 border border-accent/20 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">この記事でわかること</p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex gap-2"><span className="text-accent font-bold shrink-0">・</span><span>楽天SEOの仕組み（なぜ転換率が検索順位に効くのか）</span></li>
              <li className="flex gap-2"><span className="text-accent font-bold shrink-0">・</span><span>商品名・ジャンル・属性をRMSのどこで直すかの操作手順</span></li>
              <li className="flex gap-2"><span className="text-accent font-bold shrink-0">・</span><span>やってはいけない楽天SEOと、今日からできるチェックリスト</span></li>
            </ul>
          </div>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#how-it-works" className="hover:text-accent transition-colors">1. 楽天SEOの仕組み（転換率と検索の関係）</a></li>
              <li><a href="#step1" className="hover:text-accent transition-colors">2. ①商品名のキーワード設計（具体手順）</a></li>
              <li><a href="#step2" className="hover:text-accent transition-colors">3. ②ジャンル・タグ・属性の最適化（具体手順）</a></li>
              <li><a href="#step3" className="hover:text-accent transition-colors">4. ③転換率を上げて検索を底上げする</a></li>
              <li><a href="#step4" className="hover:text-accent transition-colors">5. ④やってはいけない楽天SEO</a></li>
              <li><a href="#checklist" className="hover:text-accent transition-colors">6. 今日からできるチェックリスト</a></li>
              <li><a href="#field" className="hover:text-accent transition-colors">7. 当社の実運営で効いた楽天SEOの勘所</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">8. よくある質問（FAQ）</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">9. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="how-it-works" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. 楽天SEOの仕組み（転換率と検索の関係）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、楽天内検索は「<strong className="text-navy-900">検索語と商品の合致</strong>」と「<strong className="text-navy-900">その商品が実際に選ばれているか（転換率・販売実績）</strong>」の両方を見ていると言われています。つまり、商品名にキーワードを入れるだけでは足りず、入れたうえで売れている状態をつくることが上位表示につながります。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              なぜ転換率が効くのかは、検索エンジン側の立場で考えると分かりやすいです。検索する人が満足する＝「クリックして買われる」商品を上に出したいのは自然な発想です。だから、よく検索され・よくクリックされ・よく買われる商品ほど、検索結果で有利になりやすい、という関係が生まれます。
            </p>
            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">楽天SEOの土台 ＝ 「検索語との合致（商品名・ジャンル・属性）」×「選ばれている状態（転換率・販売実績）」</strong>
              </p>
            </div>
            <p className="text-gray-700 leading-relaxed">
              この記事の手順は、前半（①②）で「検索語との合致」を、後半（③）で「選ばれている状態」を整えます。検索順位とアクセスが落ちる原因の切り分けについては、<Link href="/blog/rakuten-traffic-no-sales" className="text-accent font-medium underline">アクセスはあるのに売れない原因の特定</Link>もあわせてご覧ください。
            </p>
          </section>

          {/* Section 2 */}
          <section id="step1" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. ①商品名のキーワード設計（具体手順）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、商品名は「<strong className="text-navy-900">お客様が実際に検索する語を、自然に読める範囲で過不足なく入れる</strong>」のが基本です。思いつきの語ではなく、実際に売れている語・検索されている語を拾って組み立てます。次の手順で進めてください。
            </p>

            {[
              {
                num: "1",
                title: "狙うキーワードで実際に楽天検索し、上位を観察する",
                body: "PCまたはアプリの楽天で、売りたい商品のキーワードを実際に検索します。上位に出ている競合の「商品名にどんな語が・どの順で入っているか」をメモします。これがそのジャンルで効いている語の生きたサンプルになります。",
              },
              {
                num: "2",
                title: "検索候補（サジェスト）と複合語を拾う",
                body: "検索窓に主要な語を打ったときに出る候補（例：商品名＋サイズ／用途／色／ギフトなど）を書き出します。お客様は単語ではなく「複合語」で探すことが多いため、組み合わせの語を集めるのがコツです。",
              },
              {
                num: "3",
                title: "語を優先度順に並べ、商品名の前半に重要語を置く",
                body: "集めた語を「最も検索されそうな順」に並べ替えます。商品名は前半が読まれやすいため、最重要キーワードを先頭寄りに配置し、用途・サイズ・色などの補助語を後ろに続けます。",
              },
              {
                num: "4",
                title: "RMSの商品編集で商品名・キャッチコピーに反映する",
                body: "RMSの「商品管理 → 商品編集（商品個別編集）」を開き、対象商品の商品名とキャッチコピー欄を修正します。商品名の文字数や使用可否のルールはRMSのガイドラインで確認し、その範囲内で重要語が収まるよう調整します。",
              },
              {
                num: "5",
                title: "タグ・検索キーワード欄にも取りこぼした語を入れる",
                body: "商品名に入れきれなかった語は、RMSの商品編集にある検索用のキーワード・タグ欄へ補います。商品名で見せる語と、裏で拾う語を役割分担させると、読みやすさと網羅性を両立できます。",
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
                ポイントは「自分が呼びたい名前」ではなく「<strong className="text-navy-900">お客様が打ち込む語</strong>」で組むこと。なお商品名の文字数や使える記号・禁止事項は変わることがあるため、編集前に必ずRMSの最新ガイドラインを確認してください。
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section id="step2" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. ②ジャンル・タグ・属性の最適化（具体手順）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、ジャンルと商品属性が正しく設定されていないと、商品名をどれだけ磨いても適切な検索結果に出てきません。<strong className="text-navy-900">「正しいジャンルに置く」「属性を埋める」</strong>の2点を、次の手順で確認します。
            </p>

            {[
              {
                num: "1",
                title: "上位競合がどのジャンルで出ているかを確認する",
                body: "狙うキーワードで検索し、上位商品が登録されているジャンル（カテゴリ）を確認します。自店の同種商品が別のジャンルに入っていると、そもそも同じ土俵で比較されません。まず「正しいジャンルはどこか」を競合から逆算します。",
              },
              {
                num: "2",
                title: "RMSで商品のジャンルIDを見直す",
                body: "RMSの「商品管理 → 商品編集」で、対象商品のジャンル（ジャンルID）を確認します。実態より広すぎる・ずれているジャンルになっていたら、商品内容に最も合致するジャンルへ修正します。ジャンル変更の影響範囲はガイドラインで確認してから行います。",
              },
              {
                num: "3",
                title: "商品属性（スペック項目）を空欄なく埋める",
                body: "サイズ・カラー・素材・用途・対象など、その商品ジャンルで用意されている属性項目を可能な限り埋めます。属性は絞り込み検索の対象になるため、空欄が多いと絞り込みで表示されず機会損失になります。",
              },
              {
                num: "4",
                title: "タグ（タグID）を商品の特徴に合わせて設定する",
                body: "RMSで設定できるタグ（タグID）を、ギフト・送料無料・特定の用途など、その商品に当てはまるものへ正確に付けます。実態と異なるタグは付けず、当てはまるものを取りこぼさない、というスタンスで揃えます。",
              },
              {
                num: "5",
                title: "登録後、実際に絞り込み検索で自店が出るか検証する",
                body: "設定を反映したら、お客様の動きを再現して「キーワード検索＋ジャンル絞り込み＋属性絞り込み」を実際に操作し、自店商品が表示されるか確認します。出てこない絞り込み条件があれば、そこが未設定の属性です。",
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
                属性とタグは「<strong className="text-navy-900">埋めるほど絞り込みで拾われやすくなる</strong>」のが基本です。ジャンル・属性・タグの項目や仕様は変わることがあるため、設定前にRMSの最新仕様で確認してください。
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section id="step3" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. ③転換率を上げて検索を底上げする
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、楽天SEOと転換率は連動しているため、<strong className="text-navy-900">「買われやすい状態」をつくること自体が検索対策になります</strong>。商品名と属性で検索結果に出るところまでを整えたら、次は「出たあとに選ばれる」状態を磨きます。
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              転換率を上げる打ち手は、見せ方・条件・信頼の3方向に整理できます。次の表を上から順に点検してください。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">観点</th>
                    <th className="px-4 py-3 text-left font-medium">何を直すか</th>
                    <th className="px-4 py-3 text-left font-medium">確認すること</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["メイン画像", "1枚目で商品が一目で伝わるか", "検索結果の一覧で、競合と並んだとき目に留まるか"],
                    ["商品ページ", "冒頭で「誰の・何の悩みを解決するか」を示す", "スマホで上から読んで、買う理由がすぐ分かるか"],
                    ["価格・送料条件", "送料・ポイント・クーポンの見え方", "同種競合と比べて選びにくくなっていないか"],
                    ["レビュー", "件数と内容、低評価への対応", "レビューが少ない/悪いことで離脱していないか"],
                    ["在庫", "売れ筋を切らさない", "在庫切れで販売実績と表示が落ちていないか"],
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
              特に「メイン画像」と「ページ冒頭」は、検索結果からの流入を売上に変える入口です。ここが弱いと、検索順位が上がってもアクセスが転換に結びつかず、結果として順位の底上げにもつながりません。アクセスはあるのに売れない場合の見直し方は、<Link href="/blog/rakuten-sales-improvement-guide" className="text-accent font-medium underline">楽天の売上改善ガイド</Link>で体系的に整理しています。
            </p>
            <p className="text-gray-700 leading-relaxed">
              検索流入を広告で補う場合のROAS改善とあわせて回すと、検索と広告の両輪で底上げしやすくなります。広告側の改善は<Link href="/blog/rakuten-rpp-roas-improvement" className="text-accent font-medium underline">楽天RPPのROAS改善手順</Link>を参考にしてください。
            </p>
          </section>

          {/* Section 5 */}
          <section id="step4" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. ④やってはいけない楽天SEO
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、効かせようとして逆効果になる「やってはいけない楽天SEO」があります。<strong className="text-navy-900">小手先で検索結果を操作しようとするほど、転換率を下げたりガイドライン違反のリスクを負ったりします</strong>。次のNGは避けてください。
            </p>

            <ul className="space-y-4 mb-8">
              {[
                ["キーワードの詰め込み・同じ語の繰り返し", "商品名が読みにくくなり転換率が下がる。詰め込みは順位にも逆効果になりやすく、ガイドラインで制限される場合もある。"],
                ["商品と無関係なキーワードの混入", "人気語を実態と無関係に入れても、来た人が買わずに離脱し、かえって評価を下げる。"],
                ["実態と異なるジャンル・タグへの登録", "より上位を狙って実態と違うジャンルに置くと、絞り込みで合致せず、違反リスクもある。"],
                ["他店・ブランド名の不適切な利用", "検索流入目的での他社名の無断利用は規約・法務上の問題になり得る。"],
                ["レビューの不正な操作", "自作自演や不正な依頼は信頼を損ない、発覚時のリスクが大きい。正攻法でレビューを集める。"],
              ].map(([title, body]) => (
                <li key={title} className="border border-gray-200 rounded-lg p-5">
                  <p className="text-sm text-navy-900 font-bold mb-1 flex gap-2"><span className="text-red-600 shrink-0">×</span>{title}</p>
                  <p className="text-sm text-gray-700 leading-relaxed ml-6">{body}</p>
                </li>
              ))}
            </ul>

            <p className="text-gray-700 leading-relaxed">
              共通するのは「検索エンジンをだまそうとする方向」は続かない、ということです。お客様が探している語に正しく合致させ、買われる状態をつくる正攻法が、結局いちばん安定します。禁止事項の詳細は変わることがあるため、RMSのガイドラインで最新の規定を確認してください。
            </p>
          </section>

          {/* Section 6 */}
          <section id="checklist" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. 今日からできるチェックリスト
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、まず主力商品1点を選び、次のチェックリストを上から順に潰すのが最短です。全商品を一度にやろうとせず、<strong className="text-navy-900">売上の柱になっている商品から</strong>着手してください。
            </p>

            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <ul className="space-y-3">
                {[
                  "狙うキーワードで実際に楽天検索し、自店の今の表示位置を確認した",
                  "上位競合の商品名・ジャンル・属性をメモした",
                  "検索候補（サジェスト）と複合語を書き出した",
                  "商品名の前半に最重要キーワードを置いた",
                  "商品名に入れきれない語をタグ・キーワード欄へ補った",
                  "商品が最も合致するジャンルに登録されているか確認した",
                  "商品属性（サイズ・色・用途など）の空欄を埋めた",
                  "絞り込み検索で自店商品が出るか実際に操作して確認した",
                  "メイン画像1枚目で商品が一目で伝わるか見直した",
                  "ページ冒頭で「買う理由」が分かるか確認した",
                  "売れ筋商品の在庫を切らしていないか確認した",
                  "キーワード詰め込みや無関係語が入っていないか点検した",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-accent font-bold shrink-0">☐</span>
                    <span className="text-sm text-gray-700 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-gray-700 leading-relaxed">
              このチェックは1商品あたり短時間で回せます。1点で手応えをつかんでから、横展開で他商品にも広げると、無理なく店舗全体の検索対策が進みます。
            </p>
          </section>

          {/* Section 7 / Original */}
          <section id="field" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. 当社の実運営で効いた楽天SEOの勘所
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここからは一般論ではなく、当社が楽天店舗の運営支援で実際に手を動かすなかで効くと感じている、<strong className="text-navy-900">楽天SEOの定性的な勘所</strong>です。具体的な設定値や個別店舗の固有情報は含みませんが、考え方として再現性が高いものを共有します。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">勘所1：商品名は「店舗都合の語」を捨てるところから始まる</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              現場でいちばん多いのが、社内で呼んでいる商品名やこだわりの表現を商品名の先頭に置いてしまうケースです。お客様はその語で検索しません。実際に検索される語に置き換えるだけで、見え方が変わる手応えがあります。まず「自分が言いたい語」を一度疑うのが出発点です。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">勘所2：属性の空欄は「見えない機会損失」になりやすい</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              属性は見た目に直接出ないため後回しにされがちですが、絞り込み検索の入口です。埋めても派手な変化はないのに、埋めないと特定の絞り込みでまるごと表示されない。この「地味だが効く」性質ゆえに、運営支援では最初に点検する項目の一つにしています。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">勘所3：順位は「単発」より「落とさない運用」で積み上がる</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              一度上げて終わりではなく、売れ筋の在庫を切らさない・レビューに丁寧に向き合う、といった日々の運用の積み上げが、結果として順位の安定につながると感じています。検索対策を一回の作業ではなく「落とさない運用」として捉えるのが、現場での勘所です。
            </p>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※ここで紹介しているのは当社の「考え方」であり、楽天内検索の仕様そのものではありません。仕様は公開範囲が限られ変わることがあるため、実際の設定はRMSの最新情報に合わせて行ってください。検索対策と運用全体をどう組み立てるかの実例は<Link href="/cases" className="text-accent font-medium underline">導入事例</Link>をご覧ください。AIを使った運用効率化の進め方は<Link href="/blog/rakuten-ai-insourcing" className="text-accent font-medium underline">楽天運営のAI内製化</Link>で紹介しています。
              </p>
            </div>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg my-8">
              <p className="font-bold text-navy-900 mb-2">支援実績から（実際の現場より）</p>
              <p className="text-gray-700 leading-relaxed mb-3">
                主力1商品にアクセスを集中させ、商品名・サムネイル・商品ページを検索される語に合わせて磨き込んだ美容ドリンクの店舗があります。検索順位がもともと大きく下のほうに沈んでいたところから、検索の1ページ目に定着し、アクセスも前年比で大きく伸びました。社内都合の表現を捨てて「実際に検索される語」に置き換えることが、順位の動きにそのままつながった現場でした。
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
                  q: "楽天SEOは何から手をつければいいですか？",
                  a: "まず商品名のキーワード設計から始めてください。お客様が実際に検索する語を、商品名・キャッチコピー・タグへ盛り込むのが基本です。次にジャンルと商品属性が正しく設定されているかを確認し、最後に転換率（買われる確率）を上げる、という順番が効率的です。検索順位は転換率と連動するため、見せ方だけでなく売れる状態づくりまでが楽天SEOの範囲です。",
                },
                {
                  q: "楽天で検索しても自分の店舗が上位に表示されません。なぜですか？",
                  a: "上位に出ない主な理由は、商品名に検索される語が入っていない、ジャンルや属性の設定がずれている、転換率や販売実績が競合より低い、のいずれかであることが多いです。まず狙うキーワードで実際に検索し、自店がどの位置にいるか、上位の競合がどんな商品名・ジャンルで出ているかを確認するところから始めてください。",
                },
                {
                  q: "商品名にキーワードを詰め込めば上位に出ますか？",
                  a: "おすすめしません。同じ語の繰り返しや無関係なキーワードの羅列は、読みにくくなって転換率を下げるうえ、楽天のガイドラインで制限される場合があります。検索順位は転換率とも連動するため、詰め込みは逆効果になりやすいです。お客様が実際に使う語を、自然に読める範囲で過不足なく入れるのが基本です。",
                },
                {
                  q: "楽天SEOの効果はどれくらいで出ますか？",
                  a: "効果が出るまでの期間は商品・ジャンル・競合状況によって変わるため、一律には言えません。商品名や属性の修正は反映までに時間がかかることがあり、転換率や販売実績による順位の底上げはさらに継続的な積み上げが必要です。短期で結果を断定せず、検索順位とアクセス・転換率を時系列で記録しながら改善を続けることをおすすめします。",
                },
                {
                  q: "楽天内検索の仕様はどこで確認すればいいですか？",
                  a: "楽天内検索のアルゴリズムは公開されている範囲が限られており、仕様は変わることがあります。商品名の文字数ルールや禁止事項、ジャンル・属性の設定方法などはRMS（店舗運営システム）のお知らせやガイドラインで最新情報を確認してください。本記事の手順も、最終的にはRMSの最新仕様に合わせて実行することをおすすめします。",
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
              楽天SEOで上位に出すための鉄則は、<strong className="text-navy-900">「検索語に合致させ、買われる状態をつくる」</strong>こと。①商品名のキーワード設計→②ジャンル・タグ・属性の最適化→③転換率の底上げ、の順に手を入れ、④のNG施策を避ければ、小手先に頼らず安定して積み上がります。まずは主力商品1点で、チェックリストを上から潰すところから始めてください。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "仕組み",
                    value: "楽天SEOは検索語との合致×選ばれている状態（転換率）",
                  },
                  {
                    label: "①商品名",
                    value: "実際に検索される語を前半に、自然に読める範囲で入れる",
                  },
                  {
                    label: "②ジャンル・属性",
                    value: "正しいジャンルに置き、属性・タグの空欄を埋める",
                  },
                  {
                    label: "③転換率",
                    value: "画像・ページ・在庫を磨いて買われる状態にする",
                  },
                  {
                    label: "④NG",
                    value: "詰め込み・無関係語・実態と違う登録は逆効果",
                  },
                  {
                    label: "進め方",
                    value: "主力1商品でチェックリストを潰し、横展開する",
                  },
                ].map((item) => (
                  <div key={item.label} className="bg-white rounded-lg p-4 border border-gray-100">
                    <p className="text-xs text-accent font-bold mb-1">{item.label}</p>
                    <p className="text-sm text-gray-700">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-gray-700 leading-relaxed mt-8">
              自店だけで検索順位が動かない、どこから直せばいいか優先順位が決められない、という場合は、現状の数字をもとに切り分けからご一緒できます。お気軽に<Link href="/contact" className="text-accent font-medium underline">無料相談</Link>からご連絡ください。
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
                  slug: "rakuten-traffic-no-sales",
                  title: "楽天でアクセスはあるのに売れない原因｜転換率(CVR)が上がらない時に見直す4つの壁",
                },
                {
                  slug: "rakuten-sales-improvement-guide",
                  title: "楽天の売上を上げる方法【総合ガイド】｜アクセス×転換率×客単価×リピートで考える売上の上げ方",
                },
                {
                  slug: "rakuten-rpp-roas-improvement",
                  title: "楽天RPP広告の費用対効果（ROAS）を上げる実践手順｜入札・キーワード・ページの直し方",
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
