import type { Metadata } from "next";
import { Noto_Sans_JP, Manrope, Zen_Kaku_Gothic_New } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingCTA } from "@/components/FloatingCTA";
import { Analytics } from "@/components/Analytics";

/* ============================================================
   Typography stack — Modern Gothic 編集デザイン
   - Latin display: Manrope（可変サンセリフ・編集感のあるグロテスク調）
   - Japanese display: Zen Kaku Gothic New（モダンで角に微妙な丸み、可読性高）
   - Body: Noto Sans JP（既存）
   font-display は Latin→Manrope, JP→Zen Kaku Gothic New でカスケード
   ============================================================ */
const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-body",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-display-latin",
  display: "swap",
});

const zenKakuGothicNew = Zen_Kaku_Gothic_New({
  subsets: ["latin"],
  weight: ["500", "700", "900"],
  variable: "--font-display-jp",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://knowledge-bridge.co.jp"),
  verification: {
    google: "TIntSTdszVFwpmVmr219_zykTiKpshlmI79icBMSpQs",
  },
  title: {
    default: "ナレッジブリッジ｜EC運営の知見を、仕組みごと社内へ移管する",
    template: "%s｜ナレッジブリッジ",
  },
  description:
    "施策履歴・判断基準・KPI・SOPを体系化し、原則12ヶ月で内製化可能な状態をつくるEC運営支援。運用代行・コンサルティング・機能別伴走支援。",
  openGraph: {
    siteName: "ナレッジブリッジ",
    type: "website",
    locale: "ja_JP",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${notoSansJP.variable} ${manrope.variable} ${zenKakuGothicNew.variable} ${notoSansJP.className}`}
    >
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingCTA />
        <Analytics />
      </body>
    </html>
  );
}
