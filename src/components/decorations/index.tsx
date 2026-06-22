import type { SVGProps } from "react";

/**
 * 背景装飾SVG。mockup.html の blob 定義をベースに、
 * 完成イメージ画像に合わせた装飾を追加。すべて解像度非依存。
 */

/* ヒーロー左上：オレンジのグラデ楕円（mockup.html blob-orange-tl） */
export function BlobOrangeGradient({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 220 220" fill="none" className={className} aria-hidden {...props}>
      <ellipse
        cx="110"
        cy="110"
        rx="100"
        ry="55"
        fill="url(#blob-og1)"
        transform="rotate(-20 110 110)"
      />
      <defs>
        <linearGradient id="blob-og1" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#FBB040" />
          <stop offset="1" stopColor="#F18A1F" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ヒーロー右上：黄色い円（mockup.html blob-yellow-tr） */
export function BlobYellowCircle({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 180 180" fill="none" className={className} aria-hidden {...props}>
      <circle cx="90" cy="90" r="85" fill="#FFD24D" fillOpacity="0.5" />
    </svg>
  );
}

/* 青い楕円（写真の下などに敷く装飾） */
export function BlobBlueOval({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 130" fill="none" className={className} aria-hidden {...props}>
      <ellipse cx="100" cy="65" rx="95" ry="58" fill="#5B8FD9" fillOpacity="0.55" />
    </svg>
  );
}

/* 右上にはみ出すオレンジのクォーターサークル */
export function OrangeQuarter({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 200" fill="none" className={className} aria-hidden {...props}>
      <path d="M200 0 A200 200 0 0 1 0 200 L0 0 Z" fill="#FBB040" fillOpacity="0.55" />
    </svg>
  );
}

/* 淡いピンクのブロブ */
export function BlobPinkSoft({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 240 200" fill="none" className={className} aria-hidden {...props}>
      <path
        d="M188 28C214 50 232 92 218 130C204 168 160 188 116 192C72 196 30 178 14 140C-2 102 12 56 50 32C88 8 162 6 188 28Z"
        fill="#FFD9E0"
        fillOpacity="0.7"
      />
    </svg>
  );
}

/* 淡いオレンジのブロブ */
export function BlobOrangeSoft({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 220 200" fill="none" className={className} aria-hidden {...props}>
      <path
        d="M170 26C200 46 214 88 206 126C198 164 168 184 126 190C84 196 40 184 20 148C0 112 8 60 44 34C80 8 140 6 170 26Z"
        fill="#FFE9CC"
        fillOpacity="0.85"
      />
    </svg>
  );
}

/* ドット格子（色指定可） */
type DotsColor = "orange" | "blue" | "teal";

export function DotsGrid({
  color = "orange",
  rows = 5,
  cols = 5,
  className,
  ...props
}: SVGProps<SVGSVGElement> & { color?: DotsColor; rows?: number; cols?: number }) {
  const fill = { orange: "#F18A1F", blue: "#2C5BA8", teal: "#4CAF7A" }[color];
  const gap = 14;
  const r = 3;
  const width = (cols - 1) * gap + r * 2;
  const height = (rows - 1) * gap + r * 2;
  const dots = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      dots.push(
        <circle key={`${x}-${y}`} cx={r + x * gap} cy={r + y * gap} r={r} />,
      );
    }
  }
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      fill={fill}
      fillOpacity="0.55"
      className={className}
      aria-hidden
      {...props}
    >
      {dots}
    </svg>
  );
}

/* サービスセクション左の人物イラスト（ノートPCを持つ女性） */
export function IllustWomanLaptop({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 240" fill="none" className={className} aria-hidden {...props}>
      <ellipse cx="100" cy="210" rx="70" ry="14" fill="#1B2C5C" fillOpacity="0.08" />
      {/* 髪・頭 */}
      <path d="M70 70C70 48 86 34 100 34C114 34 130 48 130 70L130 98L70 98Z" fill="#1B2C5C" />
      <circle cx="100" cy="72" r="22" fill="#F4D4B8" />
      <path
        d="M76 66C76 50 86 44 100 44C114 44 124 50 124 64C118 62 110 64 100 64C90 64 82 62 76 66Z"
        fill="#1B2C5C"
      />
      {/* 体 */}
      <path d="M60 188C60 144 78 120 100 120C122 120 140 144 140 188Z" fill="#F18A1F" />
      {/* 腕 */}
      <path
        d="M66 150C62 164 66 176 82 184"
        stroke="#F18A1F"
        strokeWidth="15"
        strokeLinecap="round"
      />
      <path
        d="M134 150C138 164 134 176 118 184"
        stroke="#F18A1F"
        strokeWidth="15"
        strokeLinecap="round"
      />
      {/* ノートPC */}
      <rect x="60" y="172" width="80" height="44" rx="4" fill="#1B2C5C" />
      <rect x="67" y="178" width="66" height="32" rx="2" fill="#DCE7F7" />
      <rect x="50" y="214" width="100" height="9" rx="4.5" fill="#2C5BA8" />
    </svg>
  );
}
