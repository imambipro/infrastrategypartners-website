import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SubscribeProvider } from "@/components/Subscribe";
import { SmoothScroll } from "@/components/SmoothScroll";
import { site } from "@/lib/site";
import { media } from "@/lib/media";

export const metadata: Metadata = {
  title: { default: site.name, template: `%s – ${site.name}` },
  description: "Where we drive sustainable infrastructure solutions that build communities, foster growth, and improve lives globally.",
  icons: { icon: media(site.favicon) },
};

export const viewport: Viewport = { themeColor: "#222222", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-black focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
        <SubscribeProvider>
          <SmoothScroll />
          <Header />
          <main id="content">{children}</main>
          <Footer />
        </SubscribeProvider>
      </body>
    </html>
  );
}
