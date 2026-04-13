import { Geist, Geist_Mono, Orbitron } from "next/font/google";
import "./globals.css";
import { getRootMetadata } from "@/lib/seo";
import { SeoJsonLd } from "@/components/cyber-tribe/SeoJsonLd";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const display = Orbitron({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata = getRootMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="az"
      className={`${geistSans.variable} ${geistMono.variable} ${display.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#07070c]">
        <SeoJsonLd />
        {children}
      </body>
    </html>
  );
}
