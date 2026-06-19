import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/smooth-scroll";

const display = Sora({
  variable: "--ff-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const body = Inter({
  variable: "--ff-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://recraft.bar"),
  title: "Recraft — An Intimate Cocktail House",
  description:
    "A dark, intimate cocktail house set inside a converted vintage home. Low light, aged wood and brick, and hand-crafted cocktails — refined, unpretentious, timeless.",
  keywords: [
    "Recraft",
    "cocktail bar",
    "speakeasy",
    "craft cocktails",
    "dark luxury bar",
  ],
  openGraph: {
    title: "Recraft — An Intimate Cocktail House",
    description:
      "Hand-crafted cocktails in a converted vintage house. Dark, intimate, refined.",
    type: "website",
    url: "https://recraft.bar",
    siteName: "Recraft",
  },
  twitter: {
    card: "summary_large_image",
    title: "Recraft — An Intimate Cocktail House",
    description: "Hand-crafted cocktails in a converted vintage house.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-screen antialiased">
        <SmoothScroll>{children}</SmoothScroll>
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
