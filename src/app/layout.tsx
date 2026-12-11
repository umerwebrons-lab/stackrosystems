import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";

const grotesk = Space_Grotesk({ variable: "--font-grotesk", subsets: ["latin"] });
const jb = JetBrains_Mono({ variable: "--font-jb-mono", subsets: ["latin"] });

const bp = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  icons: { icon: [{ url: `${bp}/brand/icon-color-light-bg-128.png`, sizes: "128x128" }], apple: `${bp}/brand/icon-color-light-bg-256.png` },
  openGraph: { title: site.name, description: site.description, siteName: site.name, type: "website", images: [`${site.url}/brand/stacked-color-light-bg-1600.png`] },
};
export const viewport: Viewport = { themeColor: "#0a0b10" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${grotesk.variable} ${jb.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-cyan focus:px-3 focus:py-2 focus:text-ink">Skip to content</a>
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
