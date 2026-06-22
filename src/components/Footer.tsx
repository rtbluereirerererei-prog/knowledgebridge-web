import Image from "next/image";
import Link from "next/link";

const footerNav = [
  { href: "/#problem", label: "課題" },
  { href: "/#diff", label: "私たちの違い" },
  { href: "/#plans", label: "プラン" },
  { href: "/cases", label: "事例" },
  { href: "/#faq", label: "FAQ" },
  { href: "/company", label: "会社概要" },
  { href: "/blog", label: "お役立ち情報" },
  { href: "/privacy", label: "プライバシーポリシー" },
];

export function Footer() {
  return (
    <footer className="bg-brand-navy-dk py-[30px] text-white">
      <div className="mx-auto max-w-[1344px] px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-2">
            <Image
              src="/logo-white.png"
              alt="ナレッジブリッジ"
              width={180}
              height={60}
              className="h-8 w-auto object-contain"
            />
            <span className="text-[10px] font-normal text-white/65">
              EC運営の味方に、あなたのそばに。
            </span>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {footerNav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-[12px] text-white/80 transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <p className="mt-4 text-center text-[11px] text-white/55">
          © 2026 ナレッジブリッジ All rights reserved.
        </p>
      </div>
    </footer>
  );
}
