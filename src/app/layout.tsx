import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import type { ReactNode } from "react";
import { SITE_CONFIG, SITE_URL } from "@/data/site";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8ff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0c" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "PJN Technologies | Digital Transformation & Tech Solutions",
    template: "%s",
  },
  description:
    "Leading digital transformation company offering custom technology, AI solutions, web design, and digital marketing services globally.",
  authors: [{ name: SITE_CONFIG.legalName }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  verification: {
    google: SITE_CONFIG.googleVerification,
  },
  icons: {
    icon: "/assets/logo4.png",
    apple: "/assets/logo4.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "PJN Technologies | Digital Transformation & Tech Solutions",
    description:
      "Leading digital transformation company offering custom technology, AI solutions, web design, and digital marketing services globally.",
    url: SITE_URL,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: "/assets/logo-main.png",
        width: 1200,
        height: 630,
        alt: "PJN Technologies — Digital Transformation & Tech Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PJN Technologies | Digital Transformation & Tech Solutions",
    description:
      "Leading digital transformation company offering custom technology, AI solutions, web design, and digital marketing services globally.",
    images: ["/assets/logo-main.png"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-US"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <GoogleTagManager gtmId={SITE_CONFIG.gtmId} />
      <body className="min-h-screen flex flex-col bg-[#faf8ff] text-slate-900 dark:bg-[#0b0b0c] dark:text-[#fafafa] antialiased selection:bg-purple-500/20">
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1 min-w-0 overflow-x-clip">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
