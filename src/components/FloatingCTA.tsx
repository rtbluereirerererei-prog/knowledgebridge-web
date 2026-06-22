import Link from "next/link";

export function FloatingCTA() {
  return (
    <div className="fixed bottom-4 left-0 right-0 z-40 flex justify-center px-4 md:hidden">
      <Link
        href="/contact"
        className="w-full max-w-sm rounded-md bg-brand-cta py-3.5 text-center text-[14px] font-bold text-white shadow-[0_4px_14px_rgba(232,113,66,0.4)] transition-colors hover:bg-brand-cta-dk"
      >
        無料相談を申し込む
      </Link>
    </div>
  );
}
