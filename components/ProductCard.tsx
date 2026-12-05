import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group bg-white rounded-xl border border-[#261f22]/10 overflow-hidden flex flex-col transition-colors duration-150 hover:border-[#261f22]/25"
    >
      {/* 1:1 Square Thumbnail */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#f5f1eb]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
        />
        {product.badge && (
          <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-md bg-[#eef2e6]/95 text-[#4f5d38] text-[11px] font-medium">
            {product.badge}
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="p-3.5 space-y-1.5">
        <p className="text-[11px] text-[#6f7f54] font-normal">
          {product.category}
        </p>
        <h3 className="font-heading text-sm font-medium text-[#261f22] line-clamp-2 leading-snug group-hover:text-[#d9265c] transition-colors">
          {product.name}
        </h3>

        {/* Price & Swatches */}
        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex items-baseline gap-1.5 tabular-nums">
            <span className="text-sm font-medium text-[#261f22]">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            {product.originalPrice && (
              <s className="text-xs text-[#91878b]">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </s>
            )}
          </div>

          {product.swatches && product.swatches.length > 0 && (
            <div className="flex items-center gap-1 shrink-0">
              {product.swatches.slice(0, 3).map((hex) => (
                <span
                  key={hex}
                  className="w-2.5 h-2.5 rounded-full border border-[#261f22]/15"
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
