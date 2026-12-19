import type { Metadata, Viewport } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { QuoteProvider } from "@/context/QuoteContext";
import { site } from "@/data/site";
import "./globals.css";
import FloatingActions from "@/components/layout/FloatingActions";

export const metadata: Metadata = {
  title: { default: site.title, template: "%s | MABCS" },
  description: site.description,
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: site.themeColor,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700;800&family=Barlow:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <QuoteProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <FloatingActions />
        </QuoteProvider>
      </body>
    </html>
  );
}
