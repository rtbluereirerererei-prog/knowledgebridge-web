"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navItems = [
  { href: "/#problem", label: "サービス内容" },
  { href: "/plans", label: "4つのプラン" },
  { href: "/#steps", label: "卒業ロードマップ" },
  { href: "/cases", label: "実績・事例" },
  { href: "/blog", label: "コラム" },
  { href: "/#faq", label: "よくある質問" },
  { href: "/company", label: "会社情報" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-line bg-white/96 backdrop-blur-md">
      <div className="mx-auto flex h-[78px] max-w-[1860px] items-center justify-between px-10">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <Image
            src="/logo-kb.png"
            alt="ナレッジブリッジ"
            width={1874}
            height={253}
            className="h-[44px] w-auto object-contain 2xl:h-[58px]"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-[16px] lg:flex xl:gap-[22px] 2xl:gap-[32px]">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="whitespace-nowrap text-[15px] font-medium text-brand-ink-sub transition-colors hover:text-brand-navy"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right CTA cluster (Desktop only) */}
        <div className="hidden items-center gap-3 lg:flex">
          <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border-[1.5px] border-brand-gold bg-white px-4 py-2 text-[13px] font-bold text-brand-navy">
            プラン残り <span className="text-[17px] font-extrabold text-brand-gold">7</span>枠
          </span>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-brand-cta px-7 py-3 text-[14px] font-bold text-white shadow-[0_2px_8px_rgba(232,113,66,0.25)] transition-all hover:bg-brand-cta-dk hover:-translate-y-px"
          >
            無料相談を申し込む <span className="text-base">→</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="p-2 lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="メニューを開く"
        >
          <div className="flex w-6 flex-col gap-1.5">
            <span
              className={`block h-0.5 bg-brand-navy transition-transform ${isOpen ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`block h-0.5 bg-brand-navy transition-opacity ${isOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-0.5 bg-brand-navy transition-transform ${isOpen ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </div>
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <nav className="flex flex-col gap-4 border-t border-brand-line bg-white px-6 py-4 lg:hidden">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[14px] font-medium text-brand-ink hover:text-brand-navy"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="rounded-md bg-brand-cta px-[22px] py-3 text-center text-[14px] font-bold text-white"
            onClick={() => setIsOpen(false)}
          >
            無料相談
          </Link>
        </nav>
      )}
    </header>
  );
}
