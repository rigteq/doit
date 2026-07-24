import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "DOiT Fleet Partners | India's Premium Fleet",
  description: "Attach your Innova Crysta and MG Windsor EV with India's premium fleet. Exclusive partnerships, high-end clients, and unparalleled comfort.",
  keywords: ["Fleet Partners", "DOiT Fleet", "Innova Crysta Attachment", "MG Windsor EV Attachment", "Premium Fleet India", "Car Attachment"],
  openGraph: {
    title: "DOiT Fleet Partners | India's Premium Fleet",
    description: "Join India's premium fleet. Attach your Innova Crysta and MG Windsor EV for exclusive corporate and premium travel partnerships.",
    type: "website",
    locale: "en_IN",
    siteName: "DOiT Fleet Partners",
  },
  twitter: {
    card: "summary_large_image",
    title: "DOiT Fleet Partners",
    description: "Attach your premium vehicle with India's most exclusive fleet network.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} h-full antialiased scroll-smooth`}>
      <body className="min-h-full flex flex-col font-sans bg-[#0c1220] text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
