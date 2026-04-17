import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import ScrollToTop from "@/components/ui/ScrollToTop";
import LenisProvider from "@/components/ui/LenisProvider";

export const metadata: Metadata = {
  title: "Eywa Studio — Digital Branding & Web Design Agency",
  description:
    "Eywa Studio is a digital agency specializing in brand identity, web design, motion design, and digital strategy for ambitious businesses.",
  keywords: [
    "digital agency",
    "branding",
    "web design",
    "motion design",
    "Next.js",
  ],
  authors: [{ name: "Eywa Studio" }],
  openGraph: {
    title: "Eywa Studio — Digital Branding & Web Design Agency",
    description:
      "Strategy, design, and motion for businesses that want to lead their market.",
    url: "https://eywa-studio.vercel.app",
    siteName: "Eywa Studio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Eywa Studio — Digital Branding & Web Design Agency",
    description:
      "Strategy, design, and motion for businesses that want to lead their market.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={GeistSans.className}>
        <LenisProvider>{children}</LenisProvider>
        <ScrollToTop />
      </body>
    </html>
  );
}
