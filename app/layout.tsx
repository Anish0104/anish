import type { Metadata } from "next";
import { Caveat } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteCompanion from "@/components/companion/SiteCompanion";
import SiteFooter from "@/components/SiteFooter";
import WallBackground from "@/components/WallBackground";
import ThemeScript from "@/components/ThemeScript";
import CustomCursor from "@/components/CustomCursor";

const caveat = Caveat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-caveat",
});

// Bricolage Grotesque (SIL OFL 1.1), self-hosted so the build never depends on Google Fonts.
const display = localFont({
  src: "./fonts/BricolageGrotesque.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--font-display",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://anishshirodkar.me"),
  title: {
    default: "Anish Shirodkar",
    template: "%s · Anish Shirodkar",
  },
  description:
    "Anish Shirodkar, MS Computer Science student at Rutgers focused on ML and AI engineering: clinical transformers, retrieval, and agent evaluation.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Anish Shirodkar",
    description:
      "MS Computer Science student at Rutgers focused on ML and AI engineering.",
    type: "website",
    url: "/",
    siteName: "Anish Shirodkar",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${caveat.variable} ${display.variable}`}>
      <body className="min-h-dvh bg-bg text-text">
        <ThemeScript />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-3 focus:py-2 focus:font-mono focus:text-sm focus:text-accent focus:shadow-lift"
        >
          Skip to content
        </a>
        <WallBackground />
        <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-shell flex-col px-5 sm:px-8 lg:px-10">
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <SiteCompanion />
        </div>
        <CustomCursor />
      </body>
    </html>
  );
}
