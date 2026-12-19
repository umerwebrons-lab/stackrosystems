import type { Metadata, Viewport } from "next";
import { Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";

const instrument = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"] });
const jb = JetBrains_Mono({ variable: "--font-jb", subsets: ["latin"], weight: ["400", "500"] });

const bp = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  icons: { icon: [{ url: `${bp}/brand/icon-color-light-bg-128.png`, sizes: "128x128" }], apple: `${bp}/brand/icon-color-light-bg-256.png` },
  openGraph: { title: site.name, description: site.description, siteName: site.name, type: "website", images: [{ url: `${site.url}/brand/social-card.png`, width: 1200, height: 630, alt: site.title }] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#ffffff" }, { media: "(prefers-color-scheme: dark)", color: "#0b0c10" }],
};

const orgData = JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url, description: site.description, logo: `${site.url}/brand/icon-color-light-bg-512.png`, slogan: site.tagline });

// Runs before first paint: applies saved or system theme so there is no flash.
const themeInit = `try{var t=localStorage.getItem("theme");if(!t){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${instrument.variable} ${jb.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeInit }} /></head>
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-fg focus:px-3 focus:py-2 focus:text-bg">Skip to content</a>
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: orgData }} />
      </body>
    </html>
  );
}
