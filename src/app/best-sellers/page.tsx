import ProductGrid from "@/components/ProductGrid";
import { bestSellers } from "@/data/products";

export default function BestSellersPage() {
  return (
    <main>
      <div className="bg-[#f5f3ef] py-14 lg:py-20 text-center">
        <p className="font-body text-xs tracking-[0.25em] text-[#c9a96e] mb-3 uppercase">Collection</p>
        <h1 className="font-display text-4xl lg:text-6xl font-light text-[#1a1a1a]">Best Sellers</h1>
        <p className="font-body text-sm font-light text-[#8a8a8a] mt-3">本季最受歡迎的精選商品</p>
      </div>
      <ProductGrid title="" products={bestSellers} />
    </main>
  );
}
