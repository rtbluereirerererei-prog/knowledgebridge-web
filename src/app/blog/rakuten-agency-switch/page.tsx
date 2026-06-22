import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "楽天の運営代行を乗り換えるべきか｜判断のサインと、失敗しない移行の進め方",
  description:
    "今の楽天運営代行を乗り換えるべきか迷っている方へ。乗り換えを考えるべきサイン、乗り換え前に必ず確認すること（契約・引き継ぎ・データ・アカウント権限）、失敗しない移行手順、我慢して続けるコストまで、楽天運営支援の現場目線で整理します。",
  keywords: [
    "楽天 運営代行 乗り換え",
    "運営代行 変更 タイミング",
    "楽天 代行 切り替え",
    "EC 運営代行 乗り換え",
    "運営代行 引き継ぎ",
  ],
  openGraph: {
    title: "楽天の運営代行を乗り換えるべきか｜判断のサインと、失敗しない移行の進め方",
    description:
      "今の楽天運営代行を乗り換えるべきか迷っている方へ。乗り換えを考えるサイン、乗り換え前に確認すること、失敗しない移行手順、我慢して続けるコストまで、現場目線で整理します。",
    type: "article",
    publishedTime: "2026-05-15",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://knowledge-bridge.co.jp/blog/rakuten-agency-switch",
  headline:
    "楽天の運営代行を乗り換えるべきか｜判断のサインと、失敗しない移行の進め方",
  datePublished: "2026-05-15",
  dateModified: "2026-05-15",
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
    "今の楽天運営代行を乗り換えるべきか迷っている方へ。乗り換えを考えるべきサイン、乗り換え前に必ず確認すること（契約・引き継ぎ・データ・アカウント権限）、失敗しない移行手順、我慢して続けるコストまで、楽天運営支援の現場目線で整理します。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://knowledge-bridge.co.jp/blog/rakuten-agency-switch",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "楽天の運営代行は、どんなときに乗り換えを考えるべきですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "成果が出ていない、社内にノウハウが残らない、連絡や対応が遅い、値上げの根拠が説明されない、といったサインが重なってきたら検討のタイミングです。1つだけなら様子見でも構いませんが、複数が同時に当てはまり、改善を依頼しても変わらない場合は、乗り換えを前向きに検討する価値があります。まずは現状を具体的なサインで棚卸しすることをおすすめします。",
      },
    },
    {
      "@type": "Question",
      name: "乗り換える前に、最低限どこを確認しておけばいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "契約（最低契約期間・解約の予告期間・違約金の有無）、引き継ぎ範囲（運用ルールや過去の施策履歴を渡してもらえるか）、データ（RMSのデータや作成物の所有権）、アカウント権限（RMSの管理権限が自社にあるか）の4点は、乗り換えを決める前に必ず確認してください。ここを確認せずに動くと、移行の途中で店舗が止まるリスクがあります。",
      },
    },
    {
      "@type": "Question",
      name: "乗り換えで店舗が止まったり、売上が落ちたりしませんか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "準備の順番を守れば、店舗を止めずに移行できます。重要なのは「現代行を切る前に、次の体制を固めておく」ことです。先に解約してから次を探すと空白期間が生まれ、広告やイベントが止まりやすくなります。アカウント権限の確保、データの引き継ぎ、繁忙期やイベントを避けたタイミング設定を先に整えるほど、移行のリスクは小さくなります。",
      },
    },
    {
      "@type": "Question",
      name: "成果が出ていないのに、なんとなく続けてしまっています。問題ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "「我慢して続けるコスト」を見落としている可能性があります。毎月の費用だけでなく、本来取れたはずの売上の機会損失、社内にノウハウが溜まらない時間の損失も実質的なコストです。費用に見合う成果が出ているか、ノウハウが自社に残っているかを基準に、続ける・乗り換えるを冷静に判断することをおすすめします。",
      },
    },
    {
      "@type": "Question",
      name: "乗り換え先は、どう選べばいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "今の代行に感じている不満の裏返しを選定軸にするのが近道です。成果が出なかったなら実績と判断の根拠を、ノウハウが残らなかったなら社内に知見が残る進め方を、対応が遅かったなら連絡体制を重視します。代行タイプの違いや費用相場、選び方の詳細は、運営代行の比較記事と費用の記事で整理していますので、あわせてご覧ください。",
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
              代行・体制
            </span>
            <time dateTime="2026-05-15" className="text-gray-400">
              2026.05.15
            </time>
          </div>
          <h1 className="mt-6 text-2xl md:text-3xl font-bold leading-tight">
            楽天の運営代行を乗り換えるべきか｜
            <br className="hidden md:inline" />
            判断のサインと、失敗しない移行の進め方
          </h1>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4">

          {/* Lead */}
          <p className="text-gray-700 leading-relaxed mb-6">
            今の楽天運営代行に不満はあるけれど、乗り換えるべきか踏み切れない――結論から言うと、判断軸はシンプルです。<strong className="text-navy-900">「成果」「ノウハウが残るか」「対応の速さ」「費用の妥当性」の4つで現状を棚卸しし、複数が崩れていて改善も見込めないなら、乗り換えを前向きに検討する</strong>のが正しい判断です。
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            本記事では、<strong className="text-navy-900">乗り換えを考えるべきサイン、乗り換え前に必ず確認すること、店舗を止めない移行手順、そして「我慢して続けるコスト」</strong>までを、楽天運営支援の現場目線で整理します。なお「どの代行を選ぶか」「費用はどれくらいか」の詳細は、それぞれ別記事へご案内します。本記事は<strong className="text-navy-900">「今の代行を乗り換えるべきかの判断と、移行の進め方」</strong>に絞ります。
          </p>

          {/* What you'll learn box */}
          <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">この記事でわかること</p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>・乗り換えを考えるべき4つのサイン（成果・ノウハウ・対応・費用）</li>
              <li>・乗り換え前に必ず確認すること（契約・引き継ぎ・データ・権限）</li>
              <li>・店舗を止めずに移行する具体的な手順</li>
              <li>・「我慢して続ける」ことの本当のコスト</li>
              <li>・今日できるチェックリストと、乗り換え先選びの要点</li>
            </ul>
          </div>

          {/* TOC */}
          <nav className="bg-gray-50 rounded-xl p-6 mb-12">
            <p className="text-sm font-bold text-navy-900 mb-3">目次</p>
            <ol className="space-y-2 text-sm text-gray-600">
              <li><a href="#signs" className="hover:text-accent transition-colors">1. 乗り換えを考えるべきサイン</a></li>
              <li><a href="#before" className="hover:text-accent transition-colors">2. 乗り換え前に必ず確認すること</a></li>
              <li><a href="#steps" className="hover:text-accent transition-colors">3. 乗り換えで失敗しない移行手順</a></li>
              <li><a href="#cost" className="hover:text-accent transition-colors">4.「我慢して続ける」コスト</a></li>
              <li><a href="#choose" className="hover:text-accent transition-colors">5. 乗り換え先の選び方の要点</a></li>
              <li><a href="#today" className="hover:text-accent transition-colors">6. 今日できるチェック</a></li>
              <li><a href="#know-how" className="hover:text-accent transition-colors">7. 当社が乗り換え支援で大切にすること</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">8. よくある質問（FAQ）</a></li>
              <li><a href="#summary" className="hover:text-accent transition-colors">9. まとめ</a></li>
            </ol>
          </nav>

          {/* Section 1 */}
          <section id="signs" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              1. 乗り換えを考えるべきサイン
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、乗り換えを考えるべきサインは<strong className="text-navy-900">「成果が出ない」「ノウハウが残らない」「連絡が遅い」「値上げの根拠が説明されない」</strong>の4つです。1つだけなら様子見でも構いませんが、複数が同時に当てはまり、改善を依頼しても変わらないなら、検討すべきタイミングです。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">サイン1：成果が出ていない</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              一定期間を任せても売上やアクセス、転換率が動かず、しかも<strong className="text-navy-900">「なぜ伸びないのか／次に何をするのか」が説明されない</strong>状態は、最も分かりやすいサインです。成果には波がありますが、判断の根拠を示せないのは、運用の設計そのものに問題があるサインのことが多いです。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">サイン2：社内にノウハウが残らない</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              何をどう変えたのかが共有されず、<strong className="text-navy-900">代行に任せた期間が長いほど自社が何も分からなくなっていく</strong>のは危険なサインです。これは「丸投げ」が生む典型的な状態で、いざ乗り換えようとしても引き継げる情報が手元にない、という事態を招きます。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">サイン3：連絡・対応が遅い</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              質問の返答が遅い、イベント前の準備が間に合わない、トラブル時の初動が鈍い――楽天はイベントの波が速いため、<strong className="text-navy-900">対応の遅さはそのまま機会損失</strong>になります。スピードが合わない相手とは、運用そのものがかみ合いません。
            </p>

            <h3 className="text-lg font-bold text-navy-900 mb-4">サイン4：値上げの根拠が説明されない</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              費用が上がること自体が悪いわけではありません。問題は<strong className="text-navy-900">「何が増えてその金額になるのか」が説明されない</strong>ことです。成果に見合わない値上げや、内訳の不透明な請求は、費用対効果を見直すサインです。
            </p>

            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                判断のコツは<strong className="text-navy-900">「サインの数」と「改善依頼への反応」</strong>です。1つなら相談で解決することもあります。複数が重なり、改善をお願いしても変わらないなら、乗り換えの検討に進む段階です。
              </p>
            </div>
          </section>

          {/* Section 2 */}
          <section id="before" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              2. 乗り換え前に必ず確認すること
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、乗り換えを決める前に<strong className="text-navy-900">「契約」「引き継ぎ」「データ」「アカウント権限」の4点を必ず確認</strong>してください。ここを確認せずに動くと、移行の途中で店舗が止まったり、必要な情報が手元に残らなかったりするリスクがあります。
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border border-gray-200">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-4 py-3 text-left font-medium">確認する対象</th>
                    <th className="px-4 py-3 text-left font-medium">何を確認するか</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["契約", "最低契約期間・解約の予告期間・違約金の有無を契約書で確認する"],
                    ["引き継ぎ", "運用ルール・施策履歴・作成物（ページ等）を渡してもらえるか"],
                    ["データ", "RMSの各種データや分析資料、作成物の所有権が自社にあるか"],
                    ["アカウント権限", "RMSの管理者権限が自社にあり、いつでも自社で操作できる状態か"],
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
              特に見落とされやすいのが<strong className="text-navy-900">アカウント権限</strong>です。RMSの管理権限が代行側にしかない状態だと、解約と同時に自社で操作できなくなる恐れがあります。管理者権限は自社が握っているか、引き継ぎ時に確実に戻るかを、最初に確かめてください。
            </p>
            <p className="text-gray-700 leading-relaxed">
              また、過去の施策履歴やデータが手元に残っていないと、乗り換え先もゼロから状況把握を始めることになり、立ち上がりが遅れます。<strong className="text-navy-900">「何を渡してもらえるか」を解約前に書面で確認しておく</strong>ことが、スムーズな移行の前提になります。
            </p>
          </section>

          {/* Section 3 */}
          <section id="steps" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              3. 乗り換えで失敗しない移行手順
            </h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              結論として、乗り換えで失敗しない最大のコツは<strong className="text-navy-900">「現代行を切る前に、次の体制を固めておく」</strong>ことです。先に解約してから次を探すと空白期間が生まれ、広告やイベントが止まります。次の順番で進めると、店舗を止めずに移行できます。
            </p>

            {[
              {
                num: "1",
                title: "現状を棚卸しし、不満を言語化する",
                body: "まず「成果・ノウハウ・対応・費用」のどこに不満があるかを書き出します。これが乗り換え先の選定軸になります。漠然と『なんとなく不満』のままだと、同じ失敗を繰り返しやすくなります。",
              },
              {
                num: "2",
                title: "契約・データ・権限を確認する",
                body: "前章の4点（契約条件・引き継ぎ範囲・データの所有権・アカウント権限）を確認します。解約の予告期間や違約金は、移行スケジュール全体を左右するため、最初に押さえます。",
              },
              {
                num: "3",
                title: "乗り換え先を決め、引き継ぎ範囲をすり合わせる",
                body: "解約を伝える前に、次の体制を決めます。新しい依頼先と「何を・いつまでに・どう引き継ぐか」をすり合わせ、現代行から渡してもらう資料リストも作っておきます。",
              },
              {
                num: "4",
                title: "繁忙期・イベントを避けて切り替える",
                body: "スーパーセールやマラソンなど、売上の山と重なる時期の切り替えは避けます。比較的落ち着いた時期に移行日を置くと、万一の混乱があっても影響を小さく抑えられます。",
              },
              {
                num: "5",
                title: "移行後しばらくは並走で確認する",
                body: "切り替え直後は、広告・在庫・ページ・イベント設定に抜けがないかを重点的に確認します。最初の数週間を丁寧に見ておくと、見落としによる売上の落ち込みを防げます。",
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
                ポイントは<strong className="text-navy-900">「空白期間を作らない」</strong>こと。解約を先に動かすのではなく、次の体制とデータの引き継ぎを固めてから切り替える。この順番を守るだけで、移行の失敗はほとんど防げます。
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section id="cost" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              4.「我慢して続ける」コスト
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、乗り換えを迷うときに見落としがちなのが<strong className="text-navy-900">「我慢して続けることの本当のコスト」</strong>です。毎月の費用だけでなく、本来取れたはずの売上と、自社に溜まらないノウハウも、実質的なコストとして勘定する必要があります。
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              続けるかどうかを判断するとき、次の3つのコストを並べて考えてみてください。
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "毎月の委託費（成果に見合っているか）",
                "機会損失（成果が出る体制なら、本来取れたはずの売上との差）",
                "ノウハウが残らない損失（任せ続けるほど自社で判断できなくなる）",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-700 leading-relaxed mb-6">
              「乗り換えは手間がかかるから」と現状維持を選ぶ判断は理解できます。ただ、<strong className="text-navy-900">手間という一時的なコストと、合わない体制を続ける継続的なコストを天秤にかける</strong>と、見え方が変わることがあります。判断を先送りするほど、機会損失とノウハウの空白は積み上がります。
            </p>
            <p className="text-gray-700 leading-relaxed">
              逆に言えば、移行の手間は<strong className="text-navy-900">一度きり</strong>です。乗り換えで失敗しない手順（前章）を踏めば、その一時的な負担は抑えられます。「続ける／乗り換える」を、感情ではなくこの3つのコストで判断することをおすすめします。
            </p>
          </section>

          {/* Section 5 */}
          <section id="choose" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              5. 乗り換え先の選び方の要点
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、乗り換え先は<strong className="text-navy-900">「今の代行に感じている不満の裏返し」</strong>を選定軸にすると、同じ失敗を繰り返しません。不満を解消できる相手かどうかを、最優先で見ます。
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "成果が出なかった → 実績と「なぜ伸びるか」の判断根拠を説明できるか",
                "ノウハウが残らなかった → 施策と理由を共有し、自社に知見が残る進め方か",
                "対応が遅かった → 連絡体制とイベント前の動きの速さが合うか",
                "費用が不透明だった → 料金の内訳と、何にいくら使うかが説明されるか",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-accent font-bold shrink-0">✓</span>
                  <span className="text-gray-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-700 leading-relaxed mb-6">
              代行には総合型・特化型・作業代行型などのタイプがあり、得意領域も費用相場も異なります。<strong className="text-navy-900">タイプ別の違いと選び方の詳細</strong>は<Link href="/blog/rakuten-ec-agency-comparison" className="text-accent font-medium underline">楽天・EC運営代行の比較と選び方</Link>を、<strong className="text-navy-900">費用の考え方や相場</strong>は<Link href="/blog/rakuten-agency-cost-guide" className="text-accent font-medium underline">楽天運営代行の費用の考え方</Link>をご覧ください。
            </p>
            <p className="text-gray-700 leading-relaxed">
              なお「ノウハウが残らない」を根本から避けたいなら、<strong className="text-navy-900">丸投げではなく自社に知見が残る進め方</strong>を選ぶのが本質的な解決です。丸投げが招く失敗の構造は<Link href="/blog/rakuten-outsourcing-knowledge-retention" className="text-accent font-medium underline">運営代行に任せてもノウハウが残る依頼の仕方</Link>、外注費を成果で測る考え方は<Link href="/blog/rakuten-consul-roi" className="text-accent font-medium underline">楽天運営コンサルのROIの考え方</Link>もあわせて参考になります。
            </p>
          </section>

          {/* Section 6 */}
          <section id="today" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              6. 今日できるチェック
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              結論として、乗り換えを迷っているなら<strong className="text-navy-900">まず次のチェックリストで現状を棚卸し</strong>するのが、今日できる一歩です。当てはまる数が多いほど、検討を前に進める価値があります。
            </p>

            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <p className="text-sm font-bold text-navy-900 mb-4">乗り換え検討チェックリスト</p>
              <ul className="space-y-3 text-sm">
                {[
                  "一定期間任せても成果が動かず、理由も説明されない",
                  "何をどう変えたのか共有がなく、自社にノウハウが残っていない",
                  "連絡が遅く、イベント前の準備が間に合わないことがある",
                  "値上げの根拠や請求の内訳が説明されない",
                  "RMSの管理者権限が自社にない、または把握していない",
                  "改善をお願いしても、対応や姿勢が変わらない",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-accent font-bold shrink-0">☐</span>
                    <span className="text-gray-700 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              3つ以上当てはまるなら、まずは<strong className="text-navy-900">契約書で解約条件（予告期間・違約金）を確認</strong>し、<strong className="text-navy-900">RMSの管理者権限が自社にあるか</strong>をチェックしてください。この2つが分かれば、乗り換えの現実的なスケジュールが見えてきます。
            </p>

            <div className="bg-navy-900 text-white rounded-xl p-8">
              <p className="text-lg font-bold mb-3">乗り換えるべきか、自社だけでは判断しきれませんか？</p>
              <p className="text-sm text-gray-300 leading-relaxed mb-6">
                現状の棚卸しから移行の段取りまで、店舗を止めない形で一緒に整理します。乗り換えありきではなく、続ける選択も含めてフラットにご相談いただけます。
              </p>
              <Link
                href="/contact"
                className="inline-block bg-accent text-white font-medium px-6 py-3 rounded-lg hover:opacity-90 transition-opacity text-sm"
              >
                無料で相談する →
              </Link>
            </div>
          </section>

          {/* Section 7 / Original */}
          <section id="know-how" className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-6 pb-3 border-b-2 border-accent">
              7. 当社が乗り換え支援で大切にすること
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              ここからは一般論ではなく、当社が乗り換え（引き継ぎ）の現場で実際に大切にしている、<strong className="text-navy-900">定性的な考え方</strong>です。乗り換えは「依頼先を替えること」が目的ではなく、「店舗の状態を良くすること」が目的だからこそ、進め方に勘所があります。
            </p>

            {[
              {
                num: "1",
                title: "まず現状を数字で受け止めてから動く",
                body: "私たちは引き継ぎ時、いきなり施策を変えません。まずアクセス・転換率・客単価・広告・リピートの現状を数字で把握し、どこが詰まっているかを切り分けます。前任の良かった点も残し、悪化させないことを最優先にします。",
              },
              {
                num: "2",
                title: "ノウハウを自社に残す前提で引き継ぐ",
                body: "私たちは「また丸投げに戻る」乗り換えを避けます。何をなぜ変えたかを共有し、判断の型が自社に残るように進めます。代行が替わっても自社が分からないまま、という状態を繰り返さないことを大切にしています。",
              },
              {
                num: "3",
                title: "立て直しは一点突破で、空白を作らない",
                body: "全部を一度に変えると現場が混乱します。私たちは最も効く一点（多くは転換率か広告配分）から手を入れ、店舗を止めないことを最優先にします。移行直後ほど、攻めるより守りを固める順番を崩しません。",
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
                ※ここで紹介しているのは当社の「考え方・進め方」であり、個別店舗の固有情報は含みません。実際の引き継ぎは店舗ごとの状況を見て行います。乗り換え・立て直しをご一緒した事例は、<Link href="/cases" className="text-accent font-medium underline">導入事例</Link>をご覧ください。
              </p>
            </div>

            {/* 実績コールアウト */}
            <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg my-8">
              <p className="font-bold text-navy-900 mb-2">支援実績から（実際の現場より）</p>
              <p className="text-gray-700 leading-relaxed mb-3">
                前年割れに陥っていたギフト系の店舗を引き継いだ際は、いきなり施策を増やすのではなく、主力ページの作り込みと広告の配分の立て直しから着手し、マイナス成長からプラス成長へ戻すことができました。別の店舗では、運用そのものを少しずつ社内とAIで回せる形に整え直し、依頼が終わっても自社にノウハウが残る体制へ移していきました。乗り換え・立て直しで私たちが優先するのは、派手な施策よりも「店舗を止めず、自社に知見を残す」ことです。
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
                  q: "楽天の運営代行は、どんなときに乗り換えを考えるべきですか？",
                  a: "成果が出ていない、社内にノウハウが残らない、連絡や対応が遅い、値上げの根拠が説明されない、といったサインが重なってきたら検討のタイミングです。1つだけなら様子見でも構いませんが、複数が同時に当てはまり、改善を依頼しても変わらない場合は、乗り換えを前向きに検討する価値があります。まずは現状を具体的なサインで棚卸しすることをおすすめします。",
                },
                {
                  q: "乗り換える前に、最低限どこを確認しておけばいいですか？",
                  a: "契約（最低契約期間・解約の予告期間・違約金の有無）、引き継ぎ範囲（運用ルールや過去の施策履歴を渡してもらえるか）、データ（RMSのデータや作成物の所有権）、アカウント権限（RMSの管理権限が自社にあるか）の4点は、乗り換えを決める前に必ず確認してください。ここを確認せずに動くと、移行の途中で店舗が止まるリスクがあります。",
                },
                {
                  q: "乗り換えで店舗が止まったり、売上が落ちたりしませんか？",
                  a: "準備の順番を守れば、店舗を止めずに移行できます。重要なのは「現代行を切る前に、次の体制を固めておく」ことです。先に解約してから次を探すと空白期間が生まれ、広告やイベントが止まりやすくなります。アカウント権限の確保、データの引き継ぎ、繁忙期やイベントを避けたタイミング設定を先に整えるほど、移行のリスクは小さくなります。",
                },
                {
                  q: "成果が出ていないのに、なんとなく続けてしまっています。問題ですか？",
                  a: "「我慢して続けるコスト」を見落としている可能性があります。毎月の費用だけでなく、本来取れたはずの売上の機会損失、社内にノウハウが溜まらない時間の損失も実質的なコストです。費用に見合う成果が出ているか、ノウハウが自社に残っているかを基準に、続ける・乗り換えるを冷静に判断することをおすすめします。",
                },
                {
                  q: "乗り換え先は、どう選べばいいですか？",
                  a: "今の代行に感じている不満の裏返しを選定軸にするのが近道です。成果が出なかったなら実績と判断の根拠を、ノウハウが残らなかったなら社内に知見が残る進め方を、対応が遅かったなら連絡体制を重視します。代行タイプの違いや費用相場、選び方の詳細は、運営代行の比較記事と費用の記事で整理していますので、あわせてご覧ください。",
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
              楽天の運営代行を乗り換えるべきかは、感情ではなく<strong className="text-navy-900">「成果・ノウハウ・対応・費用」の4つのサイン</strong>で判断します。複数が崩れ、改善も見込めないなら、検討の段階です。乗り換えると決めたら、<strong className="text-navy-900">契約・引き継ぎ・データ・権限の4点を確認し、現代行を切る前に次の体制を固める</strong>。この順番を守れば、店舗を止めずに移行できます。そして、迷うときは「我慢して続けるコスト」も天秤に乗せること。移行の手間は一度きりです。
            </p>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-base font-bold text-navy-900 mb-6">本記事のポイント</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "乗り換えのサイン",
                    value: "成果・ノウハウ・対応・費用の4つで判断する",
                  },
                  {
                    label: "決める前に確認",
                    value: "契約・引き継ぎ・データ・アカウント権限の4点",
                  },
                  {
                    label: "失敗しない順番",
                    value: "現代行を切る前に、次の体制を固める",
                  },
                  {
                    label: "タイミング",
                    value: "繁忙期・イベントを避けて切り替える",
                  },
                  {
                    label: "続けるコスト",
                    value: "費用＋機会損失＋ノウハウの空白で考える",
                  },
                  {
                    label: "乗り換え先選び",
                    value: "今の不満の裏返しを選定軸にする",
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
                  title: "楽天・EC運営代行の比較と選び方｜総合・特化・作業代行のタイプ別に正直に整理",
                },
                {
                  slug: "rakuten-agency-cost-guide",
                  title: "楽天運営代行の費用の考え方｜固定・成果報酬の相場と、費用対効果の見極め方",
                },
                {
                  slug: "rakuten-outsourcing-knowledge-retention",
                  title: "運営代行に任せてもノウハウが残る依頼の仕方｜丸投げにしない引き継ぎの型",
                },
                {
                  slug: "rakuten-consul-roi",
                  title: "楽天運営コンサルのROIの考え方｜外注費を成果で測り、続ける・やめるを判断する",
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
