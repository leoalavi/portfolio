import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SITE_URL } from "@/lib/constants";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  SITE_DESCRIPTION,
  SITE_TITLE,
  pageMetadata,
  websiteJsonLd,
} from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  ...pageMetadata({ description: SITE_DESCRIPTION, path: "/" }),
  title: {
    default: SITE_TITLE,
    template: "%s | Leo Alavi",
  },
  keywords: [
    "Software Engineer",
    "Full-Stack Developer",
    "Artificial Intelligence",
    "Backend Developer",
    "Cloud Technologies",
    "Mobile Development",
    "Python",
    "Information Technology Graduate",
    "Next.js",
    "React",
    "TypeScript",
    "Flutter",
    "Applied AI",
    "Machine Learning",
    "Supabase",
    "PyTorch",
    "Web Development",
    "Leo Alavi",
    "Software Engineer Sydney",
    "Macquarie University",
  ],
  authors: [{ name: "Leo Alavi", url: SITE_URL }],
  creator: "Leo Alavi",
  metadataBase: new URL(SITE_URL),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="bg-background text-foreground" suppressHydrationWarning>
        <JsonLd data={websiteJsonLd} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-60 focus:px-4 focus:py-2 focus:bg-accent focus:text-white focus:rounded-lg focus:text-sm"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="min-h-screen pt-16 flex flex-col">
          <div className="flex-1">{children}</div>
          <Footer />
        </main>
      </body>
    </html>
  );
}
