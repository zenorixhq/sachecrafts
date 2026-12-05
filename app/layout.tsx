import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Instagram } from "lucide-react";

export const metadata: Metadata = {
  title: "Sachecrafts | Handmade Crochet & Learning Academy",
  description:
    "Handcrafted crochet flowers, amigurumi, handmade gifts, and guided crochet LMS courses by Sachecrafts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#fcfaf7] text-[#261f22]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />

        {/* Quiet Floating Instagram Link */}
        <a
          href="https://instagram.com/sachecrafts"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow Sachecrafts on Instagram"
          className="fixed bottom-5 right-5 z-50 w-11 h-11 rounded-full bg-[#261f22] text-[#fcfaf7] shadow-sm border border-white/15 flex items-center justify-center transition-colors duration-150 hover:bg-[#d9265c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d9265c]"
        >
          <Instagram className="w-[18px] h-[18px]" strokeWidth={1.5} />
        </a>
      </body>
    </html>
  );
}
