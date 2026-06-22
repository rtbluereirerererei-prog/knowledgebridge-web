import type { ReactNode, SVGProps } from "react";

/**
 * mockup.html のインラインSVG定義をそのまま React コンポーネント化したもの。
 * パス・座標・配色は mockup.html と完全一致させている。
 */

/* ===== Laurel badge（ヒーローの実績バッジ 40x40） ===== */
export function LaurelBadge({
  children,
  className,
  ...props
}: SVGProps<SVGSVGElement> & { children?: ReactNode }) {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden
      {...props}
    >
      <path d="M8 14C6 18 6 24 10 28L12 26C9 23 9 18 11 15Z" fill="#FFD24D" />
      <path d="M32 14C34 18 34 24 30 28L28 26C31 23 31 18 29 15Z" fill="#FFD24D" />
      {children}
    </svg>
  );
}

export function LaurelText({ label }: { label: string }) {
  return (
    <LaurelBadge>
      <text
        x="20"
        y="24"
        textAnchor="middle"
        fontSize="9"
        fontWeight="700"
        fill="#F18A1F"
      >
        {label}
      </text>
    </LaurelBadge>
  );
}

export function LaurelDot() {
  return (
    <LaurelBadge>
      <circle cx="20" cy="20" r="5" fill="#F18A1F" />
    </LaurelBadge>
  );
}

/* ===== Check（チェックリスト 18x18） ===== */
export function CheckCircle({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      className={className}
      aria-hidden
      {...props}
    >
      <circle cx="9" cy="9" r="9" fill="#F18A1F" />
      <path
        d="M5 9.5L7.5 12L13 6.5"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ===== Reason icon（48x48） ===== */
export function ReasonIcon({
  variant,
  className,
  ...props
}: SVGProps<SVGSVGElement> & { variant: 1 | 2 }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden
      {...props}
    >
      {variant === 1 ? (
        <>
          <circle cx="24" cy="16" r="7" fill="#F18A1F" />
          <path
            d="M10 38C10 31 16 27 24 27C32 27 38 31 38 38"
            fill="#F18A1F"
          />
          <circle cx="36" cy="14" r="4" fill="#FBB040" />
        </>
      ) : (
        <>
          <circle cx="24" cy="16" r="7" fill="#2C5BA8" />
          <path
            d="M10 38C10 31 16 27 24 27C32 27 38 31 38 38"
            fill="#2C5BA8"
          />
          <path
            d="M34 8L40 14M40 8L34 14"
            stroke="#FBB040"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}

/* ===== Plan icon（プランカードのアイコン 24x24） ===== */
export function PlanIcon({
  variant,
  className,
  ...props
}: SVGProps<SVGSVGElement> & { variant: "orange" | "blue" | "green" }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
      {...props}
    >
      {variant === "orange" && (
        <>
          <rect x="4" y="3" width="14" height="18" rx="2" fill="#F18A1F" />
          <path
            d="M7 8H15M7 12H15M7 16H12"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle
            cx="18"
            cy="18"
            r="4"
            fill="#FBB040"
            stroke="white"
            strokeWidth="1.5"
          />
          <path
            d="M18 16V20M16 18H20"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </>
      )}
      {variant === "blue" && (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" fill="#2C5BA8" />
          <path
            d="M7 12L10 15L17 8"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
      {variant === "green" && (
        <>
          <rect x="3" y="4" width="18" height="16" rx="2" fill="#4CAF7A" />
          <path
            d="M7 9L10 12L17 5"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7 15H17M7 18H14"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}

/* ===== Flow step icon（56x56・ペールオレンジ角丸背景つき） ===== */
export function FlowIcon({
  step,
  className,
  ...props
}: SVGProps<SVGSVGElement> & { step: 1 | 2 | 3 | 4 | 5 }) {
  return (
    <svg
      viewBox="0 0 56 56"
      fill="none"
      className={className}
      aria-hidden
      {...props}
    >
      <rect x="6" y="6" width="44" height="44" rx="12" fill="#FFE9CC" />
      {step === 1 && (
        <path
          d="M18 22H38M18 28H32M18 34H26"
          stroke="#F18A1F"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      )}
      {step === 2 && (
        <>
          <circle cx="28" cy="24" r="6" stroke="#F18A1F" strokeWidth="2.5" />
          <path
            d="M18 40C18 34 22 31 28 31C34 31 38 34 38 40"
            stroke="#F18A1F"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </>
      )}
      {step === 3 && (
        <>
          <path
            d="M18 22L24 28L38 14"
            stroke="#F18A1F"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="18"
            y="32"
            width="20"
            height="8"
            rx="2"
            stroke="#F18A1F"
            strokeWidth="2.5"
          />
        </>
      )}
      {step === 4 && (
        <>
          <path
            d="M16 36C16 30 20 26 28 26C36 26 40 30 40 36"
            stroke="#F18A1F"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="22" cy="20" r="4" fill="#F18A1F" />
          <circle cx="34" cy="20" r="4" fill="#F18A1F" />
        </>
      )}
      {step === 5 && (
        <>
          <path
            d="M16 36C16 30 20 26 28 26C36 26 40 30 40 36"
            stroke="#F18A1F"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="28" cy="20" r="6" stroke="#F18A1F" strokeWidth="2.5" />
        </>
      )}
    </svg>
  );
}

/* ===== Flow arrow（16x16） ===== */
export function FlowArrow({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className={className}
      aria-hidden
      {...props}
    >
      <path
        d="M3 8H13M9 4L13 8L9 12"
        stroke="#F18A1F"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ===== Footer CTA のキャラクター（80x80） ===== */
export function FooterCharacter({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="80"
      height="80"
      viewBox="0 0 80 80"
      fill="none"
      className={className}
      aria-hidden
      {...props}
    >
      <circle cx="40" cy="40" r="38" fill="#FFFFFF" fillOpacity="0.15" />
      <circle cx="32" cy="28" r="8" fill="white" />
      <circle cx="50" cy="32" r="6" fill="white" fillOpacity="0.7" />
      <path d="M14 70C14 56 24 48 32 48C40 48 50 56 50 70" fill="white" />
      <path
        d="M40 70C40 60 46 54 52 54C58 54 64 60 64 70"
        fill="white"
        fillOpacity="0.7"
      />
    </svg>
  );
}
