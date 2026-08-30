import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

function resolveSiteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (raw) {
    try {
      return new URL(raw).toString();
    } catch {
      // Fall through to the default below if the env var is set but malformed.
    }
  }

  return "https://example.com";
}

const siteUrl = resolveSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Fashion Hub | Premium Fashion & Accessories in Pakistan",
    template: "%s | Fashion Hub",
  },
  description:
    "Shop premium ladies & mens fashion, electronics and accessories at Fashion Hub. Order easily via WhatsApp with cash on delivery available across Pakistan.",
  keywords: [
    "Fashion Hub",
    "online shopping Pakistan",
    "ladies dresses",
    "mens kurta",
    "fashion accessories",
  ],
  authors: [{ name: "Umair Rabi" }],
  openGraph: {
    title: "Fashion Hub | Premium Fashion & Accessories",
    description:
      "Shop premium ladies & mens fashion, electronics and accessories. Order easily via WhatsApp.",
    url: siteUrl,
    siteName: "Fashion Hub",
    locale: "en_PK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fashion Hub | Premium Fashion & Accessories",
    description:
      "Shop premium ladies & mens fashion, electronics and accessories. Order easily via WhatsApp.",
  },
  icons: {
    icon: "/favicon.ico",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
