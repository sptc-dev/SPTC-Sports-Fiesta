import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  openGraph: {
    type: "website",
    siteName: "Sports Fiesta",
    images: [{
      url: "https://sptc-fiesta.vercel.app/share.png",
      width: 1200,
      height: 630,
      alt: "Sports Fiesta · Fixtures, live scores and standings",
    }],
  },
  twitter: { card: "summary_large_image" },
  title: {
    default: "Sports Fiesta",
    template: "%s | Sports Fiesta",
  },
  description:
    "Live scores, fixtures, standings, brackets, and tournament operations in one place.",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={outfit.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <TooltipProvider>{children}</TooltipProvider>
          <Toaster position="top-center" />
        </ThemeProvider>
      </body>
    </html>
  );
}
