import { Toaster } from "react-hot-toast";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/components/AuthProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CreatorAI",
  description: "AI-powered content creation workspace",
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
      <body>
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
</body>
    </html>
  );
}
