import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Khushal Dangar | CS & AI Builder",
  description:
    "Portfolio of Khushal Dangar, an incoming CS & AI student building useful products, AI tools, and internet-native projects.",
  keywords: [
    "Khushal Dangar",
    "computer science",
    "artificial intelligence",
    "Next.js developer",
    "student developer",
    "product builder",
  ],
  authors: [{ name: "Khushal Dangar" }],
  openGraph: {
    title: "Khushal Dangar | CS & AI Builder",
    description:
      "Building useful products, AI tools, and internet-native projects.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Khushal Dangar | CS & AI Builder",
    description:
      "Building useful products, AI tools, and internet-native projects.",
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
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
