import type { Metadata } from "next";
import Link from "next/link";

const PLANS_DESCRIPTION =
  "Knowledge Bridgeの4つのプラン詳細。業務代行・スタート・本契約・戦略顧問。各プランの担当範囲とスコープ外を明示し、卒業までの道筋を提案。";

export const metadata: Metadata = {
  title: "料金プラン | Knowledge Bridge",
  description: PLANS_DESCRIPTION,
  openGraph: { description: PLANS_DESCRIPTION },
  twitter: { description: PLANS_DESCRIPTION },
};

/* ============================================================
   料金プランページ（/plans）
   4プラン（A/B/C/D）を縦に掲載 + スコープ比較表 + CTA
   Header/Footer は layout.tsx 共通。配色・トーンは TOP を踏襲。
   ============================================================ */

type WorkItem = { label: string; price?: string; detail?: string };

type Plan = {
  id: string;
  name: string;
  tag: string;
  price: string;
  priceNote: string;
  accent: string;
  featured?: boolean;
  badge?: { label: string; tone: "accent" | "gold" };
  role: string;
  scope: string | string[];
  work?: { heading: string; items: WorkItem[] };
  target: string;
  outOfScope: string;
};

const plans: Plan[] = [
  {
    id: "plan-a",
    name: "はじめての業務代行プラン",
    tag: "PLAN A / LIGHT",
    price: "月額 5万円〜",
    priceNote: "最低3ヶ月・月単位更新／メニュー組合せ",
    accent: "#e8821e",
    badge: { label: "先着20社限定", tone: "accent" },
    role: "業務代行の入口。まず1業務から巻き取り、運用しながら社内に「型」を残す。",
    scope:
      "選択された業務メニューの実行に加え、その業務の「型化（ナレッジ蓄積）」までを担当。1業務単位で巻き取り、手順・判断基準をマニュアル／ナレッジDB化して社内に残す。全業務に「型化」が標準付帯＝代行しながら社内資産が貯まるのが最大の差別化。",
    work: {
      heading: "対応業務メニュー",
      items: [
        {
          label: "① 広告運用＋レポート＋型化｜広告1種",
          price: "月5万円",
          detail:
            "楽天/Amazon/Yahoo!/Qoo10。設計・入札・KW選定・予算管理・週次月次レポート・改善提案",
        },
        {
          label: "② イベント対応＋型化｜本数無制限",
          price: "月額固定5万円",
          detail:
            "商品名変更・サムネ差替・ポイント変倍・クーポン・イベント登録・振り返り分析",
        },
        {
          label: "③ 商品登録＋型化",
          price: "月額固定5万円",
          detail:
            "新規ページ作成・更新改訂・属性最適化・SKU/バリエーション設定・登録手順マニュアル化",
        },
        {
          label: "④ CRM運用代行＋型化",
          price: "月額固定5万円",
          detail:
            "メルマガ週1＋LINE週1=計月8本の企画・原稿・配信・効果測定・F2育成シナリオ",
        },
        { label: "⑤ サムネイル制作｜月20枚", price: "5万円" },
        { label: "⑥ LP制作｜月2本", price: "8万円" },
        { label: "⑦ バナー制作｜月10枚", price: "3万円" },
      ],
    },
    target:
      "まず業務代行で楽になりたい／将来の内製化に備えたい。月商が内製化ラインに満たない層の入口。",
    outOfScope:
      "事業全体の戦略設計／未選択の業務／内製化の完全移管・卒業まで（→プランC・Dの領域）",
  },
  {
    id: "plan-b",
    name: "スタートプラン（3ヶ月）",
    tag: "PLAN B / TRIAL",
    price: "月額 40万円 ×3ヶ月",
    priceNote: "総額120万円／本契約移行でプランC初月無料",
    accent: "#d6453a",
    role: "本契約の「試着室」。御社で内製化が機能するかを実データで判定する3ヶ月。",
    scope:
      "本契約（C）と同じ強度のフル業務を3ヶ月限定で担当。業務代行＋内製化の試験的構築＋効果測定までを実施し、「御社で内製化が機能するか」を実データで判定する。",
    work: {
      heading: "対応業務",
      items: [
        { label: "プランCの全範囲を3ヶ月版で" },
        { label: "運用全般・広告・分析" },
        { label: "戦略の入口・型化の着手" },
      ],
    },
    target:
      "内製化を本気で検討したいが、いきなり1年契約はハードルが高い。まず効果を確かめたい企業。",
    outOfScope:
      "内製化の完遂・卒業（3ヶ月では型は完成しない＝判定までが役割）",
  },
  {
    id: "plan-c",
    name: "本契約プラン（12ヶ月）",
    tag: "PLAN C / FLAGSHIP",
    price: "月額 40万円 ×1年",
    priceNote: "フラッグシップ。1年で卒業",
    accent: "#3d8fc4",
    featured: true,
    badge: { label: "MOST POPULAR", tone: "gold" },
    role: "1年で卒業する全工程。運用フル代行とAI内製化を同時に進め、卒業まで伴走。",
    scope:
      "EC運用をフル代行しながら、AI内製化を同時構築し、卒業まで伴走する全工程を担当。",
    work: {
      heading: "担当する全工程",
      items: [
        { label: "EC運用業務フル代行（運用全般・広告・分析・改善）" },
        { label: "戦略設計・施策立案" },
        {
          label:
            "AIを活用したノウハウの型化・マニュアル化（内製化に必要な知見を型に落とし込む）",
        },
        { label: "社員教育・運用の引き継ぎ" },
        { label: "クリエイティブ（外注パートナー連携）" },
        { label: "卒業条件の管理（チェックリスト化＋毎月レビュー）" },
      ],
    },
    target: "作業者が足りない／責任者も現場入りしている／本気で卒業したい企業。",
    outOfScope:
      "卒業後の日々の運用（＝顧客社員が自走）。継続支援が必要ならプランDへ。",
  },
  {
    id: "plan-d",
    name: "戦略顧問プラン",
    tag: "PLAN D / CONSULTING",
    price: "月額 20万円〜 ×1年〜",
    priceNote: "卒業後の継続伴走。LTV長期回収",
    accent: "#7a4fb0",
    role: "手は動かさず、頭脳だけ。現場作業は顧客社員、戦略はKBが担当。",
    scope: [
      "戦略設計・方針策定",
      "AI仕組みの設計・改善・アップデート反映",
      "週次レビュー（定例1回）",
      "月次レポート＋戦略提案",
      "社員指導・育成／スポット相談（月◯回まで）",
    ],
    target:
      "動ける社員がいる／戦略を考える時間がない責任者（売上500万以上・作業者あり・責任者が現場対応と数値報告に追われている層）。",
    outOfScope:
      "現場の実作業（広告入稿・商品登録・配信作業など）は顧客社員が実施。作業依頼は別料金。範囲を絞ることで20万円を維持し、時間効率の高い高粗利プランにしている。",
  },
];

/* スコープ比較表データ */
const compareCols = ["A 育成", "B 試着", "C 本契約", "D 顧問"];
const compareRows: { label: string; cells: string[] }[] = [
  { label: "業務代行", cells: ["選択業務のみ", "フル(3ヶ月)", "フル", "✕(顧客社員)"] },
  { label: "戦略設計", cells: ["✕", "入口", "◯", "◯"] },
  { label: "AI活用の型化", cells: ["△(型化のみ)", "試験的", "◯(完遂)", "改善・進化"] },
  { label: "社員教育", cells: ["✕", "△", "◯", "◯"] },
  { label: "手を動かす", cells: ["◯", "◯", "◯", "✕"] },
  { label: "卒業", cells: ["—", "判定", "達成", "卒業後の伴走"] },
];

function HeadingIcon({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="mb-3 flex items-center gap-2 text-[14px] font-extrabold tracking-[0.02em] text-[#1a3a6c]">
      <span className="inline-block h-3 w-3 flex-shrink-0 rounded-[2px] bg-[#c9a961]" />
      {children}
    </h4>
  );
}

/* 比較表セル：先頭記号で色分け */
function CompareCell({ value, highlight }: { value: string; highlight: boolean }) {
  const m = value.match(/^([◯△✕])(.*)$/);
  const base = `px-3 py-4 text-center text-[13px] align-middle ${highlight ? "bg-[#fffaf0]" : ""}`;
  if (m) {
    const symColor = m[1] === "✕" ? "text-[#1a3a6c]" : "text-[#c9a961]";
    return (
      <td className={base}>
        <span className={`text-[20px] font-bold ${symColor}`}>{m[1]}</span>
        {m[2] && <span className="ml-0.5 text-[12px] font-bold text-[#1a3a6c]">{m[2]}</span>}
      </td>
    );
  }
  return <td className={`${base} font-bold text-[#1a3a6c]`}>{value}</td>;
}

export default function PlansPage() {
  return (
    <div className="bg-white text-brand-ink">
      {/* ============ HERO ============ */}
      <section className="bg-[linear-gradient(180deg,#FAF5EC_0%,#FCF8F0_55%,#FFFFFF_100%)] px-6 py-[80px] md:py-[100px]">
        <div className="mx-auto max-w-[1100px] text-center">
          <span className="mb-2 inline-block text-[11px] font-bold tracking-[0.32em] text-[#c9a961]">
            SERVICE PLANS
          </span>
          <div className="mx-auto mb-5 h-[2px] w-10 bg-[#c9a961]" />
          <h1 className="mb-5 text-[34px] font-black leading-[1.2] tracking-[-0.01em] text-[#1a3a6c] md:text-[48px]">
            4つのプラン、<span className="text-[#c9a961]">4つの卒業ルート。</span>
          </h1>
          <p className="mx-auto max-w-[720px] text-[15px] leading-[1.85] text-[#1a3a6c]/85 md:text-[17px]">
            「代行」から「卒業」まで。御社のフェーズに合わせた担当範囲を、すべて公開します。
          </p>
        </div>
      </section>

      {/* ============ PLAN CARDS ============ */}
      <section className="bg-[#FAF5EC] px-6 py-[70px] md:py-[90px]">
        <div className="mx-auto flex max-w-[1080px] flex-col gap-10">
          {plans.map((p) => (
            <article
              key={p.id}
              id={p.id}
              className={`relative scroll-mt-[96px] overflow-hidden rounded-[20px] bg-white ${
                p.featured
                  ? "border-2 border-[#c9a961] shadow-[0_12px_40px_rgba(201,169,97,0.22)]"
                  : "shadow-[0_4px_18px_rgba(13,32,44,0.08)]"
              }`}
            >
              {/* アクセント帯 */}
              <div className="h-1.5 w-full" style={{ backgroundColor: p.accent }} />

              {/* バッジ */}
              {p.badge && (
                <span
                  className="absolute right-6 top-5 z-10 inline-block rounded-full px-3.5 py-1 text-[11px] font-bold tracking-[0.05em] text-white shadow-[0_2px_8px_rgba(13,32,44,0.18)]"
                  style={{ backgroundColor: p.badge.tone === "gold" ? "#c9a961" : p.accent }}
                >
                  {p.badge.label}
                </span>
              )}

              <div className="p-7 md:p-10">
                {/* ヘッダー部 */}
                <div className="flex flex-col gap-4 border-b border-brand-line pb-6 md:flex-row md:items-end md:justify-between">
                  <div>
                    <div className="mb-2 text-[22px] font-black leading-[1.3] tracking-[-0.01em] text-[#1a3a6c] md:text-[26px]">
                      {p.name}
                    </div>
                    <span
                      className="inline-block rounded-full px-3 py-0.5 text-[11px] font-bold tracking-[0.08em] text-white"
                      style={{ backgroundColor: p.accent }}
                    >
                      {p.tag}
                    </span>
                  </div>
                  <div className="text-left md:text-right">
                    <div
                      className="text-[26px] font-black leading-tight tracking-[-0.02em] md:text-[30px]"
                      style={{ color: p.accent }}
                    >
                      {p.price}
                    </div>
                    <div className="mt-1 text-[12.5px] text-brand-ink-mute">{p.priceNote}</div>
                  </div>
                </div>

                {/* 役割バー */}
                <div className="mt-6 rounded-lg bg-[#FAF5EC] px-5 py-3.5 text-[13.5px] font-bold leading-[1.7] text-[#1a3a6c]">
                  <span className="text-[#c9a961]">役割：</span>
                  {p.role}
                </div>

                {/* 本文 */}
                <div className="mt-7 flex flex-col gap-7">
                  {/* KBの対応スコープ */}
                  <div>
                    <HeadingIcon>KBの対応スコープ</HeadingIcon>
                    {Array.isArray(p.scope) ? (
                      <ul className="space-y-1.5">
                        {p.scope.map((s) => (
                          <li key={s} className="flex gap-2 text-[14px] leading-[1.7] text-[#555]">
                            <span className="text-[#c9a961]">・</span>
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-[14px] leading-[1.75] text-[#555]">{p.scope}</p>
                    )}
                  </div>

                  {/* 対応業務 / 担当する全工程 */}
                  {p.work && (
                    <div>
                      <HeadingIcon>{p.work.heading}</HeadingIcon>
                      <ul className="space-y-2.5">
                        {p.work.items.map((it) => (
                          <li
                            key={it.label}
                            className="rounded-lg border border-brand-line bg-white px-4 py-3"
                          >
                            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                              <span className="text-[13.5px] font-bold text-[#1a3a6c]">
                                {it.label}
                              </span>
                              {it.price && (
                                <span
                                  className="whitespace-nowrap text-[14px] font-extrabold"
                                  style={{ color: p.accent }}
                                >
                                  {it.price}
                                </span>
                              )}
                            </div>
                            {it.detail && (
                              <p className="mt-1.5 text-[12.5px] leading-[1.65] text-brand-ink-sub">
                                {it.detail}
                              </p>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* 対象企業 + スコープ外（2カラム） */}
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                      <HeadingIcon>対象企業</HeadingIcon>
                      <p className="text-[14px] leading-[1.75] text-[#555]">{p.target}</p>
                    </div>
                    <div>
                      <HeadingIcon>スコープ外</HeadingIcon>
                      <p className="rounded-lg border border-dashed border-brand-ink-mute/50 bg-brand-mute-bg/40 px-4 py-3 text-[13px] leading-[1.7] text-brand-ink-sub">
                        {p.outOfScope}
                      </p>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <div className="mt-8">
                  <Link
                    href="/contact"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md py-3.5 text-[14px] font-bold text-white transition-all hover:-translate-y-0.5 hover:opacity-90 md:w-auto md:px-10"
                    style={{ backgroundColor: p.accent }}
                  >
                    このプランで相談する <span className="text-lg">→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ============ SCOPE COMPARISON ============ */}
      <section className="bg-white px-6 py-[70px] md:py-[90px]">
        <div className="mx-auto max-w-[1080px]">
          <div className="text-center">
            <h2 className="mb-4 text-[26px] font-black leading-[1.2] tracking-[-0.01em] text-[#1a3a6c] md:text-[32px]">
              スコープの全体像
            </h2>
            <p className="mx-auto mb-10 max-w-[640px] text-[14.5px] leading-[1.8] text-[#1a3a6c]/80 md:text-[16px]">
              どこまでをKBが担当し、どこから御社が自走するか。一枚で。
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-brand-line shadow-[0_4px_18px_rgba(13,32,44,0.05)]">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr>
                  <th className="bg-[#1a3a6c] px-4 py-4 text-[13px] font-bold text-white">
                    比較項目
                  </th>
                  {compareCols.map((col, i) => (
                    <th
                      key={col}
                      className={`px-3 py-4 text-center text-[13px] font-bold ${
                        i === 2 ? "bg-[#c9a961] text-white" : "bg-[#1a3a6c] text-white"
                      }`}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compareRows.map((row, ri) => (
                  <tr key={row.label} className={ri === compareRows.length - 1 ? "" : "border-b border-brand-line"}>
                    <th className="bg-[#FAF5EC] px-4 py-4 text-left text-[13px] font-bold text-[#1a3a6c]">
                      {row.label}
                    </th>
                    {row.cells.map((cell, ci) => (
                      <CompareCell key={ci} value={cell} highlight={ci === 2} />
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-center text-[12px] text-brand-ink-mute">
            ※料金はすべて税別表記。詳細はお問い合わせください。
          </p>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="bg-[#FAF5EC] px-6 py-[80px]">
        <div className="mx-auto max-w-[860px] text-center">
          <h2 className="mb-4 text-[26px] font-black leading-[1.3] tracking-[-0.01em] text-[#1a3a6c] md:text-[36px]">
            どのプランが最適か、一緒に見極めます。
          </h2>
          <p className="mx-auto mb-8 max-w-[640px] text-[15px] leading-[1.9] text-[#1a3a6c]/85 md:text-[16px]">
            御社の現状をうかがい、最適な卒業ルートをご提案します。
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
