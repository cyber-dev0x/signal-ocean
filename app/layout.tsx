import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Signal Ocean — Don't launch tokens. Release signals.",
  description: "A living system of ideas and signals. Track emerging narratives, launch your own, and watch them grow or fade in the ocean of collective intelligence.",
  openGraph: {
    title: "Signal Ocean",
    description: "Don't launch tokens. Release signals.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#020b18]">{children}</body>
    </html>
  );
}
