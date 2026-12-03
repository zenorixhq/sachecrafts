import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group bg-white rounded-2xl border border-gray-200 overflow-hidden flex flex-col hover:border-[#8a9a6b]/60 hover:shadow-md transition-all"
    >
      {/* 1:1 Square Rounded Thumbnail */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#fff1f7]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.badge && (
          <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#eef2e6]/95 text-[#4f5d38] text-[10px] font-semibold">
            {product.badge}
          </span>
        )}
      </div>

      {/* Bottom Content */}
      <div className="p-3.5 space-y-1.5">
        <p className="text-[10px] uppercase tracking-wider text-[#6f7f54] font-medium">
          {product.category}
        </p>
        <h3 className="font-heading text-sm sm:text-[15px] font-medium text-[#121212] line-clamp-2 leading-snug group-hover:text-[#ee2761] transition-colors">
          {product.name}
        </h3>

        {/* Price & Swatches Row */}
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <div className="flex items-baseline gap-1.5">
            <span className="text-sm font-bold text-[#121212]">
              Rs. {product.price.toLocaleString("en-IN")}.00
            </span>
            {product.originalPrice && (
              <s className="text-xs text-gray-400">
                Rs. {product.originalPrice.toLocaleString("en-IN")}.00
              </s>
            )}
          </div>

          {product.swatches && product.swatches.length > 0 && (
            <div className="flex items-center gap-1 shrink-0">
              {product.swatches.slice(0, 3).map((hex) => (
                <span
                  key={hex}
                  className="w-3 h-3 rounded-full border border-gray-300"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
