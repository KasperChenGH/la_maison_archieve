import ProductCard, { Product } from "./ProductCard";
import Link from "next/link";

interface ProductGridProps {
  title: string;
  subtitle?: string;
  products: Product[];
  viewAllHref?: string;
  viewAllLabel?: string;
}

export default function ProductGrid({
  title,
  subtitle,
  products,
  viewAllHref,
  viewAllLabel = "查看全部",
}: ProductGridProps) {
  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section header */}
        <div className="flex items-end justify-between mb-10 lg:mb-14">
          <div>
            {subtitle && (
              <p className="font-body text-xs tracking-[0.25em] text-[#c9a96e] mb-2 uppercase">
                {subtitle}
              </p>
            )}
            <h2 className="font-display text-3xl lg:text-5xl font-light text-[#1a1a1a]">
              {title}
            </h2>
          </div>
          {viewAllHref && (
            <Link
              href={viewAllHref}
              className="hidden lg:flex items-center gap-2 text-xs tracking-[0.15em] text-[#1a1a1a] hover:text-[#c9a96e] transition-colors font-body"
            >
              {viewAllLabel}
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          )}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {viewAllHref && (
          <div className="mt-10 flex justify-center lg:hidden">
            <Link
              href={viewAllHref}
              className="text-xs tracking-[0.2em] text-[#1a1a1a] border border-[#1a1a1a] px-8 py-3 font-body hover:bg-[#1a1a1a] hover:text-white transition-colors"
            >
              {viewAllLabel}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
