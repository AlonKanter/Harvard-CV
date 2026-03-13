import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers/app-providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Harvard CV Studio",
  description:
    "Next.js AI assistant that transforms raw career narratives into Harvard-format, single-page resumes.",
  metadataBase: new URL("https://harvard-cv-ai.vercel.app"),
  openGraph: {
    title: "Harvard CV Studio",
    description:
      "AI-native Harvard resume generator built with Next.js App Router.",
    url: "https://harvard-cv-ai.vercel.app",
    siteName: "Harvard CV Studio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Harvard CV Studio",
    description:
      "Upload your career brief and receive one-page Harvard resumes.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
