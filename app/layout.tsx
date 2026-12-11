import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RentalMobil — Sewa Mobil Lepas Kunci & Dengan Driver",
  description:
    "Sewa mobil harian di Tangerang: lepas kunci atau dengan driver. Armada terawat, harga transparan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-slate-50 text-slate-900 antialiased`}
      >
        <Navbar />
        <main>{children}</main>
        <footer className="border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-500">
          RentalMobil &middot; Tangerang, Indonesia &middot; Sewa harian lepas kunci
          atau dengan driver
        </footer>
      </body>
    </html>
  );
}
