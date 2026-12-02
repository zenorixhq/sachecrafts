import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group crafto-card overflow-hidden flex flex-col transition-transform hover:-translate-y-0.5"
    >
      {/* 4:5 Portrait Media Area */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#faf9e1] border-b-2 border-[#3d081b]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Top-Right Status Badge */}
        {product.originalPrice ? (
          <span className="absolute top-2.5 right-2.5 px-3 py-0.5 rounded-full bg-[#910f3f] text-[#f2efdd] text-[11px] font-semibold">
            Sale
          </span>
        ) : product.badge ? (
          <span className="absolute top-2.5 right-2.5 px-3 py-0.5 rounded-full bg-[#f2efdd] text-[#3d081b] border border-[#3d081b] text-[11px] font-semibold">
            {product.badge}
          </span>
        ) : null}
      </div>

      {/* Left-Aligned Card Info */}
      <div className="p-4 space-y-1.5">
        <h3 className="font-heading text-sm sm:text-[15px] leading-snug text-[#3d081b] group-hover:underline underline-offset-2 line-clamp-2">
          {product.name}
        </h3>
        <div className="flex items-baseline gap-2 text-sm">
          {product.originalPrice && (
            <s className="text-xs text-[#3d081b]/60">
              Rs. {product.originalPrice.toLocaleString("en-IN")}.00
            </s>
          )}
          <span className="font-semibold text-[#3d081b]">
            Rs. {product.price.toLocaleString("en-IN")}.00
          </span>
        </div>
      </div>
    </Link>
  );
}
