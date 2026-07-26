import { Toaster } from "react-hot-toast";
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import AuthProvider from "@/components/AuthProvider";
import { GoogleAnalytics } from "@next/third-parties/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://creator-8qvii71mg-centuryboys.vercel.app"), // change later if needed

  title: {
    default: "CreatorAI",
    template: "%s | CreatorAI",
  },

  description:
    "Generate YouTube scripts, titles, descriptions, hashtags, captions and AI content in seconds with CreatorAI.",

  keywords: [
    "AI",
    "YouTube AI",
    "Script Generator",
    "Content Creator",
    "CreatorAI",
    "AI Caption Generator",
    "YouTube SEO",
    "Hashtag Generator",
  ],

  authors: [{ name: "CreatorAI" }],

  creator: "CreatorAI",

  openGraph: {
    title: "CreatorAI",
    description:
      "AI-powered content creation workspace for YouTube creators.",
    siteName: "CreatorAI",
    type: "website",
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: "CreatorAI",
    description:
      "Generate YouTube content with AI in seconds.",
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
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body>
        <Script
  async
  strategy="afterInteractive"
  src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7785080662220549"
  crossOrigin="anonymous"
/>
  <AuthProvider>
    {children}
  </AuthProvider>

  <Toaster
    position="top-right"
    toastOptions={{
      duration: 3000,
      style: {
        background: "#1f2937",
        color: "#fff",
        border: "1px solid #374151",
      },
    }}
  />

  <GoogleAnalytics gaId="G-B0W8J786SS" />
</body>
    </html>
  );
}
