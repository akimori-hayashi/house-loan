import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://house-loan.vercel.app";

export const metadata: Metadata = {
  title: "住宅ローン返済シミュレーター｜毎月の返済額を無料計算",
  description:
    "借入金額・金利・返済期間を入力するだけで毎月の返済額・総返済額を即計算。金利シナリオ比較やAIによる返済プラン解説機能付き。",
  keywords: [
    "住宅ローン",
    "返済シミュレーター",
    "毎月返済額",
    "住宅ローン計算",
    "金利比較",
    "元利均等",
    "元金均等",
    "住宅ローン計算機",
    "無料シミュレーション",
  ],
  authors: [{ name: "住宅ローン返済シミュレーター" }],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: siteUrl,
    siteName: "住宅ローン返済シミュレーター",
    title: "住宅ローン返済シミュレーター｜毎月の返済額を無料計算",
    description:
      "借入金額・金利・返済期間を入力するだけで毎月の返済額・総返済額を即計算。金利シナリオ比較やAIによる返済プラン解説機能付き。",
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "住宅ローン返済シミュレーター",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "住宅ローン返済シミュレーター｜毎月の返済額を無料計算",
    description:
      "借入金額・金利・返済期間を入力するだけで毎月の返済額・総返済額を即計算。",
    images: [`${siteUrl}/og-image.png`],
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
