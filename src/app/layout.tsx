import type { Metadata } from "next";
import { Playfair_Display, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/sections/Header";

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://rotorua-ultra.vercel.app'),
  title: "Rotorua Ultra-Guide | The Honest Travel Guide",
  description: "No travel-brochure fluff. Just the raw, geothermal truth about Rotorua, New Zealand. Real-time wind tracking, trap vs treasure reviews, and hidden local gems.",
  keywords: ["Rotorua", "New Zealand", "travel guide", "geothermal", "honest reviews", "things to do"],
  authors: [{ name: "Te Mana" }],
  openGraph: {
    title: "Rotorua Ultra-Guide | The Honest Travel Guide",
    description: "No travel-brochure fluff. Just the raw, geothermal truth about Rotorua.",
    url: "https://rotorua-ultra.vercel.app",
    siteName: "Rotorua Ultra",
    locale: "en_NZ",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Rotorua Ultra-Guide",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rotorua Ultra-Guide | The Honest Travel Guide",
    description: "No travel-brochure fluff. Just the raw, geothermal truth.",
    creator: "@temana_png",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen bg-[#0a0a0a] text-white antialiased">
        <div className="noise-overlay" />
        <Header />
        {children}
      </body>
    </html>
  );
}