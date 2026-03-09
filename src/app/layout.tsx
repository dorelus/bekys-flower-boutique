import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Beky's Flower Bootique",
  description:
    "Handcrafted bouquets made with love. Build your perfect arrangement with our fresh, beautiful flowers.",
  keywords: ["flowers", "bouquets", "flower delivery", "florist", "roses", "gifts"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans antialiased", inter.variable)}>
      <body>{children}</body>
    </html>
  );
}
