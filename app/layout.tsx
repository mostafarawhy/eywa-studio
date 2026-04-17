import type { Metadata } from "next";
import "./globals.css";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});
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
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${dmSans.variable}`}
    >
      <body>
        <LenisProvider>{children}</LenisProvider>
        <ScrollToTop />
      </body>
    </html>
  );
}
