import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "楽天運営代行に「丸投げ」して失敗する典型パターンと回避法｜発注前チェックリスト付き",
  description:
    "楽天運営代行に丸投げして失敗する典型パターンを解説。成果定義が曖昧・レポートが作業報告・ノウハウが残らない・担当者の質が見えない・合わない業者と長期契約という5つの失敗を、見分けるサインと回避アクションの対で整理。発注前チェックリストと契約後の関わり方までまとめます。",
  keywords: [
    "楽天 運営代行 失敗",
    "EC 運営代行 失敗",
    "楽天 運営代行 丸投げ",
    "楽天 運営代行 選び方",
    "EC 運営代行 注意点",
    "楽天 運営代行 ノウハウ",
  ],
  openGraph: {
    title: "楽天運営代行に「丸投げ」して失敗する典型パターンと回避法｜発注前チェックリスト付き",
    description:
      "楽天運営代行に丸投げして失敗する典型パターンを、見分けるサインと回避アクションの対で解説。発注前チェックリスト、契約後にやるべき関わり方、当社が見てきた「うまくいく発注」の勘所までまとめます。",
    type: "article",
    publishedTime: "2026-04-29",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "楽天運営代行に「丸投げ」して失敗する典型パターンと回避法｜発注前チェックリスト付き",
  datePublished: "2026-04-29",
  dateModified: "2026-04-29",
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
    "楽天運営代行に丸投げして失敗する典型パターンを解説。成果定義が曖昧・レポートが作業報告・ノウハウが残らない・担当者の質が見えない・合わない業者と長期契約という5つの失敗を、見分けるサインと回避アクションの対で整理。発注前チェックリストと契約後の関わり方までまとめます。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/rakuten-agency-marunage-failure",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "楽天運営代行に丸投げすると、なぜ失敗しやすいのですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "丸投げが失敗しやすいのは、成果の定義・進捗の見える化・ノウハウの蓄積という3つを自店側が手放してしまうからです。任せること自体は問題ではなく、「何を任せ、何を自社で握るか」を決めずに全部預けると、成果が出ているかを判断できない状態に陥りやすくなります。",
      },
    },
    {
      "@type": "Question",
      name: "運営代行のレポートが「作業報告」だけです。これは問題ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "更新件数や対応件数だけが並び、アクセス・転換率・売上といった成果指標と、次に何をするかの仮説が書かれていないレポートは、成果につながりにくいサインです。作業量ではなく、どの数字を狙い、結果どう動いたかを説明できる体制かを発注前に確認してください。",
      },
    },
    {
      "@type": "Question",
      name: "運営代行に任せても、自社にノウハウは残らないのでしょうか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "契約の設計しだいで変わります。施策の意図や判断の根拠が共有されず、設定や手順がブラックボックスのまま進むと、解約した瞬間に運用が止まり、ノウハウは残りません。逆に、判断の理由を言語化して共有してもらう関わり方にすれば、任せながら社内に知見を蓄積できます。",
      },
    },
    {
      "@type": "Question",
      name: "担当者の質が見えないまま契約して大丈夫でしょうか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "契約前に会うのは営業担当で、実際に運用するのは別の担当者というケースは少なくありません。実務を担当する人が誰で、どの程度の経験を持ち、どんな頻度でやり取りするのかが不透明なまま進めると、期待とのズレが起きやすくなります。実担当者との面談を発注前に依頼することをおすすめします。",
      },
    },
    {
      "@type": "Question",
      name: "合わないと感じた運営代行を、すぐに見直すことはできますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "契約条件しだいです。長期の縛りや高い解約条件が設定されていると、合わないと分かっても動けず、損失が膨らみます。発注前に契約期間・解約条件・成果が出ない場合の見直し方法を確認し、短い期間で一度成果を確かめられる設計にしておくと、合わない業者と長く付き合うリスクを抑えられます。",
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
              運営代行・発注の考え方
            </span>
            <time dateTime="2026-04-29" className="text-gray-400">
              2026.04.29
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            楽天運営代行に「丸投げ」して失敗する典型パターンと、
            <br className="hidden md:inline" />
            その回避法｜発注前チェックリスト付き
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            楽天運営代行で失敗する店舗に共通するのは、業者選びそのものよりも、<strong className="text-navy-900">「丸投げ」という任せ方</strong>にあります。委託すること自体は悪くありません。問題は、成果の定義・進捗の見える化・ノウハウの蓄積まで手放し、「全部やってもらえる」と思い込んで関わりをやめてしまうことです。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            本記事では、丸投げで失敗が起きる構造を整理したうえで、<strong className="text-navy-900">典型的な失敗パターン5つを「見分けるサイン」と「回避アクション」の対で</strong>解説します。さらに発注前チェックリスト、契約後にやるべき関わり方、当社が現場で見てきた「うまくいく発注」の勘所までまとめます。
          </p>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#structure" className="hover:text-accent transition-colors">1. 丸投げ代行で失敗が起きる構造</a></li>
              <li><a href="#patterns" className="hover:text-accent transition-colors">2. 典型的な失敗パターン5つ（サインと回避法）</a></li>
              <li><a href="#checklist" className="hover:text-accent transition-colors">3. 失敗を防ぐ発注前チェックリスト</a></li>
              <li><a href="#after" className="hover:text-accent transition-colors">4. 契約後にやるべきこと（任せきりにしない関わり方）</a></li>
              <li><a href="#our-view" className="hover:text-accent transition-colors">5. 当社が見てきた「うまくいく発注」の勘所</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">6. よくある質問（FAQ）</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">7. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="structure" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. 丸投げ代行で失敗が起きる構造
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論から言うと、丸投げの失敗は<strong className="text-navy-900">「成果の定義」「進捗の見える化」「ノウハウの蓄積」という3つを自店側が手放したとき</strong>に起こります。委託したこと自体ではなく、握るべきものまで一緒に手放したことが原因です。
            </p>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-navy-900">丸投げの失敗 ＝ 成果の定義を手放す ＋ 進捗が見えない ＋ ノウハウが残らない</strong>
              </p>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              「全部やってもらえる」という期待は心地よいものです。しかし成果の基準を決めずに任せると、出てきた作業が成果につながっているかを自店で判断できません。判断できなければ、改善の指示も解約の判断もできず、ただ費用だけが続きます。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              第一原理に立ち返ると、店舗が本当に解きたいのは「売上を伸ばす」ことであって「作業を手放す」ことではありません。だからこそ、<strong className="text-navy-900">何を任せ、何を自社で握り続けるかを最初に決める</strong>ことが、丸投げと「上手な委託」を分ける分岐点になります。
            </p>
            <p className="text-gray-700 leading-relaxed">
              なお、運営代行にはタイプがあり、向き不向きも分かれます。タイプ別の違いと選び方は<Link href="/blog/rakuten-ec-agency-comparison" className="text-accent font-medium underline">楽天・EC運営代行の比較と選び方</Link>もあわせてご覧ください。
            </p>
          </section>

          {/* Section 2 */}
          <section id="patterns" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. 典型的な失敗パターン5つ（サインと回避法）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、丸投げの失敗は次の5パターンにほぼ集約されます。ここでは各パターンを<strong className="text-navy-900">「見分けるサイン」と「回避アクション」の対</strong>で整理します。サインに当てはまったら、対の回避アクションを実行してください。
            </p>

            <div className="overflow-x-auto mb-10">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">失敗パターン</th>
                    <th className="px-4 py-3 text-left font-medium">見分けるサイン</th>
                    <th className="px-4 py-3 text-left font-medium">回避アクション</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["1. 成果定義が曖昧", "提案に「何をどこまで」の目標がない", "成果指標と目安を契約前に文書で合意する"],
                    ["2. レポートが作業報告", "件数だけで成果数字と次の打ち手がない", "成果指標と次アクションを含む様式を指定する"],
                    ["3. ノウハウが残らない", "設定や判断の理由が共有されない", "判断の根拠と手順の共有を依頼内容に入れる"],
                    ["4. 担当者の質が見えない", "実務担当者と話せないまま契約に進む", "発注前に実担当者と面談し経験を確認する"],
                    ["5. 合わない業者と長期契約", "長い縛り・高い解約条件がある", "短期で一度成果を確かめられる条件にする"],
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

            <h3 className="text-lg font-bold text-navy-900 mb-4">パターン1：成果の定義が曖昧なまま始める</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              何をもって成功とするかを決めずに始めると、半年経っても「進んでいるのか分からない」状態になります。これがすべての失敗の土台です。
            </p>
            <div className="bg-gray-50 rounded-lg p-5 mb-3">
              <p className="text-sm text-navy-900 font-bold mb-1">見分けるサイン</p>
              <p className="text-sm text-gray-700 leading-relaxed">提案書に「アクセスを増やす」「ページを改善する」といった作業は書いてあるが、どの数字を・いつまでに・どこまで動かすかの目標が書かれていない。</p>
            </div>
            <div className="bg-accent/5 border-l-4 border-accent p-5 rounded-r-lg mb-8">
              <p className="text-sm text-navy-900 font-bold mb-1">回避アクション</p>
              <p className="text-sm text-gray-700 leading-relaxed">追う成果指標（アクセス・転換率・売上など）と、その目安・確認時期を契約前に文書で合意する。数値の保証ではなく「何を目指し、どう確認するか」を共有することが目的です。</p>
            </div>

            <h3 className="text-lg font-bold text-navy-900 mb-4">パターン2：レポートが「作業報告」で終わっている</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              更新件数や対応件数だけが並ぶレポートは、成果ではなく作業量の報告です。これでは成果が出ているか判断できません。
            </p>
            <div className="bg-gray-50 rounded-lg p-5 mb-3">
              <p className="text-sm text-navy-900 font-bold mb-1">見分けるサイン</p>
              <p className="text-sm text-gray-700 leading-relaxed">レポートに「◯件更新しました」「◯件対応しました」は載るが、アクセスや転換率がどう動いたか、次に何を狙うかの仮説が書かれていない。</p>
            </div>
            <div className="bg-accent/5 border-l-4 border-accent p-5 rounded-r-lg mb-8">
              <p className="text-sm text-navy-900 font-bold mb-1">回避アクション</p>
              <p className="text-sm text-gray-700 leading-relaxed">「成果指標の推移」と「次に打つ施策の仮説」を必ず含むレポート様式を、こちらから指定する。作業量ではなく成果と次の一手を説明できる体制かを確認します。数値の見方は<Link href="/blog/rakuten-ec-agency-comparison" className="text-accent font-medium underline">代行比較の記事</Link>の選定軸も参考になります。</p>
            </div>

            <h3 className="text-lg font-bold text-navy-900 mb-4">パターン3：自社にノウハウが残らない</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              判断の理由や設定がブラックボックスのまま進むと、解約した瞬間に運用が止まります。任せていた間、社内には何も積み上がりません。
            </p>
            <div className="bg-gray-50 rounded-lg p-5 mb-3">
              <p className="text-sm text-navy-900 font-bold mb-1">見分けるサイン</p>
              <p className="text-sm text-gray-700 leading-relaxed">「なぜその施策を選んだか」「どんな設定にしているか」を尋ねても具体的な説明がなく、手順や判断の根拠が共有されない。</p>
            </div>
            <div className="bg-accent/5 border-l-4 border-accent p-5 rounded-r-lg mb-8">
              <p className="text-sm text-navy-900 font-bold mb-1">回避アクション</p>
              <p className="text-sm text-gray-700 leading-relaxed">施策の意図・判断の根拠・主要な設定の共有を、依頼内容にあらかじめ含める。任せながらも知見が社内に残る関わり方にします。残し方の考え方は<Link href="/blog/rakuten-outsourcing-knowledge-retention" className="text-accent font-medium underline">外注してもノウハウを社内に残す方法</Link>で詳しく解説しています。</p>
            </div>

            <h3 className="text-lg font-bold text-navy-900 mb-4">パターン4：担当者の質が見えないまま任せる</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              契約前に会うのは営業担当、実際に動かすのは別の担当者というケースは珍しくありません。実務を担う人が見えないと、期待とのズレが起きやすくなります。
            </p>
            <div className="bg-gray-50 rounded-lg p-5 mb-3">
              <p className="text-sm text-navy-900 font-bold mb-1">見分けるサイン</p>
              <p className="text-sm text-gray-700 leading-relaxed">提案は丁寧だが、実際に運用する担当者が誰か、どんな経験を持つか、どの頻度でやり取りするかが契約前に分からない。</p>
            </div>
            <div className="bg-accent/5 border-l-4 border-accent p-5 rounded-r-lg mb-8">
              <p className="text-sm text-navy-900 font-bold mb-1">回避アクション</p>
              <p className="text-sm text-gray-700 leading-relaxed">発注前に実務担当者との面談を依頼し、経験・体制・連絡頻度を確認する。誰が運用するかが見えるだけで、任せたあとのズレは大きく減ります。</p>
            </div>

            <h3 className="text-lg font-bold text-navy-900 mb-4">パターン5：合わない業者と長期契約してしまう</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              長い契約期間や高い解約条件があると、合わないと分かっても動けません。損失が膨らむのを待つしかなくなります。
            </p>
            <div className="bg-gray-50 rounded-lg p-5 mb-3">
              <p className="text-sm text-navy-900 font-bold mb-1">見分けるサイン</p>
              <p className="text-sm text-gray-700 leading-relaxed">契約に長期の縛りがある、または途中解約のハードルが高く、成果が出ない場合の見直し方法が示されていない。</p>
            </div>
            <div className="bg-accent/5 border-l-4 border-accent p-5 rounded-r-lg">
              <p className="text-sm text-navy-900 font-bold mb-1">回避アクション</p>
              <p className="text-sm text-gray-700 leading-relaxed">契約期間・解約条件・見直し方法を発注前に確認し、まず短い期間で一度成果を確かめられる設計にする。合う・合わないを早めに判断できる状態を作ります。</p>
            </div>
          </section>

          {/* Section 3 */}
          <section id="checklist" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. 失敗を防ぐ発注前チェックリスト
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、丸投げの失敗の多くは<strong className="text-navy-900">「発注前に確認したか」だけで防げます</strong>。次のチェックリストを、契約に進む前にひとつずつ確認してください。すべてに自信を持って✓が付けられるなら、丸投げによる失敗はかなり避けられます。
            </p>

            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <p className="text-sm font-bold text-navy-900 mb-4">発注前チェックリスト</p>
              <ul className="space-y-3">
                {[
                  "追う成果指標と、その目安・確認時期が文書で合意できているか",
                  "レポートに成果数字と次の施策仮説が含まれる様式になっているか",
                  "施策の意図・判断の根拠・主要な設定を共有してもらえるか",
                  "実際に運用する担当者と発注前に話せたか（経験・体制・連絡頻度）",
                  "契約期間・解約条件・見直し方法を確認したか",
                  "短い期間でまず一度、成果を確かめられる設計になっているか",
                  "成果保証や「必ず上がる」といった断定的な表現に頼っていないか",
                  "自社で握り続ける範囲（何を任せ、何を任せないか）を決めたか",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-accent font-bold shrink-0">☐</span>
                    <span className="text-sm text-gray-700 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                ✓が付かない項目があるなら、その点を発注前に質問してください。質問にきちんと答えられる業者かどうか自体が、<strong className="text-navy-900">任せたあとの付き合いやすさを映す鏡</strong>になります。
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section id="after" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4. 契約後にやるべきこと（任せきりにしない関わり方）
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、契約後の鉄則は<strong className="text-navy-900">「任せても、手放さない」</strong>です。実務は委託しても、成果の確認とノウハウの吸収は自社で握り続けます。次の3つを習慣にしてください。
            </p>

            {[
              {
                num: "1",
                title: "成果指標を自分の目でも確認する",
                body: "レポートを受け取るだけでなく、合意した成果指標を自店でも定点で確認します。業者の報告と自分の認識を突き合わせることで、ズレや停滞に早く気づけます。",
              },
              {
                num: "2",
                title: "「なぜそうしたか」を毎回聞く",
                body: "施策の結果だけでなく、判断の理由を尋ねる習慣を持ちます。理由を言語化してもらうことで、社内にノウハウが蓄積され、将来の内製化や業者の乗り換えにも備えられます。",
              },
              {
                num: "3",
                title: "短い周期で「続けるか」を見直す",
                body: "合意した確認時期ごとに、成果と関わり方を振り返ります。順調なら任せる範囲を広げ、停滞しているなら原因を一緒に整理する。任せきりにせず、定期的に判断する場を持つことが大切です。",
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
                この3つを続けるだけで、「丸投げ」は「上手な委託」に変わります。実務の負担は減らしつつ、判断とノウハウは社内に残る。最終的に内製へ戻す選択肢も持てるようになります（<Link href="/blog/rakuten-ai-insourcing" className="text-accent font-medium underline">AIを使った運営の内製化</Link>もあわせてご覧ください）。
              </p>
            </div>
          </section>

          {/* Section 5 / Original */}
          <section id="our-view" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. 当社が見てきた「うまくいく発注」の勘所
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここからは一般論ではなく、当社が楽天運営の支援現場で実際に見てきた、<strong className="text-navy-900">「うまくいく発注」と「うまくいかない発注」を分ける勘所</strong>です。数値ではなく、現場で繰り返し感じてきた定性的な傾向としてお伝えします。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              端的に言うと、うまくいく店舗ほど<strong className="text-navy-900">「全部やってもらう」ではなく「一緒にやる」というスタンス</strong>で発注しています。任せる範囲を明確にしながらも、成果の確認と判断の理由には必ず関わり続けている、というのが共通点です。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">現場で感じてきた3つの勘所</h3>
            {[
              {
                num: "1",
                title: "最初の質問の質に、その後がにじむ",
                body: "発注前に「成果はどう確認しますか」「担当者と話せますか」と踏み込んで質問する店舗は、契約後も主体的に関わり、結果として成果が出やすい傾向があります。最初の質問の質は、その後の関わり方を映します。",
              },
              {
                num: "2",
                title: "「理由を聞く」店舗ほど知見が残る",
                body: "結果だけでなく判断の理由を毎回聞く店舗は、任せながらも社内にノウハウが積み上がっていきます。逆に報告を受け取るだけの店舗は、解約時に運用が止まりやすい。同じ業者に任せても、関わり方で残るものが変わります。",
              },
              {
                num: "3",
                title: "「小さく試す」発注が後悔を減らす",
                body: "いきなり全部を長期で任せるより、範囲を絞ってまず試し、合うと確認してから広げる店舗のほうが、合わない業者と長く付き合う後悔が少ない傾向です。発注は一度きりの決断ではなく、段階を踏める設計にしておくほど安全です。",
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
              当社はこの考え方から、<strong className="text-navy-900">「任せながらノウハウは店舗に残す」関わり方</strong>を基本にしています。実務はお引き受けしつつ、判断の理由は必ず共有し、最終的にはお客様が自走できる状態を目指す。丸投げの逆を、最初から設計に組み込んでいます。
            </p>

            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                ※ここで紹介しているのは現場で繰り返し見てきた定性的な傾向であり、特定の店舗の固有情報や成果保証ではありません。実際の進め方は店舗ごとの状況に合わせます。具体的な進め方は<Link href="/cases" className="text-accent font-medium underline">導入事例</Link>もご覧ください。発注の相談は<Link href="/contact" className="text-accent font-medium underline">無料相談</Link>からお気軽にどうぞ。
              </p>
            </div>
          </section>

          {/* Section 6 / FAQ */}
          <section id="faq" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. よくある質問（FAQ）
            </h2>

            <div className="space-y-4">
              {[
                {
                  q: "楽天運営代行に丸投げすると、なぜ失敗しやすいのですか？",
                  a: "丸投げが失敗しやすいのは、成果の定義・進捗の見える化・ノウハウの蓄積という3つを自店側が手放してしまうからです。任せること自体は問題ではなく、「何を任せ、何を自社で握るか」を決めずに全部預けると、成果が出ているかを判断できない状態に陥りやすくなります。",
                },
                {
                  q: "運営代行のレポートが「作業報告」だけです。これは問題ですか？",
                  a: "更新件数や対応件数だけが並び、アクセス・転換率・売上といった成果指標と、次に何をするかの仮説が書かれていないレポートは、成果につながりにくいサインです。作業量ではなく、どの数字を狙い、結果どう動いたかを説明できる体制かを発注前に確認してください。",
                },
                {
                  q: "運営代行に任せても、自社にノウハウは残らないのでしょうか？",
                  a: "契約の設計しだいで変わります。施策の意図や判断の根拠が共有されず、設定や手順がブラックボックスのまま進むと、解約した瞬間に運用が止まり、ノウハウは残りません。逆に、判断の理由を言語化して共有してもらう関わり方にすれば、任せながら社内に知見を蓄積できます。",
                },
                {
                  q: "担当者の質が見えないまま契約して大丈夫でしょうか？",
                  a: "契約前に会うのは営業担当で、実際に運用するのは別の担当者というケースは少なくありません。実務を担当する人が誰で、どの程度の経験を持ち、どんな頻度でやり取りするのかが不透明なまま進めると、期待とのズレが起きやすくなります。実担当者との面談を発注前に依頼することをおすすめします。",
                },
                {
                  q: "合わないと感じた運営代行を、すぐに見直すことはできますか？",
                  a: "契約条件しだいです。長期の縛りや高い解約条件が設定されていると、合わないと分かっても動けず、損失が膨らみます。発注前に契約期間・解約条件・成果が出ない場合の見直し方法を確認し、短い期間で一度成果を確かめられる設計にしておくと、合わない業者と長く付き合うリスクを抑えられます。",
                },
              ].map((item, i) => (
                <div key={i} className="border border-gray-200 rounded-lg p-5">
                  <p className="text-sm text-navy-900 font-bold mb-2">Q. {item.q}</p>
                  <p className="text-sm text-gray-700 leading-relaxed">A. {item.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 7 / Summary */}
          <section id="summary" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. まとめ
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              楽天運営代行で失敗しない鍵は、<strong className="text-navy-900">「任せても、手放さない」</strong>に尽きます。丸投げの失敗は、成果の定義・進捗の見える化・ノウハウの蓄積まで一緒に手放したときに起こります。本記事の5つの失敗パターンを「見分けるサイン」で察知し、対になった「回避アクション」を実行し、発注前チェックリストで取りこぼしを防ぐ。契約後も成果の確認と理由の確認を続ければ、丸投げは「上手な委託」に変わります。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "失敗の構造",
                    value: "成果定義・見える化・ノウハウを一緒に手放すと失敗する",
                  },
                  {
                    label: "失敗パターン",
                    value: "成果定義が曖昧・作業報告レポート・ノウハウが残らない・担当者が見えない・合わない長期契約",
                  },
                  {
                    label: "見分け方",
                    value: "各パターンを「サイン」で察知し対の「回避アクション」で防ぐ",
                  },
                  {
                    label: "発注前",
                    value: "チェックリストで成果指標・レポート様式・担当者・契約条件を確認",
                  },
                  {
                    label: "契約後",
                    value: "成果確認・理由確認・短周期の見直しで任せきりにしない",
                  },
                  {
                    label: "うまくいく勘所",
                    value: "「全部やってもらう」ではなく「一緒にやる」発注",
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
                  slug: "rakuten-ec-agency-comparison",
                  title: "楽天・EC運営代行の比較と選び方｜タイプ別の違いと失敗しない選定軸",
                },
                {
                  slug: "rakuten-outsourcing-knowledge-retention",
                  title: "EC運営を外注してもノウハウを社内に残す方法｜ブラックボックス化を防ぐ",
                },
                {
                  slug: "rakuten-ai-insourcing",
                  title: "楽天運営をAIで内製化する方法｜外注に頼りきらない体制のつくり方",
                },
                {
                  slug: "rakuten-sales-drop-causes",
                  title: "楽天で売上が急に下がった原因の特定手順｜まず見る順番と切り分けチェックフロー",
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
