import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Instagram } from "lucide-react";

export const metadata: Metadata = {
  title: "Sachecrafts | Handmade Crochet Store & Learning Academy",
  description:
    "Handcrafted crochet bags, amigurumi plushies, botanical decor, DIY yarn kits, and guided crochet LMS courses by Sachecrafts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-background text-foreground">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />

        {/* Floating Instagram Button */}
        <a
          href="https://instagram.com/sachecrafts"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow Sachecrafts on Instagram"
          className="fixed bottom-5 right-5 z-50 w-12 h-12 rounded-full bg-gradient-to-tr from-[#f58529] via-[#ee2761] to-[#8134af] text-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
        >
          <Instagram className="w-6 h-6" />
        </a>
      </body>
    </html>
  );
}
