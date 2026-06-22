import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const CASES_DESCRIPTION =
  "Knowledge BridgeのEC支援実績11件を公開。楽天最適化、広告運用、LP改修で売上構造を変えたリアルな成果を、課題・施策・結果の3軸で紹介。";

export const metadata: Metadata = {
  title: "実績・事例 | Knowledge Bridge",
  description: CASES_DESCRIPTION,
  openGraph: { description: CASES_DESCRIPTION },
  twitter: { description: CASES_DESCRIPTION },
};

/* ============================================================
   実績・事例ページ（/cases）
   TOPページのデザイン・トーンを踏襲。Header/Footer は layout.tsx で共通。
   構成：Hero / 事例一覧（9件・2カラム）/ CTA
   ============================================================ */

const SERIF = "'Times New Roman', 'Yu Mincho', 'Hiragino Mincho ProN', serif";

type CaseItem = {
  category: string;
  title: string;
  image?: string;
  alt?: string;
  kpis: { value: string; label: string }[];
  summary: string;
  services?: string[];
};

const cases: CaseItem[] = [
  {
    category: "調味料",
    image: "/images/cases/case01-sauce.jpg",
    alt: "調味料事業の事例",
    title: "広告費47%削減 × ROAS 366%→653%を実現した楽天最適化",
    kpis: [
      { value: "116%", label: "売上 昨年対比" },
      { value: "366→653%", label: "ROAS" },
      { value: "約47%減", label: "広告費" },
    ],
    summary:
      "楽天内での認知が競合比で低く新規獲得が低迷していた状況に対し、RPP広告のブランド指名KW集中とTDA広告の新規・既存両面配信、入口商品の確立とメルマガ増便でF2育成を強化。アフィリエイト料率引き上げで外部流入も拡大した結果、年間アクセス目標106%達成、F2売上+22.4%、めんつゆ・だしカテゴリのシェアも拡大。",
    services: [
      "戦略設計",
      "広告運用",
      "クリエイティブディレクション",
      "販促立案・実行",
      "メルマガ／LINE運用",
    ],
  },
  {
    category: "ギフト飲料",
    image: "/images/cases/case02-gift-drink.jpg",
    alt: "ギフト飲料事業の事例",
    title: "昨年対比-17%からの逆転 × TDA広告ROAS 2,500%超を記録",
    kpis: [
      { value: "-17%→+15%", label: "昨年対比" },
      { value: "2,500%超", label: "TDA広告ROAS" },
      { value: "+37件", label: "新規売上件数" },
    ],
    summary:
      "アクセス数が目標の6割台にとどまり主力LPも未整備の状況下、RPP広告を効果商品に集中投下し、クーポンアドバンスとTDA広告をイベント日に集中。主力LP改修を先行実施し他商品へ横展開、お中元×リターゲティングで勝ちパターンを確立。市場全体が前年比-13%の中、8月度で昨年対比+15%まで回復させた。",
    services: [
      "戦略設計",
      "広告運用",
      "クリエイティブディレクション",
      "LP改修",
      "メルマガ／R-Message運用",
      "販促立案・実行",
    ],
  },
  {
    category: "お酒",
    image: "/images/cases/case03-sake.jpg",
    alt: "お酒事業の事例",
    title: "薄利多売モデルを高粗利モデルへ転換し前年比134%へ",
    kpis: [
      { value: "134%", label: "昨年対比" },
      { value: "5,000万円", label: "年間売上突破" },
      { value: "受賞", label: "楽天 Shop of Area" },
    ],
    summary:
      "価格競争が激しく粗利率が極めて低い汎用品中心の構造に対し、人気商品を集客用、相性の良い高粗利商品を利益商品として編集した「選べるセット商品」を軸商品化。CVR改善と客単価上昇を同時に実現し、レビュー獲得とイベント施策の連動で検索順位も向上させた。",
  },
  {
    category: "食品 × EC未経験スタート",
    image: "/images/cases/case04-food.jpg",
    alt: "食品事業の事例",
    title: "ECゼロスタートから4ヶ月で月商100万円を突破",
    kpis: [
      { value: "100万円", label: "月商突破" },
      { value: "4ヶ月", label: "稼働期間" },
    ],
    summary:
      "EC未経験で月中の売上がほぼ存在しない状況に対し、日商3万円以上取れるカテゴリの穴場領域を特定。LP・商品ページを1stビューから信頼形成要素まで全面改善し、値上げ→クーポン手法でお得感を最大化。月中に独自イベントを設計して売上波形を作り、本格稼働4ヶ月で月商100万円を突破した。",
  },
  {
    category: "インテリアメーカー",
    image: "/images/cases/case05-interior.jpg",
    alt: "インテリア事業の事例",
    title: "ブランド価値訴求への転換でROAS 1,600→3,400へ改善",
    kpis: [
      { value: "1,600→3,400", label: "ROAS" },
      { value: "165%", label: "昨年対比" },
      { value: "1億円突破", label: "年間売上" },
    ],
    summary:
      "値引き・クーポン・ポイント倍付けといった一般的な販促がすべて規制対象となる市場で、価格訴求に依存しない販売戦略を構築。広告は「価格」ではなく「ブランド価値・安心感・権威性・比較優位性」を軸に再設計し、検索広告・DSP・ブランド広告の役割を整理した。商品ページもファーストビューでの信頼形成・比較表・レビュー導線整備まで徹底改善し、広告依存を抑えつつ転換率を大幅に改善。あらゆる値引き販促が封じられた市場で、ブランドの存在感そのものを武器に転換率を高め、年間売上1億円突破を達成した。",
  },
  {
    category: "農機具メーカー",
    image: "/images/cases/case06-agri.jpg",
    alt: "農機具事業の事例",
    title: "広告ゼロから運用を立ち上げ、年商を約3.2倍に",
    kpis: [
      { value: "約3.2倍", label: "年商 前年比" },
      { value: "+約4,000万円", label: "年商の伸び" },
      { value: "1位", label: "部品 デイリー" },
    ],
    summary:
      "草刈機・チェーンソー・噴霧器・ブロワーを扱う農機具ブランド。ブランド力はあるのに「楽天で探している潜在顧客」に届いていない状況に対し、RPP広告を新規立ち上げて一般キーワードから潜在層を獲得。効果の薄いKWを排除してCPCを再配分し、繁忙期は集中投下、季節に応じて主力商品を切替（刈払機→チェーンソー／ブロワー／噴霧器）。サムネ・LP・商品名改善でCVRを底上げし、販促でランキングを獲得、付属品セット販売とメルマガ・LINEでリピート導線を構築。広告ROAS 2,000〜3,200%台を維持したまま全12ヶ月で前年を上回り、年商を約2,000万円から約6,000万円超（+約4,000万円・前年比318%）に伸ばした。",
  },
  {
    category: "高単価シャワーヘッド",
    image: "/images/cases/case11-showerhead.png",
    alt: "高単価シャワーヘッド事業の事例",
    title: "ほぼ売上ゼロから、立ち上げ初年度で年商約700万円規模へ",
    kpis: [
      { value: "0.25%→1.72%", label: "CVR（約7倍）" },
      { value: "約16倍", label: "売上の伸び" },
      { value: "3→77件", label: "レビュー数" },
    ],
    summary:
      "市場相場1〜2万円のなか3万円超で戦う自社ブランドのシャワーヘッド。前年はほぼ売上ゼロ・レビュー3件・認知なしで、価格だけで比較され選ばれない状況だった。価格戦略を最適化し（値上げ→イベント時にクーポン・ポイントで還元）、レビュー獲得施策で3→77件、スーパーセールサーチ登録とランキング獲得で外部評価を強化。広告（RPP）も無駄キーワードを削ってCPCを約半減しながらROASを62%→478%へ改善。同一イベントのCVRを約7倍（0.25%→1.72%）に引き上げ、立ち上げ初年度で年商約700万円規模・前年比約16倍の自社ブランドへ育成した。",
  },
  {
    category: "調味料メーカー × 外部認知強化",
    image: "/images/cases/case07-seasoning-awareness.jpg",
    alt: "調味料事業の事例",
    title: "月5,000アクセスを新規獲得した外部認知戦略",
    kpis: [
      { value: "+5,000件", label: "月間アクセス" },
      { value: "150%", label: "売上 前年対比" },
    ],
    summary:
      "リピーター依存が強く事業成長の上限が見え始めていた状況に対し、楽天プレミアムパートナーへのギフティングと第三者評価（専門家・著名人）の露出を確保。商品ページにも評価を掲載してCTR・CVRを改善し、モール外の認知形成からモール内流入増へとつなげた。",
  },
  {
    category: "調味料メーカー × TDA広告改善",
    image: "/images/cases/case08-seasoning-tda.jpg",
    alt: "調味料事業の事例",
    title: "客単価3倍、ROAS 150%→520%へ改善",
    kpis: [
      { value: "1,500円→4,500円", label: "客単価" },
      { value: "150→520%", label: "ROAS" },
    ],
    summary:
      "TDA広告（ディスプレイ広告）の獲得が低単価商品に偏りROAS150%で停滞していた状況下、訴求対象を高単価ギフト商材へ転換。母の日・父の日などイベントに合わせて広告を集中投下し、CRM導線を広告→LP→リピート購入へ最適化することで、客単価3倍とROAS3.5倍の改善を同時に実現した。",
  },
  {
    category: "和菓子メーカー",
    image: "/images/cases/case09-wagashi.jpg",
    alt: "和菓子事業の事例",
    title: "予約販売戦略でCVR272%UP・ランキング1位獲得",
    kpis: [
      { value: "+272%", label: "CVR 前年比" },
      { value: "320%", label: "売上 前年同月比" },
      { value: "1位", label: "ランキング獲得" },
    ],
    summary:
      "競合にSNS・レビューで負け季節商品の需要波形を取り切れていなかった状況下、ピークの1〜1.5ヶ月前に予約販売を開始。限定性・数量訴求を強化して初速で検索順位を押し上げ、最需要期に最大露出を確保。「需要予測→早期予約→検索押し上げ→本番で刈り取り」の勝ちパターンを確立した。",
  },
  {
    category: "家電",
    image: "/images/cases/case10-appliance.jpg",
    alt: "家電事業の事例",
    title: "イベント特化型販売でSEO底上げ、昨年対比298%で推移",
    kpis: [
      { value: "298%", label: "昨年対比" },
      { value: "3ヶ月", label: "目標売上達成期間" },
      { value: "1位", label: "デイリーランキング" },
    ],
    summary:
      "通常時の販売価格を高めに設定し、イベント時のみ半額OFFで販売する「イベント特化型」の戦略を採用。イベントで意図的に売上の山を作ることでSEO評価を押し上げ、検索順位の上昇に連動して販売件数とレビューが増加。通常時にも売れ始める好循環を確立し、施策開始3ヶ月で目標売上を達成、その後も昨年対比298%で推移している。",
  },
];

export default function CasesPage() {
  return (
    <div className="bg-white text-brand-ink">
      {/* ============ HERO ============ */}
      <section className="bg-[#FAF5EC] px-6 py-[80px] md:py-[100px]">
        <div className="mx-auto max-w-[1100px] text-center">
          <span className="mb-2 inline-block text-[11px] font-bold tracking-[0.32em] text-[#C9A961]">
            CASE STUDIES
          </span>
          <div className="mx-auto mb-5 h-[2px] w-10 bg-[#C9A961]" />
          <h1 className="mb-5 text-[40px] font-black leading-[1.15] tracking-[-0.01em] text-[#1a3a6c] md:text-[56px]">
            実績・事例
          </h1>
          <p className="mx-auto max-w-[680px] text-[15px] leading-[1.85] text-[#1a3a6c] md:text-[17px]">
            数字と構造で示す、卒業できるEC支援の証跡。
          </p>
        </div>
      </section>

      {/* ============ CASES LIST ============ */}
      <section className="bg-white px-6 py-[80px] md:py-[100px]">
        <div className="mx-auto max-w-[1180px]">
          <div className="text-center">
            <span className="mb-2 inline-block text-[11px] font-bold tracking-[0.32em] text-[#C9A961]">
              OUR CASES
            </span>
            <div className="mx-auto mb-5 h-[2px] w-10 bg-[#C9A961]" />
            <h2 className="mb-4 text-[30px] font-black leading-[1.2] tracking-[-0.01em] text-[#1a3a6c] md:text-[42px]">
              支援実績
            </h2>
            <p className="mx-auto max-w-[680px] text-[14.5px] leading-[1.85] text-[#1a3a6c]/80 md:text-[16px]">
              業界・規模を問わず、構造から変える支援を行ってきました。
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {cases.map((c) => (
              <article
                key={c.title}
                className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_4px_12px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:-translate-y-1"
              >
                {/* a) サムネイル画像 + カテゴリタグ（左上に重ねる） */}
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  {c.image ? (
                    <Image
                      src={c.image}
                      alt={c.alt ?? c.category}
                      width={800}
                      height={450}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#FAF5EC] px-4 text-center text-[15px] font-bold text-white">
                      <span className="rounded-md bg-[#1a3a6c]/90 px-3 py-1.5">{c.category}</span>
                    </div>
                  )}
                  <span className="absolute left-3 top-3 inline-block rounded-md bg-[#1a3a6c]/95 px-3 py-1 text-[12px] font-bold text-white shadow-[0_2px_6px_rgba(0,0,0,0.18)]">
                    {c.category}
                  </span>
                </div>

                {/* 本文エリア */}
                <div className="flex flex-1 flex-col px-6 pt-5 pb-6 md:px-8 md:pb-8">
                {/* b) タイトル */}
                <h3 className="line-clamp-2 text-[20px] font-black leading-[1.4] text-[#1a3a6c]">
                  {c.title}
                </h3>

                {/* c) KPIハイライト */}
                <div className="mt-5 border-y-[1.5px] border-[#C9A961] py-4">
                  <div
                    className={`flex ${
                      c.kpis.length === 1 ? "justify-center" : "justify-between gap-2"
                    }`}
                  >
                    {c.kpis.map((k) => (
                      <div
                        key={k.label}
                        className={`text-center ${c.kpis.length === 1 ? "" : "flex-1"}`}
                      >
                        <div
                          className="whitespace-nowrap text-[22px] font-extrabold leading-none text-[#C9A961] md:text-[26px]"
                          style={{ fontFamily: SERIF }}
                        >
                          {k.value}
                        </div>
                        <div className="mt-1.5 text-[11px] leading-tight text-[#888]">
                          {k.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* d) 概要文 */}
                <p className="mt-4 flex-1 text-[14px] leading-[1.7] text-[#555]">
                  {c.summary}
                </p>

                {/* e) 対応業務タグ（事例1・2のみ） */}
                {c.services && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {c.services.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-[#C9A961] bg-[#FAF5EC] px-2.5 py-1 text-[12px] text-[#1a3a6c]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="bg-[#FAF5EC] px-6 py-[80px]">
        <div className="mx-auto max-w-[860px] text-center">
          <h2 className="mb-4 text-[26px] font-black leading-[1.3] tracking-[-0.01em] text-[#1a3a6c] md:text-[36px]">
            貴社のEC事業も、卒業できる構造に。
          </h2>
          <p className="mx-auto mb-8 max-w-[640px] text-[15px] leading-[1.9] text-[#1a3a6c]/85 md:text-[16px]">
            現状の構造を診断し、卒業までの最短ルートをご提案します。
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 rounded-md bg-brand-cta px-8 py-4 text-[15px] font-bold text-white shadow-[0_4px_14px_rgba(232,113,66,0.3)] transition-all hover:-translate-y-0.5 hover:bg-brand-cta-dk"
          >
            無料相談を申し込む <span className="text-lg">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
