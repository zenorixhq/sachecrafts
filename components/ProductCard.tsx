import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group bg-white rounded-2xl border border-gray-200 overflow-hidden flex flex-col hover:shadow-md transition-shadow"
    >
      {/* 1:1 Square Rounded Thumbnail */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#fff1f7]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Bottom Content */}
      <div className="p-3.5 space-y-1.5">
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
