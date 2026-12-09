import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const SITE_URL = "https://omar-wb.vercel.app/";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "0M4R | WordPress & Next.js Developer, Web Development & Hosting",
    template: "%s | 0M4R",
  },
  description:
    "Omar (0M4R) is an all-rounder developer and programmer specializing in WordPress development, Next.js web applications, custom coding, speed optimization, and managed hosting.",
  keywords: [
    "0M4R",
    "Omar Developer",
    "WordPress Developer",
    "Next.js Developer",
    "All Rounder Developer",
    "Web Development",
    "Managed Web Hosting",
    "WordPress Malware Removal",
    "Core Web Vitals Optimization",
  ],
  authors: [{ name: "Omar", url: SITE_URL }],
  creator: "Omar (0M4R)",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "0M4R | WordPress & Next.js Developer, Web Development & Hosting",
    description:
      "All-rounder developer and programmer for WordPress, Next.js, web development, performance tuning, and hosting.",
    url: SITE_URL,
    siteName: "0M4R",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "0M4R - WordPress, Next.js Development & Hosting",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "0M4R | WordPress & Next.js Developer & Hosting",
    description:
      "WordPress, Next.js, custom development, and hosting by Omar (0M4R).",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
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
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body
  suppressHydrationWarning
  className="flex min-h-full flex-col bg-neutral-950 font-sans text-neutral-100"
>
        {children}
      </body>
    </html>
  );
}