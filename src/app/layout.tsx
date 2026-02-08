import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "The Shoe Room - Premium Footwear Collection | Luxury Shoes Online",
    template: "%s | The Shoe Room",
  },
  description: "Discover exclusive luxury shoes at The Shoe Room. Shop premium sneakers, formal shoes, and boots from top brands. Free shipping on orders over ₹999.",
  keywords: ["luxury shoes", "premium footwear", "designer sneakers", "formal shoes India", "leather shoes"],
  metadataBase: new URL("https://theshoeroom.com"),
  openGraph: {
    title: "The Shoe Room - Premium Footwear",
    description: "Discover exclusive luxury shoes tailored for those who walk their own path.",
    url: "https://theshoeroom.com",
    siteName: "The Shoe Room",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "The Shoe Room Collection",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Shoe Room",
    description: "Premium Luxury Footwear.",
    images: ["/twitter-image.jpg"],
  },
  alternates: {
    canonical: "/",
  },
};

import { Navbar } from "@/components/navigation/Navbar";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { SmoothScrollProvider } from "@/components/ui/SmoothScrollProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} antialiased`}
      >
        <SmoothScrollProvider>
          <ScrollProgress />
          <Navbar />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
