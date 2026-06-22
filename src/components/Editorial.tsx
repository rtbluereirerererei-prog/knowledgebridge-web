"use client";

import {
  type CSSProperties,
  type ElementType,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

/* ============================================================
   Editorial.tsx — 編集デザイン専用の薄いクライアント部品群
   - <RevealWords>: 見出しを文字／単語単位で順次フェードイン
   - <CountUp>: viewport 進入時に数字を 0→値 にカウントアップ
   ============================================================ */

/* ----------------------------------------------------------------
   <RevealWords>
   children の文字列を「日本語は1文字単位／半角英数字は単語単位」に分解し、
   data-w 属性と --w-index を付与した <span> 群として描画する。
   viewport 進入で .is-in-view を付与 → CSS keyframes 経由でアニメ。
   ---------------------------------------------------------------- */
type RevealWordsProps = {
  children: string;
  /** 1ステップあたりの遅延（CSS変数 --w-index に掛ける）。CSS側は 0.08s */
  className?: string;
  /** タグ名（h1/h2/span 等） */
  as?: ElementType;
  /** 1回だけアニメーション（再進入で再生しない） */
  once?: boolean;
};

export function RevealWords({
  children,
  className = "",
  as = "span",
  once = true,
}: RevealWordsProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setInView(true);
            if (once) io.unobserve(e.target);
          } else if (!once) {
            setInView(false);
          }
        }
      },
      { threshold: 0.25, rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [once]);

  // 文字列を分解：日本語(全角)は1文字、半角英数字は単語ごとに連結
  const tokens = splitForReveal(children);

  const Tag = as as ElementType;
  return (
    <Tag
      ref={ref as never}
      className={`reveal-words ${inView ? "is-in-view" : ""} ${className}`}
    >
      {tokens.map((tok, i) => (
        <span
          key={`${i}-${tok}`}
          data-w
          style={{ "--w-index": i } as CSSProperties}
        >
          {tok === " " ? " " : tok}
        </span>
      ))}
    </Tag>
  );
}

/** 日本語(CJK)→1文字 / 半角英数字→1単語 / 空白→保持 */
function splitForReveal(text: string): string[] {
  // 行頭・末の改行と連続空白は1スペースに正規化
  const t = text.replace(/\s+/g, " ");
  const out: string[] = [];
  let buf = "";
  const flushBuf = () => {
    if (buf) {
      out.push(buf);
      buf = "";
    }
  };
  for (const ch of t) {
    if (/[　-〿぀-ヿ一-龯＀-￯]/.test(ch)) {
      // 日本語：単独
      flushBuf();
      out.push(ch);
    } else if (ch === " ") {
      flushBuf();
      out.push(" ");
    } else {
      // 半角英数記号は単語にまとめる
      buf += ch;
    }
  }
  flushBuf();
  return out;
}

/* ----------------------------------------------------------------
   <CountUp>
   viewport 進入で 0 → end までイージング付きでカウント。
   桁区切りカンマ・接尾辞・万円単位など装飾は呼び出し側で組み立てる。
   ---------------------------------------------------------------- */
type CountUpProps = {
  end: number;
  duration?: number; // ms
  className?: string;
  format?: (n: number) => string;
  suffix?: ReactNode;
  prefix?: ReactNode;
};

export function CountUp({
  end,
  duration = 1600,
  className = "",
  format,
  suffix,
  prefix,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setValue(end);
      setStarted(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && !started) {
            setStarted(true);
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.4 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [end, started]);

  useEffect(() => {
    if (!started) return;
    // prefers-reduced-motion 時は即値表示
    const mql = typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;
    if (mql?.matches) {
      setValue(end);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(eased * end));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, end, duration]);

  const display = format ? format(value) : value.toLocaleString("ja-JP");

  return (
    <span ref={ref} className={`tabular-num ${className}`}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
