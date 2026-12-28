import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { SITE_NAME, SITE_URL } from "../lib/site";
import { buildSearchIndex } from "../lib/menu/search-index";

const display = localFont({
  src: "../node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2",
  variable: "--font-display",
  weight: "400",
  display: "swap",
});
const sans = localFont({
  src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  variable: "--font-copy",
  weight: "100 1000",
  display: "swap",
});

export const viewport: Viewport = { themeColor: "#fffaf2" };
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description: "An independent guide to Whataburger menu prices, calories, breakfast hours and nutrition.",
  formatDetection: { telephone: false, address: false, date: false, email: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${sans.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-60 focus:bg-white focus:p-3">Skip to main content</a>
        <Header index={buildSearchIndex()} />
        <main id="main" className="site-width flex-1 py-7">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
