import Link from "next/link";
import Image from "next/image";
import { Instagram, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#910f3f] text-[#f2efdd] pt-14 pb-8">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-[#f2efdd]/20">
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#f2efdd]/60">
                <Image
                  src="/images/sachecrafts-logo.jpg"
                  alt="Sachecrafts"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="font-heading text-xl text-[#f2efdd]">Sachecrafts</h3>
                <p className="text-xs text-[#f2efdd]/80">Handmade crochet &amp; LMS by Sachecrafts</p>
              </div>
            </div>
            <div className="flex items-center gap-4 pt-1">
              <a href="#" aria-label="Instagram" className="hover:opacity-75">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" aria-label="YouTube" className="hover:opacity-75">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick links */}
          <div className="space-y-3">
            <h4 className="font-heading text-base font-semibold">Quick links</h4>
            <ul className="space-y-2 text-sm text-[#f2efdd]/85">
              <li><Link href="/products?category=Bags%20%26%20Totes" className="hover:underline">Bags &amp; Totes</Link></li>
              <li><Link href="/products?category=Amigurumi" className="hover:underline">Amigurumi Plushies</Link></li>
              <li><Link href="/products?category=Home%20Decor" className="hover:underline">Home Decor</Link></li>
              <li><Link href="/products?category=DIY%20Kits" className="hover:underline">DIY Starter Kits</Link></li>
              <li><Link href="/lms" className="hover:underline">Crochet LMS &amp; Workshop</Link></li>
              <li><Link href="/products" className="hover:underline">All collections</Link></li>
            </ul>
          </div>

          {/* Column 3: 24/7 Support */}
          <div className="space-y-3">
            <h4 className="font-heading text-base font-semibold">24/7 Support</h4>
            <div className="space-y-2 text-sm text-[#f2efdd]/85">
              <p>Studio: Langstroth Co-Works, Kottakkal</p>
              <p>Phone: +91 82813 50410</p>
              <p>Email: hello@sachecrafts.in</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#f2efdd]/80">
          <div className="flex items-center gap-4">
            <span className="px-3 py-1 rounded-full border border-[#f2efdd]/40">English</span>
            <span>© {new Date().getFullYear()}, Sachecrafts</span>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/products" className="hover:underline">Privacy policy</Link>
            <Link href="/products" className="hover:underline">Terms of service</Link>
            <Link href="/products" className="hover:underline">Refund policy</Link>
            <Link href="/products" className="hover:underline">Shipping policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
