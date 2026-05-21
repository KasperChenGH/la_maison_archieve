import Link from "next/link";

export type Product = {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  currency?: string;
  badge?: "熱銷" | "新品" | "售完" | "限量" | "特價";
  category: string;
  imageUrl?: string;
};

interface ProductCardProps {
  product: Product;
}

const badgeStyles: Record<string, string> = {
  熱銷: "bg-[#c9a96e] text-white",
  新品: "bg-[#1a1a1a] text-white",
  售完: "bg-[#e8e4dc] text-[#8a8a8a]",
  限量: "bg-[#b58a9a] text-white",
  特價: "bg-[#8a9bb5] text-white",
};

export default function ProductCard({ product }: ProductCardProps) {
  const currency = product.currency ?? "NT$";
  const isSoldOut = product.badge === "售完";

  return (
    <Link href={`/product/${product.id}`} className="group block">
      <div className="relative overflow-hidden bg-[#f5f3ef] aspect-[3/4]">
        {product.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.imageUrl}
            alt={product.name}
            className={`w-full h-full object-contain transition-transform duration-500 group-hover:scale-105 ${isSoldOut ? "opacity-60" : ""}`}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="font-display text-3xl font-light text-[#c9a96e] opacity-40">
              {product.brand.slice(0, 2).toUpperCase()}
            </span>
          </div>
        )}

        {product.badge && (
          <span
            className={`absolute top-3 left-3 text-[10px] tracking-[0.15em] px-2 py-1 font-body ${badgeStyles[product.badge] ?? ""}`}
          >
            {product.badge}
          </span>
        )}

        {/* Quick view overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100">
          <span className="bg-white text-[#1a1a1a] text-xs tracking-[0.15em] px-6 py-2 font-body">
            查看詳情
          </span>
        </div>
      </div>

      <div className="mt-3 space-y-1">
        <p className="text-[10px] tracking-[0.2em] text-[#8a8a8a] font-body uppercase">
          {product.brand}
        </p>
        <h3 className="font-display text-base font-light text-[#1a1a1a] leading-snug line-clamp-2">
          {product.name}
        </h3>
        <div className="flex items-center gap-2">
          <span className="font-body text-sm font-light text-[#1a1a1a]">
            {currency} {product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="font-body text-xs text-[#8a8a8a] line-through">
              {currency} {product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
