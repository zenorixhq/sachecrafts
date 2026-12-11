import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MessageCircle, Instagram } from "lucide-react";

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

        {/* Floating Instagram & Green WhatsApp Icons */}
        <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
          <a
            href="https://instagram.com/sachecrafts"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow Sachecrafts on Instagram"
            className="w-11 h-11 rounded-full bg-gradient-to-tr from-[#f58529] via-[#ee2761] to-[#8134af] text-white shadow-md flex items-center justify-center transition-transform duration-150 hover:scale-105"
          >
            <Instagram className="w-[18px] h-[18px]" strokeWidth={1.75} />
          </a>
          <a
            href="https://wa.me/917034939969"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Sachecrafts on WhatsApp"
            className="w-11 h-11 rounded-full bg-[#25D366] text-white shadow-md flex items-center justify-center transition-transform duration-150 hover:scale-105"
          >
            <MessageCircle className="w-[18px] h-[18px]" strokeWidth={1.75} />
          </a>
        </div>
      </body>
    </html>
  );
}
