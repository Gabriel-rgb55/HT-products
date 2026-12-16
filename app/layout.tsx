import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";
import { QuoteCartProvider } from "@/context/QuoteCartContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "HT Products | Smörjmedel och fordonsvätskor för företag",
    template: "%s | HT Products",
  },
  description: "Utforska smörjmedel och fordonsvätskor för professionella behov. Hitta rätt produkt och begär offert hos HT Products.",
  applicationName: "HT Products",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="sv"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#050816]">
        <QuoteCartProvider>
          <Navbar />

          <div className="pt-20">{children}</div>
          <Footer />
        </QuoteCartProvider>
      </body>
    </html>
  );
}
