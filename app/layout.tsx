import type { Metadata, Viewport } from "next";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { noscriptRevealStyle } from "@/components/motion/Reveal";
import { StructuredData } from "@/components/StructuredData";
import { titillium } from "@/lib/fonts";
import { siteMetadata } from "@/lib/metadata";
import "./globals.css";

export const metadata: Metadata = siteMetadata;

export const viewport: Viewport = {
  themeColor: "#1f4c9c",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl" className={`${titillium.variable} antialiased`}>
      <head>
        <noscript>
          <style>{noscriptRevealStyle}</style>
        </noscript>
        <StructuredData />
      </head>
      <body className="min-h-dvh font-sans">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
