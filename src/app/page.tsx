import Image from "next/image";
import Link from "next/link";

/* ============================================================
   Knowledge Bridge トップページ（完全HTML/CSS実装版）
   - 全11セクションを参照クリエイティブ通りに HTML/CSS で再構築
   - 写真・人物・イラストは public/site/parts/ 配下の素材を組み込み
   - 装飾・タグ・アイコン・ボタンは CSS / SVG で再現
   - 元の Editorial 版バックアップ: src/app/page.editorial-backup.tsx.bak
   ============================================================ */

const problemCards = [
  {
    photo: "/site/parts/problem-1.png",
    icon: "clock",
    title: "工数が足りない",
    desc: "受発注やイベント対応に追われ、戦略を考える時間がない",
    iconBg: "#2563eb",
  },
  {
    photo: "/site/parts/problem-2.png",
    icon: "yen",
    title: "外注費を圧迫",
    desc: "月10〜30万円も払い続けて、ノウハウは積み上がらない",
    iconBg: "#16a34a",
  },
  {
    photo: "/site/parts/problem-3.png",
    icon: "user",
    title: "担当者依存で属人化",
    desc: "担当者が変わるたびにゼロからの引き継ぎでロスが出る",
    iconBg: "#f97316",
  },
  {
    photo: "/site/parts/problem-4.png",
    icon: "building",
    title: "会社の資産にならない",
    desc: "EC運用のノウハウが事業の個人技に依存している",
    iconBg: "#7e22ce",
  },
];

const stepsCards = [
  {
    photo: "/site/parts/steps-1.png",
    step: "STEP 01",
    tag: "1〜3ヶ月目",
    title: "業務代行で時間を生む",
    desc: "AIと人で巻き取る業務代行で、責任者の時間と利益を即座に取り戻します。",
  },
  {
    photo: "/site/parts/steps-2.png",
    step: "STEP 02",
    tag: "4〜9ヶ月目",
    title: "AI資産を構築する",
    desc: "5年分の運用ノウハウを AI に組み込み、御社専用のAI資産を構築します。",
  },
  {
    photo: "/site/parts/steps-3.png",
    step: "STEP 03",
    tag: "10〜12ヶ月目",
    title: "内製化して卒業する",
    desc: "社内メンバーが AI を使いこなして自走できる状態にし、外注費をゼロに。",
  },
];

const caseCards = [
  {
    photo: "/site/parts/case-1.png",
    num: "CASE 01",
    industry: "農機具メーカー",
    title: "広告ゼロから運用立ち上げ",
    metric: "+約4,000万円",
    sub: "年商 約2,000万→6,000万円超／昨年対比318%（約3.2倍）",
    desc:
      "ブランド力はあるのに潜在顧客に届いていなかった農機具ブランド。RPP広告を新規立ち上げて潜在層を掘り起こし、季節別の主力切替・ランキング獲得・販促設計で全12ヶ月前年超え。年商を約2,000万円から約6,000万円超（+約4,000万円）に伸ばした事例。",
  },
  {
    photo: "/site/parts/case-2.png",
    num: "CASE 02",
    industry: "調味料メーカー",
    title: "広告改善×客単価戦略",
    metric: "客単価 1,500 → 4,500円",
    sub: "ROAS 150% → 520%／戦略軸：ギフト×イベント",
    desc:
      "高単価ギフト商材×イベント需要×CRM導線の連動で、TDA広告の収益性を構造的に改善した事例。",
  },
  {
    photo: "/site/parts/case-3.png",
    num: "CASE 03",
    industry: "和菓子メーカー",
    title: "季節需要×予約販売",
    metric: "売上 前年比 320%",
    sub: "CVR +272%／ランキング1位獲得",
    desc:
      "季節商品を1〜1.5ヶ月前倒しで予約販売を開始。検索順位を事前に押し上げ、本番で最大露出を獲得した需要予測型運用。",
  },
];

const plans = [
  {
    name: "はじめての業務代行プラン",
    tag: "PLAN A / LIGHT",
    badge: "先着20社限定",
    badgeColor: "cta",
    price: "月額 5万円〜",
    priceNote: "業務メニュー組合せ",
    desc: "業務を巻き取りつつ、運用ノウハウを社内に蓄積。広告運用・イベント・CRM・制作物などメニューから選んで組み合わせ。",
    color: "orange",
    featured: false,
  },
  {
    name: "スタートプラン（3ヶ月）",
    tag: "PLAN B / TRIAL",
    badge: null,
    price: "月額 40万円",
    priceNote: "本契約移行でプランC初月が無料",
    desc: "お試し期間の3ヶ月で、本契約への準備を整えます。",
    color: "red",
    featured: false,
  },
  {
    name: "本契約プラン（12ヶ月）",
    tag: "PLAN C / FLAGSHIP",
    badge: "MOST POPULAR",
    badgeColor: "gold",
    price: "月額 40万円",
    priceNote: "1年で卒業",
    desc: "本格的な内製化への、継続的に成果を出せる仕組みを構築します。",
    color: "teal",
    featured: true,
  },
  {
    name: "戦略顧問プラン",
    tag: "PLAN D / CONSULTING",
    badge: null,
    price: "月額 20万円〜",
    priceNote: "戦略と仕組みを伴走",
    desc: "卒業後も戦略パートナーとして成果を継続的にサポートします。",
    color: "purple",
    featured: false,
  },
];

const planColorStyles: Record<
  string,
  { topBar: string; tag: string; price: string; accent: string; btn: string }
> = {
  orange: {
    topBar: "bg-[#f18a1f]",
    tag: "text-[#f18a1f] bg-[#fff5ed]",
    price: "text-[#f18a1f]",
    accent: "border-[#f18a1f]",
    btn: "bg-[#f18a1f] hover:bg-[#d97712]",
  },
  red: {
    topBar: "bg-[#d65040]",
    tag: "text-[#d65040] bg-[#fdf0ee]",
    price: "text-[#d65040]",
    accent: "border-[#d65040]",
    btn: "bg-[#d65040] hover:bg-[#b73f30]",
  },
  teal: {
    topBar: "bg-[#3a8fb5]",
    tag: "text-[#3a8fb5] bg-[#eaf4f8]",
    price: "text-[#3a8fb5]",
    accent: "border-[#3a8fb5]",
    btn: "bg-[#e87142] hover:bg-[#cd5d34]",
  },
  purple: {
    topBar: "bg-[#7a4eae]",
    tag: "text-[#7a4eae] bg-[#f1ebf9]",
    price: "text-[#7a4eae]",
    accent: "border-[#7a4eae]",
    btn: "bg-[#7a4eae] hover:bg-[#623d8b]",
  },
};

const howCards = [
  {
    icon: "/site/parts/how-1.png",
    step: "STEP 1",
    duration: "オンライン対応",
    title: "ヒアリング（30分）",
    desc: "現状の業務分担、外注費、課題感をお聞かせください。",
  },
  {
    icon: "/site/parts/how-2.png",
    step: "STEP 2",
    duration: "ToAS活用",
    title: "課題の整理・分析",
    desc: "業界事例から、すぐ使える打ち手を1〜2個ご提示します。",
  },
  {
    icon: "/site/parts/how-3.png",
    step: "STEP 3",
    duration: "最適なご提案",
    title: "最適プランのご提案",
    desc: "御社に合うプラン・期間・概算費用を後日メールで送付。",
  },
];

const faqs = [
  { q: "本当に1〜2年で卒業できますか？", a: "業務範囲とご協力次第ですが、標準的には1〜1.5年で達成しています。卒業条件は事前にチェックリスト化してお渡しし、進捗を毎月レビューします。" },
  { q: "クリエイティブ（バナー・LP）にも対応できますか？", a: "対応可能です。月20枚のサムネ、月2本のLP、月10枚のバナーまで対応します。" },
  { q: "料金以外に追加費用はかかりますか？", a: "原則かかりません。広告費・撮影費など実費は別途発生する場合があります。" },
  { q: "対応可能なECモール／広告は何ですか？", a: "楽天市場、Amazon、Yahoo!ショッピング、Qoo10、各種広告プラットフォームに対応しています。" },
  { q: "社内にITの知識がなくても大丈夫ですか？", a: "問題ありません。AIの使い方も含めて社員指導を行います。" },
  { q: "最低契約期間はありますか？", a: "プランCとDは最低1年、プランAは最低3ヶ月、月単位での更新が可能です。" },
  { q: "契約期間の縛りはありますか？", a: "プランごとに最低契約期間があります。途中解約も応相談です。" },
  { q: "無料相談では何を聞かれますか？", a: "現状の業務分担、外注費の規模、モール状況、課題感をヒアリングします。30分前後、提案まで無料です。" },
];

const diffColumns = ["一般EC代行", "ECコンサル", "業務委託", "Knowledge Bridge"];
const diffRows: { l: string; v: [string, string, string, string] }[] = [
  { l: "業務代行", v: ["◯", "△", "×", "◯"] },
  { l: "戦略設計", v: ["△", "◯", "×", "◯"] },
  { l: "社内ノウハウ蓄積", v: ["×", "△", "×", "◯(AI＋型化)"] },
  { l: "卒業可能性", v: ["×", "△", "×", "◯(1〜2年で実現)"] },
  { l: "月額の性質", v: ["永続コスト", "永続コスト", "スポットコスト", "期限付き投資"] },
  { l: "担当者交代時", v: ["リセット", "リセット", "リセット", "AI資産で継続"] },
];

export default function Home() {
  return (
    <div className="bg-white text-brand-ink">
      {/* 🔒 LOCK:HERO:START — 編集禁止（AGENTS.md ロック対象）
          ユーザー明示の指定なしに変更しないこと
          ============ §01 HERO（参照画像 1906x825 px に合わせ縦比率2.31:1）============ */}
      <section
        id="top"
        className="relative overflow-hidden bg-[linear-gradient(180deg,#F5F8FC_0%,#FAFBFD_55%,#FFFFFF_100%)]"
      >
        <div className="pointer-events-none absolute -top-32 -right-32 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(215,170,59,0.08)_0%,transparent_70%)]" />

        {/* 🏷 ゴールド盾型タグ — Hero セクション最上部の右に絶対配置 */}
        <div className="pointer-events-none absolute top-0 right-4 z-30 hidden w-[130px] md:block lg:right-8 lg:w-[150px] xl:w-[170px]">
          <Image
            src="/site/parts/hero-tag.png"
            alt="5年で約1,500万円を残す仕組み — AI知識とノウハウを社内に残す"
            width={1024}
            height={1536}
            priority
            sizes="170px"
            className="h-auto w-full drop-shadow-[0_8px_24px_rgba(215,170,59,0.35)]"
          />
        </div>

        <div className="relative z-10 mx-auto grid max-w-[1860px] items-center gap-4 px-10 pt-5 pb-6 md:grid-cols-[35fr_65fr] md:gap-2 md:pt-6 md:pb-7">
          {/* 左カラム */}
          <div>
            {/* 「コストから資産へ」ピル（画像通り：テキスト+padding、影は薄め） */}
            <div className="mb-6 inline-flex w-fit items-center justify-center rounded-md bg-brand-gold px-8 py-2.5 text-[15px] font-bold text-white shadow-[0_1px_3px_rgba(215,170,59,0.2)] md:px-10 md:text-[16px] lg:text-[17px]">
              コストから、資産へ。
            </div>
            <h1 className="mb-6 font-extrabold leading-[1.05] tracking-[-0.02em] text-brand-navy">
              <span className="block whitespace-nowrap text-[40px] md:text-[54px] lg:text-[64px]">EC運用代行は、</span>
              <span className="block whitespace-nowrap text-[48px] text-brand-cta md:text-[66px] lg:text-[80px]">
                卒業できます。
              </span>
            </h1>
            <p className="mb-0 text-[14px] font-medium leading-[1.75] text-brand-ink-sub md:text-[16px] lg:text-[17px]">
              毎月払い続けている外注費を、御社の中に残る資産に変える。
              <br className="hidden md:block" />
              AIで内製化・自動化を進める、卒業できるEC支援です。
            </p>

            {/* 月桂冠付き3バッジ（背景透過版・上下余白をクロップして月桂冠のみ表示）／上下マージン24px統一 */}
            <div className="relative my-6 -ml-2 w-full max-w-[560px] overflow-hidden">
              <div className="aspect-[16/4.5]">
                <Image
                  src="/site/parts/hero-badges.png"
                  alt="5年運用実績／50社+支援実績／業界唯一の卒業設計"
                  width={1920}
                  height={1080}
                  priority
                  sizes="(max-width: 768px) 90vw, 560px"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2.5 rounded-md bg-brand-cta px-7 py-3 text-[15px] font-bold text-white shadow-[0_4px_14px_rgba(241,92,20,0.3)] transition-all hover:-translate-y-0.5 hover:bg-brand-cta-dk md:min-w-[260px]"
              >
                無料相談を申し込む <span className="text-lg">→</span>
              </Link>
              <Link
                href="#plans"
                className="inline-flex items-center justify-center gap-2.5 rounded-md border-[1.5px] border-brand-navy bg-white px-7 py-3 text-[15px] font-bold text-brand-navy transition-all hover:bg-brand-navy hover:text-white md:min-w-[260px]"
              >
                4つのプランを見る <span className="text-lg">→</span>
              </Link>
            </div>
          </div>

          {/* 右カラム：ダッシュボード画像＋ゴールド盾型タグ
              ※viewport 1860px未満では section overflow-hidden で右が切られるため
                マイナスマージンは撤廃。広い画面で右に余裕が出る場合のみ 2xl で軽くはみ出させる */}
          <div className="relative 2xl:-mr-4">
            <Image
              src="/site/parts/hero-dashboard-v2.png"
              alt="EC運用の売上ダッシュボード"
              width={1536}
              height={1024}
              priority
              sizes="(max-width: 768px) 90vw, (max-width: 1280px) 700px, 1100px"
              className="h-auto w-full max-h-[720px] object-contain"
            />
            {/* 盾型タグは Hero セクション直下に移動済（最上部配置） */}
          </div>
        </div>
      </section>

      {/* 🔒 LOCK:HERO:END / LOCK:PROBLEM:START — ロック区間継続
          ============ §02 PROBLEM ============ */}
      <section id="problem" className="bg-brand-bg px-6 py-[80px] md:py-[100px]">
        <div className="mx-auto max-w-[1240px]">
          <div className="text-center">
            <span className="mb-3 inline-block text-[11px] font-bold tracking-[0.25em] text-brand-gold">
              YOUR DAILY REALITY
            </span>
            <h2 className="mb-4 text-[30px] font-extrabold leading-[1.3] tracking-[-0.01em] text-brand-navy md:text-[42px]">
              こんなお悩み、ありませんか<span className="text-brand-gold">？</span>
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-4">
            {problemCards.map((c) => (
              <article
                key={c.title}
                className="relative rounded-2xl bg-white shadow-[0_4px_12px_rgba(0,0,0,0.08)] transition-all hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(13,32,44,0.10)]"
              >
                <div className="relative h-[240px] w-full overflow-hidden rounded-t-2xl">
                  <Image
                    src={c.photo}
                    alt={c.title}
                    fill
                    sizes="(max-width: 768px) 90vw, 280px"
                    className="object-cover"
                  />
                </div>
                <div
                  className="absolute left-1/2 z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white text-white shadow-[0_2px_6px_rgba(0,0,0,0.12)]"
                  style={{ top: "240px", backgroundColor: c.iconBg }}
                >
                  <ProblemIcon name={c.icon} />
                </div>
                <div className="rounded-b-2xl bg-white px-6 pt-10 pb-8 text-center">
                  <h3 className="mb-3 text-[20px] font-extrabold leading-[1.4] text-[#1a3a6c]">
                    {c.title}
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-[#666]">{c.desc}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-12 max-w-[820px] text-center text-[15px] leading-[1.9] text-brand-ink md:text-[17px]">
            これらのお悩みは、
            <b className="text-brand-navy">「代行を続ける限り解決しません」</b>。
            <br className="hidden md:block" />
            解決するには、御社の中に運用ノウハウとAI資産を残す必要があります。
          </p>
        </div>
      </section>

      {/* 🔒 LOCK:PROBLEM:END / LOCK:PROMISE:START — ロック区間継続
          ============ §03 PROMISE（画像→HTML/CSS再現版：左テキスト＋右ビジュアル）============ */}
      <section
        id="promise"
        className="relative w-full overflow-hidden bg-[linear-gradient(180deg,#0a1f30_0%,#001738_45%,#000c20_100%)] text-white"
      >
        {/* 装飾：中央下から立ち上がるゴールド光のグロー（橋の写真の代替表現） */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] bg-[radial-gradient(ellipse_60%_75%_at_50%_100%,rgba(241,150,30,0.35)_0%,rgba(215,170,59,0.12)_25%,transparent_60%)]" />
        {/* 左側を暗くして文字を読みやすく */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(1,23,56,0.8)_0%,rgba(1,23,56,0.5)_30%,transparent_55%)]" />

        <div className="relative z-10 mx-auto grid min-h-[700px] max-w-[1860px] items-center gap-8 px-10 py-16 md:grid-cols-[1fr_1.5fr] md:py-20 lg:min-h-[820px] lg:gap-12">
          {/* ─── 左カラム：テキスト（3行で完結するサイズ） ─── */}
          <div className="w-full max-w-[720px]">
            <span className="mb-6 inline-block text-[12px] font-bold tracking-[0.3em] text-brand-gold-lt md:text-[13px]">
              OUR PROMISE
            </span>
            <h2 className="mb-8 font-extrabold leading-[1.25] tracking-[-0.01em] text-white">
              <span className="block whitespace-nowrap text-[32px] md:text-[44px] lg:text-[52px]">私たちは、</span>
              <span className="block whitespace-nowrap text-[32px] text-brand-gold-lt md:text-[44px] lg:text-[52px]">
                自分たちの仕事
              </span>
              <span className="block whitespace-nowrap text-[32px] md:text-[44px] lg:text-[52px]">
                をなくすために働きます。
              </span>
            </h2>
            <div className="mb-7 h-[1px] w-20 bg-brand-gold" />
            <p className="text-[14.5px] leading-[2] text-white/90 md:text-[15.5px] lg:text-[16.5px]">
              EC支援業界の常識では、
              <br />
              顧客との関係を長く続けるほど LTV は最大化されます。
              <br />
              私たちはその常識に逆らいます。
              <br />
              <br />
              御社の運用力を<b className="text-brand-gold-lt">社内に残し、卒業させる</b>。
              <br />
              それが Knowledge Bridge の唯一の成果指標です。
            </p>
          </div>

          {/* ─── 右カラム：上3要素 + 下4アイコン（HTML/CSS再現） ─── */}
          <div className="flex w-full flex-col items-stretch gap-14 lg:gap-18">
            {/* 上3要素：外部依存 → KB支援 → 自走できる組織 */}
            <div className="grid grid-cols-[1fr_auto_1.15fr_auto_1fr] items-center gap-1 md:gap-2 lg:gap-3">
              <PromiseNode
                icon="building"
                title="外部依存の運用"
                lines={["ノウハウが蓄積されず", "コストが積み上がる"]}
                variant="dark"
              />
              <PromiseArrow />
              <PromiseNode
                icon="bridge"
                title="Knowledge Bridgeの支援"
                lines={["AIと仕組みで内製化を加速", "資産として社内に残す"]}
                variant="gold"
              />
              <PromiseArrow />
              <PromiseNode
                icon="chart"
                title="自走できる組織へ"
                lines={["運用力が資産となり", "利益を生み続ける"]}
                variant="dark"
              />
            </div>

            {/* 下4アイコン：AI活用 / 再現性ノウハウ / 人材育成 / データ資産 */}
            <div className="grid grid-cols-4 gap-0">
              <PromiseFooterItem icon="brain" lines={["AI活用による", "業務自動化"]} />
              <PromiseFooterItem icon="book" lines={["再現性のある", "ノウハウ設計"]} divider />
              <PromiseFooterItem icon="people" lines={["人材育成と", "組織づくり"]} divider />
              <PromiseFooterItem icon="database" lines={["データ資産の", "蓄積と活用"]} divider />
            </div>
          </div>
        </div>
      </section>

      {/* 🔒 LOCK:PROMISE:END — ここまでロック区間（編集禁止）
          ============ §04 DIFFERENCE ============ */}
      <section id="diff" className="bg-white px-6 py-[80px] md:py-[100px]">
        <div className="mx-auto max-w-[1240px]">
          <div className="text-center">
            <span className="mb-2 inline-block text-[11px] font-bold tracking-[0.32em] text-[#C9A961]">
              THE DIFFERENCE
            </span>
            <div className="mx-auto mb-5 h-[2px] w-10 bg-[#C9A961]" />
            <h2 className="mb-4 text-[26px] font-extrabold leading-[1.3] tracking-[-0.01em] text-[#1a3a6c] md:text-[38px]">
              他社との決定的な違い
            </h2>
          </div>
          <div className="mt-12">
            {/* === PC（md以上）：比較表 === */}
            <div className="relative isolate hidden px-1 py-3 md:block">
              {/* KB列の額縁（テーブル上下に少しはみ出す） */}
              <div
                aria-hidden
                className="pointer-events-none absolute z-0"
                style={{ top: 0, bottom: 0, left: "60%", right: 0 }}
              >
                <div className="absolute inset-0 rounded-xl border-2 border-[#C9A961] bg-[#FFF8E7] shadow-[0_4px_18px_rgba(201,169,97,0.18)]" />
                <div className="absolute inset-x-0 top-0 h-[56px] rounded-t-xl bg-[#C9A961]" />
              </div>
              <table className="relative z-10 w-full text-left" style={{ borderCollapse: "collapse" }}>
                <colgroup>
                  <col style={{ width: "18%" }} />
                  <col style={{ width: "14%" }} />
                  <col style={{ width: "14%" }} />
                  <col style={{ width: "14%" }} />
                  <col style={{ width: "40%" }} />
                </colgroup>
                <thead>
                  <tr style={{ height: "56px" }}>
                    <th className="rounded-tl-xl bg-[#1a3a6c] px-5 align-middle text-[13px] font-bold tracking-[0.02em] text-white">比較項目</th>
                    <th className="bg-[#1a3a6c] px-3 text-center align-middle text-[13px] font-bold text-white">一般EC代行</th>
                    <th className="bg-[#1a3a6c] px-3 text-center align-middle text-[13px] font-bold text-white">ECコンサル</th>
                    <th className="bg-[#1a3a6c] px-3 text-center align-middle text-[13px] font-bold text-white">業務委託</th>
                    <th className="bg-transparent px-3 text-center align-middle text-[15px] font-extrabold tracking-[0.01em] text-white">
                      <span className="relative -top-3 inline-block">Knowledge Bridge</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {diffRows.map((r, idx, arr) => {
                    const isLast = idx === arr.length - 1;
                    const rowBorder = isLast ? "" : "border-b border-[#EAEAEA]";
                    const kbRowBorder = isLast ? "" : "border-b border-[#EFE3C2]";
                    return (
                      <tr key={r.l}>
                        <td className={`px-5 py-4 text-[14.5px] font-bold text-[#1a3a6c] ${rowBorder}`}>{r.l}</td>
                        {r.v.map((cell, i) => {
                          const isKb = i === 3;
                          return (
                            <td
                              key={i}
                              className={`px-3 py-4 text-center align-middle ${isKb ? `bg-transparent ${kbRowBorder}` : rowBorder}`}
                            >
                              <div className="flex min-h-[44px] w-full flex-col items-center justify-center gap-1">
                                <DiffValue cell={cell} kb={isKb} />
                              </div>
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* === スマホ（md未満）：項目ごとのカード === */}
            <div className="space-y-4 md:hidden">
              {diffRows.map((r) => (
                <div
                  key={r.l}
                  className="overflow-hidden rounded-xl border border-[#EAEAEA] shadow-[0_2px_10px_rgba(13,32,44,0.05)]"
                >
                  <div className="bg-[#1a3a6c] px-4 py-3 text-[15px] font-bold text-white">{r.l}</div>
                  <div className="divide-y divide-[#EFE3C2]">
                    {r.v.map((cell, i) => {
                      const isKb = i === 3;
                      return (
                        <div
                          key={i}
                          className={`flex items-center justify-between px-4 py-3 ${isKb ? "bg-[#FFF8E7]" : ""}`}
                        >
                          <span className={`text-[13.5px] ${isKb ? "font-extrabold text-[#1a3a6c]" : "font-medium text-[#4a5560]"}`}>
                            {diffColumns[i]}
                          </span>
                          <span className="flex items-center">
                            <DiffValue cell={cell} kb={isKb} symbolSize="text-[24px]" />
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ §05 LTV ============ */}
      <section className="bg-[#F4EEDF] px-6 py-[90px] md:py-[120px]">
        <div className="mx-auto max-w-[1240px]">
          <div className="text-center">
            <div className="mb-4 inline-flex flex-col items-center">
              <span className="text-[12px] font-bold tracking-[0.25em] text-brand-gold md:text-[13px]">
                5-YEAR TOTAL COST
              </span>
              <div className="mt-2 h-[2px] w-10 bg-brand-gold" />
            </div>
            <h2 className="mb-5 text-[28px] font-extrabold leading-[1.3] tracking-[-0.01em] text-brand-navy md:text-[44px]">
              5年間で、約1,500万円の節約効果
            </h2>
            <p className="text-[15px] leading-[1.85] text-brand-navy md:text-[18px]">
              外注を続けるか、私たちと卒業するか。
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 items-center gap-6 md:mt-16 md:grid-cols-[1fr_auto_auto_auto_1fr] md:gap-3">
            {/* 左：一般代行 */}
            <div className="rounded-2xl bg-[#EEEAE0] p-6 shadow-[0_4px_14px_rgba(0,0,0,0.05)] md:p-7">
              <div className="-mx-2 -mt-1 mb-4 rounded-md bg-[#6f6f6f] px-4 py-2 text-center text-[13px] font-bold text-white md:text-[15px]">
                一般的な外注を5年継続した場合
              </div>
              <div className="mb-2 text-center font-extrabold leading-none tracking-[-0.02em] text-[#1a1a1a]">
                <span className="text-[28px] md:text-[36px]">約</span>
                <span className="text-[56px] md:text-[72px]">2,050</span>
                <span className="text-[22px] md:text-[26px]">万円</span>
              </div>
              <hr className="my-4 border-0 border-t border-black/12" />
              <ul className="space-y-2.5 text-[13px] leading-[1.5] text-brand-ink md:text-[14px]">
                <li className="flex items-center justify-between">
                  <span>月額外注費 30万円×60ヶ月</span>
                  <span className="whitespace-nowrap font-bold">＝ 1,800万円</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>初期費用・追加費用</span>
                  <span className="whitespace-nowrap font-bold">＝ 150万円</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>担当者交代・再教育コスト</span>
                  <span className="whitespace-nowrap font-bold">＝ 100万円</span>
                </li>
              </ul>
            </div>

            {/* ===== LTV中央：差額円（ゼロから再構築・左右矢印含む）===== */}
            {/* 左矢印 */}
            <div className="hidden flex-shrink-0 text-[32px] font-bold text-brand-navy md:block">
              »
            </div>

            {/* 円本体（正円・濃紺） */}
            <div className="mx-auto flex h-64 w-64 flex-shrink-0 items-center justify-center rounded-full bg-brand-navy shadow-[0_0_70px_rgba(215,170,59,0.5),0_0_30px_rgba(215,170,59,0.4)] md:h-80 md:w-80">
              {/* 中身：縦横中央 */}
              <div className="flex h-full w-full flex-col items-center justify-center gap-2">
                {/* 差額 */}
                <div className="text-[30px] font-bold leading-none text-white md:text-[38px]">
                  差額
                </div>
                {/* 金色横線 */}
                <div className="h-[2px] w-[60px] bg-brand-gold" />
                {/* 約1,500万円 */}
                <div className="flex items-baseline text-brand-gold-lt">
                  <span className="text-[20px] font-extrabold md:text-[26px]">約</span>
                  <span className="text-[52px] font-black leading-none tracking-[-0.05em] md:text-[62px]">1,500</span>
                  <span className="text-[20px] font-extrabold md:text-[26px]">万円</span>
                </div>
              </div>
            </div>

            {/* 右矢印 */}
            <div className="hidden flex-shrink-0 text-[32px] font-bold text-brand-navy md:block">
              «
            </div>

            {/* 右：KB */}
            <div className="rounded-2xl bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.06)] md:p-7">
              <div className="-mx-2 -mt-1 mb-4 rounded-md border-[1.5px] border-brand-gold px-4 py-2 text-center text-[13px] font-bold text-brand-gold md:text-[15px]">
                Knowledge Bridgeで卒業した場合
              </div>
              <div className="mb-2 text-center font-extrabold leading-none tracking-[-0.02em] text-brand-gold">
                <span className="text-[28px] md:text-[36px]">約</span>
                <span className="text-[56px] md:text-[72px]">550</span>
                <span className="text-[22px] md:text-[26px]">万円</span>
              </div>
              <hr className="my-4 border-0 border-t border-black/12" />
              <ul className="space-y-2.5 text-[13px] leading-[1.5] text-brand-ink md:text-[14px]">
                <li className="flex items-center justify-between">
                  <span>プランC（1年）</span>
                  <span className="whitespace-nowrap font-bold text-brand-gold">＝ 480万円</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>プランD（2年）</span>
                  <span className="whitespace-nowrap font-bold text-brand-gold">＝ 240万円</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="font-bold">合計（最大3年間）</span>
                  <span className="whitespace-nowrap font-bold text-brand-gold">＝ 720万円</span>
                </li>
              </ul>
            </div>
          </div>

          <p className="mt-10 text-center text-[12px] leading-[1.7] text-brand-ink-sub md:text-[13px]">
            ※実際の効果は実績・素材・体制により異なります
          </p>
        </div>
      </section>

      {/* ============ §06 3 STEPS ============ */}
      <section id="steps" className="bg-white px-6 py-[80px] md:py-[100px]">
        <div className="mx-auto max-w-[1240px]">
          <div className="text-center">
            <span className="mb-3 inline-block text-[11px] font-bold tracking-[0.25em] text-brand-gold">
              THE 3 STEPS
            </span>
            <h2 className="mb-4 text-[30px] font-extrabold leading-[1.3] tracking-[-0.01em] text-brand-navy md:text-[42px]">
              卒業までの<span className="text-brand-gold">3ステップ</span>
            </h2>
            <p className="mx-auto max-w-[680px] text-[14.5px] leading-[1.85] text-brand-ink-sub md:text-[16px]">
              最短12ヶ月で、外注費ゼロのEC運用体制へ。
            </p>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {stepsCards.map((s, i) => (
              <article
                key={s.step}
                className="relative flex flex-col overflow-hidden rounded-xl border border-brand-line bg-white shadow-[0_4px_18px_rgba(13,32,44,0.04)] transition-all hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(13,32,44,0.10)]"
              >
                <div className="absolute left-5 top-5 z-10 flex items-center gap-2 rounded-full bg-brand-cta px-3 py-1 shadow-[0_4px_12px_rgba(232,113,66,0.4)]">
                  <span className="text-[11px] font-extrabold tracking-[0.1em] text-white">{s.step}</span>
                </div>
                <div className="relative aspect-[3/2] w-full overflow-hidden">
                  <Image src={s.photo} alt={s.title} fill sizes="(max-width: 768px) 90vw, 380px" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col px-7 pt-5 pb-7">
                  <span className="mb-2 inline-block w-fit rounded-full bg-brand-gold-bg px-2.5 py-0.5 text-[10.5px] font-bold tracking-[0.1em] text-brand-gold">
                    {s.tag}
                  </span>
                  <h3 className="mb-3 text-[18px] font-extrabold leading-[1.45] text-brand-navy md:text-[19px]">{s.title}</h3>
                  <p className="text-[13px] leading-[1.85] text-brand-ink-sub">{s.desc}</p>
                </div>
                {i < 2 && (
                  <div aria-hidden className="absolute -right-4 top-1/2 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-brand-gold text-white shadow-[0_4px_12px_rgba(184,136,48,0.45)] md:flex">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M3 7h8m0 0L7.5 3.5M11 7l-3.5 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ §07 CASE HIGHLIGHTS ============ */}
      <section id="case-highlights" className="bg-brand-bg px-6 py-[80px] md:py-[100px]">
        <div className="mx-auto max-w-[1240px]">
          <div className="text-center">
            <span className="mb-3 inline-block text-[11px] font-bold tracking-[0.25em] text-brand-gold">
              SUCCESS HIGHLIGHTS
            </span>
            <h2 className="mb-4 text-[30px] font-extrabold leading-[1.3] tracking-[-0.01em] text-brand-navy md:text-[42px]">
              導入事例<span className="text-brand-gold">ハイライト</span>
            </h2>
            <p className="mx-auto max-w-[680px] text-[14.5px] leading-[1.85] text-brand-ink-sub md:text-[16px]">
              規制・停滞・激戦カテゴリ──困難な状況ほど、私たちの設計力が結果に表れます。
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {caseCards.map((c) => (
              <article
                key={c.num}
                className="flex flex-col overflow-hidden rounded-xl border border-brand-line bg-white shadow-[0_4px_18px_rgba(13,32,44,0.05)] transition-all hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(13,32,44,0.10)]"
              >
                <div className="relative aspect-[3/2] w-full overflow-hidden">
                  <Image src={c.photo} alt={c.industry} fill sizes="(max-width: 768px) 90vw, 380px" className="object-cover" />
                  <div className="absolute left-4 top-4 rounded-full bg-brand-navy px-3 py-1 text-[10.5px] font-bold tracking-[0.1em] text-brand-gold-lt">
                    {c.num}
                  </div>
                </div>
                <div className="flex flex-1 flex-col px-6 pt-5 pb-6">
                  <div className="mb-2 text-[11.5px] font-semibold text-brand-ink-mute">{c.industry}</div>
                  <h3 className="mb-3 text-[15px] font-extrabold leading-[1.4] text-brand-navy">{c.title}</h3>
                  <div className="mb-1 text-[22px] font-extrabold leading-none text-brand-gold md:text-[24px]">{c.metric}</div>
                  <div className="mb-3 text-[11.5px] font-semibold text-brand-ink-sub">{c.sub}</div>
                  <p className="text-[12.5px] leading-[1.75] text-brand-ink-sub">{c.desc}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 text-center text-[11.5px] leading-[1.7] text-brand-ink-mute">
            ※ 業績には個人差があります。成果を保証するものではありません。
          </p>
          <div className="mt-8 text-center">
            <Link
              href="/cases"
              className="inline-flex items-center gap-2 rounded-md border-[1.5px] border-[#C9A961] bg-white px-7 py-3.5 text-[14px] font-bold text-[#1a3a6c] transition-all hover:-translate-y-0.5 hover:bg-[#FAF5EC]"
            >
              実績・事例をすべて見る <span className="text-lg">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============ §09 PLANS ============ */}
      <section id="plans" className="bg-white px-6 py-[80px] md:py-[100px]">
        <div className="mx-auto max-w-[1240px]">
          <div className="text-center">
            <span className="mb-3 inline-block text-[11px] font-bold tracking-[0.25em] text-brand-gold">
              SERVICE PLANS
            </span>
            <h2 className="mb-4 text-[30px] font-extrabold leading-[1.3] tracking-[-0.01em] text-brand-navy md:text-[42px]">
              <span className="text-brand-gold">4つ</span>のプラン
            </h2>
            <p className="mx-auto max-w-[760px] text-[14.5px] leading-[1.85] text-brand-ink-sub md:text-[16px]">
              あなたのフェーズに合わせて、最適なプランをご提案します。
            </p>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {plans.map((p, planIdx) => {
              const cs = planColorStyles[p.color];
              const planAnchor = ["plan-a", "plan-b", "plan-c", "plan-d"][planIdx] ?? "plan-a";
              return (
                <div
                  key={p.name}
                  className={`relative flex flex-col rounded-xl bg-white pt-9 px-6 pb-7 transition-all hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(13,32,44,0.10)] ${p.featured ? `border-2 ${cs.accent} shadow-[0_8px_32px_rgba(13,32,44,0.10)]` : "border border-brand-line shadow-[0_4px_18px_rgba(13,32,44,0.04)]"}`}
                >
                  <div className={`pointer-events-none absolute left-0 right-0 top-0 h-2 rounded-t-xl ${cs.topBar}`} />
                  {p.badge && (
                    <span className={`absolute -top-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full px-3.5 py-1 text-[11px] font-bold tracking-[0.05em] text-white shadow-[0_2px_8px_rgba(13,32,44,0.18)] ${p.badgeColor === "gold" ? "bg-brand-gold" : "bg-brand-cta"}`}>
                      {p.badge}
                    </span>
                  )}
                  <div className="mb-1.5 whitespace-nowrap text-[15px] font-extrabold leading-[1.4] tracking-[-0.02em] text-brand-navy md:text-[15.5px]">
                    {p.name}
                  </div>
                  <div className={`mb-4 inline-block w-fit rounded-full px-2 py-0.5 text-[10px] font-bold tracking-[0.1em] ${cs.tag}`}>
                    {p.tag}
                  </div>
                  <div className={`mb-1.5 whitespace-nowrap text-[22px] font-extrabold leading-tight tracking-[-0.02em] md:text-[23px] ${cs.price}`}>
                    {p.price}
                  </div>
                  <div className="mb-5 border-b border-dashed border-brand-line pb-5 text-[12px] text-brand-ink-mute">
                    {p.priceNote}
                  </div>
                  <p className="mb-5 flex-1 text-[13px] leading-[1.8] text-brand-ink-sub">{p.desc}</p>
                  <Link
                    href={`/plans#${planAnchor}`}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-md py-3 text-[13px] font-bold text-white transition-all ${cs.btn}`}
                  >
                    詳しく見る <span>→</span>
                  </Link>
                </div>
              );
            })}
          </div>
          <p className="mt-6 text-center text-[11px] text-brand-ink-mute">※料金はすべて税別表記。詳細はお問い合わせください。</p>
        </div>
      </section>

      {/* ============ §11 FAQ ============ */}
      <section id="faq" className="bg-brand-bg px-6 py-[80px] md:py-[100px]">
        <div className="mx-auto max-w-[1240px]">
          <div className="text-center">
            <span className="mb-3 inline-block text-[11px] font-bold tracking-[0.25em] text-brand-gold">
              FAQ
            </span>
            <h2 className="mb-12 text-[30px] font-extrabold leading-[1.3] tracking-[-0.01em] text-brand-navy md:text-[42px]">
              よくあるご質問
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {faqs.map((f, i) => (
              <details
                key={i}
                className="group h-fit overflow-hidden rounded-lg border border-brand-line bg-white shadow-[0_2px_8px_rgba(13,32,44,0.03)]"
              >
                <summary className="flex cursor-pointer list-none items-start gap-3 px-5 py-4 text-[13.5px] font-bold text-brand-navy transition-colors hover:bg-brand-gold-bg md:text-[14px]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-navy text-[11px] text-white">Q</span>
                  <span className="flex-1 leading-[1.55]">{f.q}</span>
                  <span className="ml-auto shrink-0 text-[22px] font-light text-brand-gold transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="px-5 pb-5 pl-[52px] text-[13px] leading-[1.85] text-brand-ink-sub">
                  {f.a}
                </div>
              </details>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md border-[1.5px] border-brand-navy bg-white px-7 py-3.5 text-[14px] font-bold text-brand-navy transition-all hover:bg-brand-navy hover:text-white"
            >
              すべての質問を見る <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============ §12 HOW IT WORKS ============ */}
      <section id="how-it-works" className="bg-white px-6 py-[80px] md:py-[100px]">
        <div className="mx-auto max-w-[1240px]">
          <div className="text-center">
            <span className="mb-3 inline-block text-[11px] font-bold tracking-[0.25em] text-brand-gold">
              WHAT HAPPENS NEXT
            </span>
            <h2 className="mb-4 text-[30px] font-extrabold leading-[1.3] tracking-[-0.01em] text-brand-navy md:text-[42px]">
              無料相談で<span className="text-brand-gold">何が起こるか</span>
            </h2>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {howCards.map((s, i) => (
              <article
                key={s.step}
                className="relative flex flex-col items-center rounded-xl border border-brand-line bg-white p-7 text-center shadow-[0_4px_18px_rgba(13,32,44,0.04)] transition-all hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(13,32,44,0.10)]"
              >
                <div className="mb-2 flex items-center gap-3">
                  <span className="rounded-full bg-brand-navy px-6 py-2.5 text-[17px] font-bold tracking-[0.1em] text-white">{s.step}</span>
                  <span className="text-[17px] font-bold tracking-[0.1em] text-brand-gold">{s.duration}</span>
                </div>
                <div className="mb-2 w-56 md:w-64">
                  <Image src={s.icon} alt={s.title} width={1536} height={1024} sizes="280px" className="h-auto w-full object-contain" />
                </div>
                <h3 className="mb-3 text-[18px] font-extrabold text-brand-navy">{s.title}</h3>
                <p className="text-[13px] leading-[1.85] text-brand-ink-sub">{s.desc}</p>
                {i < 2 && (
                  <div aria-hidden className="absolute -right-4 top-1/2 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-brand-gold text-white shadow-[0_4px_12px_rgba(184,136,48,0.45)] md:flex">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M3 7h8m0 0L7.5 3.5M11 7l-3.5 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                )}
              </article>
            ))}
          </div>
          {/* 下：2つの安心バッジ */}
          <div className="mx-auto mt-10 grid max-w-[760px] grid-cols-1 gap-3 md:grid-cols-2">
            <div className="flex items-start gap-3 rounded-md border border-brand-gold/40 bg-brand-gold-bg/50 px-5 py-4">
              <span className="text-[20px]">✓</span>
              <p className="text-[12.5px] leading-[1.7] text-brand-ink"><b className="text-brand-navy">ご相談だけでも歓迎です。</b>プランの押し売りはしません。</p>
            </div>
            <div className="flex items-start gap-3 rounded-md border border-brand-gold/40 bg-brand-gold-bg/50 px-5 py-4">
              <span className="text-[20px]">✓</span>
              <p className="text-[12.5px] leading-[1.7] text-brand-ink"><b className="text-brand-navy">「内製化に向かない」と判断した場合は、</b>その旨を正直にお伝えします。</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ §13 FINAL CTA ============ */}
      <section
        id="contact"
        className="relative overflow-hidden bg-gradient-to-br from-brand-navy-dk to-brand-navy px-6 py-[90px] text-white md:py-[120px]"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(218,178,101,0.18)_0%,transparent_60%)]" />
        <div className="relative z-10 mx-auto flex max-w-[860px] flex-col items-center text-center">
          <span className="mb-4 inline-block text-[12px] font-bold tracking-[0.3em] text-brand-gold-lt md:text-[13px]">
            CONTACT
          </span>
          <h2 className="mb-5 text-[32px] font-extrabold leading-[1.3] tracking-[-0.01em] md:text-[50px]">
            まずはお気軽にご相談ください
          </h2>
          <p className="mb-8 text-[15px] leading-[1.9] text-white/85 md:text-[17px]">
            完全無料・無理な営業は一切ありません。
          </p>
          <div className="mb-9 inline-block rounded-md border border-brand-cta bg-[rgba(232,113,66,0.15)] px-6 py-3 text-[13px] font-bold text-brand-gold-lt md:text-[14.5px]">
            📌 プランA「EC運用伴走プラン」は先着20社限定。残り枠を確認できます。
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:justify-center sm:gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 rounded-md bg-brand-cta px-10 py-4 text-[16px] font-bold text-white shadow-[0_4px_14px_rgba(232,113,66,0.4)] transition-all hover:-translate-y-0.5 hover:bg-brand-cta-dk"
            >
              無料相談を申し込む <span className="text-lg">→</span>
            </Link>
            <Link
              href="/cases"
              className="inline-flex items-center justify-center rounded-md border-[1.5px] border-white bg-transparent px-10 py-4 text-[16px] font-bold text-white transition-all hover:bg-white hover:text-brand-navy"
            >
              支援事例を見る
            </Link>
          </div>
          <div className="mt-9 flex flex-wrap justify-center gap-x-8 gap-y-3 text-[13px] text-white/75 md:text-[14px]">
            <span className="flex items-center gap-2"><span className="text-brand-gold-lt">●</span>所要時間：約60分</span>
            <span className="flex items-center gap-2"><span className="text-brand-gold-lt">●</span>オンライン対応</span>
            <span className="flex items-center gap-2"><span className="text-brand-gold-lt">●</span>提案まで完全無料</span>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================
   DIFFERENCE 比較表のセル値（記号＋補足 / テキスト）描画
   ============================================================ */
function DiffValue({
  cell,
  kb = false,
  symbolSize = "text-[30px]",
}: {
  cell: string;
  kb?: boolean;
  symbolSize?: string;
}) {
  const m = cell.match(/^([◯△×])(.*)$/);
  if (m) {
    const sym = m[1];
    const note = m[2];
    const symColor = sym === "×" ? "text-[#1a3a6c]" : "text-[#C9A961]";
    const symWeight = sym === "×" ? "font-bold" : "font-normal";
    return (
      <span className="flex flex-col items-center justify-center gap-1">
        <span className={`${symbolSize} ${symWeight} leading-none ${symColor}`}>{sym}</span>
        {note && (
          <span className="text-[12px] font-bold leading-tight text-[#C9A961]">
            {note.replace(/^\(/, "（").replace(/\)$/, "）")}
          </span>
        )}
      </span>
    );
  }
  const isHighlight = cell === "期限付き投資" || cell === "AI資産で継続";
  return (
    <span className={`text-[13.5px] ${kb ? "font-extrabold" : ""} ${isHighlight ? "text-[#C9A961]" : kb ? "text-[#1a3a6c]" : "text-[#4a5560]"}`}>
      {cell}
    </span>
  );
}

/* ============================================================
   Problem セクション用アイコン
   ============================================================ */
function ProblemIcon({ name }: { name: string }) {
  switch (name) {
    case "clock":
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
          <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "yen":
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
          <path d="M6 4l6 8 6-8M8 14h8M8 18h8M12 12v9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "user":
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="2" />
          <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "building":
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
          <ellipse cx="12" cy="6" rx="7" ry="2.5" stroke="currentColor" strokeWidth="2" />
          <path d="M5 6v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M5 12v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}

/* ============================================================
   §03 Promise 用ヘルパー：上3要素円・矢印・下4アイコン・SVG群
   ============================================================ */
function PromiseNode({
  icon,
  title,
  lines,
  variant,
}: {
  icon: PromiseIconName;
  title: string;
  lines: string[];
  variant: "dark" | "gold";
}) {
  const isGold = variant === "gold";
  return (
    <div
      className={`relative flex aspect-square w-full flex-col items-center justify-center rounded-full px-3 text-center md:px-4 lg:px-5 ${
        isGold
          ? "bg-[radial-gradient(circle_at_50%_30%,#F5C760_0%,#D7AA3B_55%,#A87A2A_100%)] text-white shadow-[0_14px_60px_rgba(215,170,59,0.55)] ring-1 ring-brand-gold-lt/40"
          : "bg-[radial-gradient(circle_at_50%_30%,#1d3550_0%,#0a1f30_60%,#001738_100%)] text-white shadow-[0_8px_30px_rgba(0,0,0,0.45)] ring-1 ring-white/8"
      }`}
    >
      <PromiseIcon
        name={icon}
        className={`mb-2 h-10 w-10 md:h-13 md:w-13 md:mb-3 lg:h-16 lg:w-16 ${isGold ? "text-white" : "text-brand-gold-lt"}`}
      />
      <div className={`text-[15px] font-extrabold leading-tight md:text-[19px] lg:text-[22px] ${isGold ? "text-white" : "text-white"}`}>
        {title}
      </div>
      <div className={`mt-2 space-y-0 text-[11.5px] leading-[1.55] md:text-[13.5px] lg:text-[15px] ${isGold ? "text-white/95" : "text-white/80"}`}>
        {lines.map((l) => (
          <div key={l}>{l}</div>
        ))}
      </div>
    </div>
  );
}

function PromiseArrow() {
  return (
    <div className="flex shrink-0 items-center text-brand-gold-lt">
      <svg width="40" height="22" viewBox="0 0 40 22" fill="none" aria-hidden>
        <path d="M0 5 L9 11 L0 17" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
        <path d="M16 5 L25 11 L16 17" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.75" />
        <path d="M32 5 L40 11 L32 17" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function PromiseFooterItem({
  icon,
  lines,
  divider,
}: {
  icon: PromiseIconName;
  lines: string[];
  divider?: boolean;
}) {
  return (
    <div
      className={`flex flex-col items-center justify-start px-4 py-5 text-center ${
        divider ? "border-l border-white/15" : ""
      }`}
    >
      <PromiseIcon
        name={icon}
        className="mb-3 h-10 w-10 text-brand-gold-lt md:h-12 md:w-12 lg:h-14 lg:w-14"
      />
      <div className="space-y-0 text-[14px] font-semibold leading-[1.6] text-white/95 md:text-[16px] lg:text-[18px]">
        {lines.map((l) => (
          <div key={l}>{l}</div>
        ))}
      </div>
    </div>
  );
}

type PromiseIconName =
  | "building"
  | "bridge"
  | "chart"
  | "brain"
  | "book"
  | "people"
  | "database";

function PromiseIcon({
  name,
  className = "",
}: {
  name: PromiseIconName;
  className?: string;
}) {
  const stroke = 1.7;
  switch (name) {
    case "building":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <rect x="6" y="3" width="12" height="18" rx="0.5" stroke="currentColor" strokeWidth={stroke} />
          {[6, 10, 14].map((y) =>
            [9, 12, 15].map((x) => (
              <rect key={`${x}-${y}`} x={x - 0.7} y={y - 0.7} width="1.4" height="1.4" fill="currentColor" />
            )),
          )}
          <rect x="10.7" y="18" width="2.6" height="3" stroke="currentColor" strokeWidth={stroke} />
        </svg>
      );
    case "bridge":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          {/* 吊橋：左右の塔 + ケーブル */}
          <line x1="5" y1="4" x2="5" y2="20" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" />
          <line x1="19" y1="4" x2="19" y2="20" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" />
          {/* メインケーブル（弧） */}
          <path d="M5 5 Q 12 14, 19 5" stroke="currentColor" strokeWidth={stroke} fill="none" strokeLinecap="round" />
          {/* 床版 */}
          <line x1="3" y1="17" x2="21" y2="17" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" />
          {/* 垂直ロープ */}
          {[7, 9.5, 12, 14.5, 17].map((x, i) => {
            const yTop = 5 + Math.abs(x - 12) * 1.0; // 弧に沿った高さ近似
            return <line key={i} x1={x} y1={yTop} x2={x} y2="17" stroke="currentColor" strokeWidth="1" opacity="0.7" />;
          })}
        </svg>
      );
    case "chart":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          {/* 棒グラフ＋上昇矢印 */}
          <rect x="4" y="14" width="3" height="6" stroke="currentColor" strokeWidth={stroke} />
          <rect x="9" y="10" width="3" height="10" stroke="currentColor" strokeWidth={stroke} />
          <rect x="14" y="6" width="3" height="14" stroke="currentColor" strokeWidth={stroke} />
          <path d="M19 6 L21 4 M21 4 L21 7 M21 4 L18 4" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "brain":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M9 4.5 C 6 4.5, 4 6.5, 4 9 C 4 10, 4.3 11, 5 11.5 C 4.3 12, 4 13, 4 14 C 4 16.5, 6 18.5, 9 18.5 C 9.5 19.5, 10.5 20, 12 20"
            stroke="currentColor"
            strokeWidth={stroke}
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M15 4.5 C 18 4.5, 20 6.5, 20 9 C 20 10, 19.7 11, 19 11.5 C 19.7 12, 20 13, 20 14 C 20 16.5, 18 18.5, 15 18.5 C 14.5 19.5, 13.5 20, 12 20"
            stroke="currentColor"
            strokeWidth={stroke}
            fill="none"
            strokeLinecap="round"
          />
          <path d="M12 4.5 L12 20" stroke="currentColor" strokeWidth="1" opacity="0.5" />
          {/* 回路 */}
          <circle cx="8" cy="10" r="0.9" fill="currentColor" />
          <circle cx="16" cy="13" r="0.9" fill="currentColor" />
          <path d="M8 10 L11 12 L16 13" stroke="currentColor" strokeWidth="1" />
        </svg>
      );
    case "book":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M4 5 Q 8 4, 12 6 Q 16 4, 20 5 L20 19 Q 16 18, 12 20 Q 8 18, 4 19 Z" stroke="currentColor" strokeWidth={stroke} fill="none" strokeLinejoin="round" />
          <path d="M12 6 L12 20" stroke="currentColor" strokeWidth={stroke} />
          <line x1="6.5" y1="9" x2="10" y2="9" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
          <line x1="6.5" y1="12" x2="10" y2="12" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
          <line x1="14" y1="9" x2="17.5" y2="9" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
          <line x1="14" y1="12" x2="17.5" y2="12" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
        </svg>
      );
    case "people":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          {/* 3人 */}
          <circle cx="12" cy="7.5" r="2.5" stroke="currentColor" strokeWidth={stroke} />
          <circle cx="6" cy="9" r="2" stroke="currentColor" strokeWidth={stroke} />
          <circle cx="18" cy="9" r="2" stroke="currentColor" strokeWidth={stroke} />
          <path d="M7.5 20 C 7.5 16.7, 9.5 14.5, 12 14.5 C 14.5 14.5, 16.5 16.7, 16.5 20" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" />
          <path d="M2 20 C 2 17.5, 4 15.5, 6 15.5" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" />
          <path d="M22 20 C 22 17.5, 20 15.5, 18 15.5" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" />
        </svg>
      );
    case "database":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <ellipse cx="12" cy="5" rx="7" ry="2.4" stroke="currentColor" strokeWidth={stroke} />
          <path d="M5 5 V 10 C 5 11.3, 8.1 12.4, 12 12.4 C 15.9 12.4, 19 11.3, 19 10 V 5" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" />
          <path d="M5 12 V 17 C 5 18.3, 8.1 19.4, 12 19.4 C 15.9 19.4, 19 18.3, 19 17 V 12" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" />
        </svg>
      );
  }
}

