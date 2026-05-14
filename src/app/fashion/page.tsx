import ProductGrid from "@/components/ProductGrid";
import { fashion } from "@/data/products";

export default function FashionPage() {
  return (
    <main>
      <div className="bg-[#f5edf0] py-14 lg:py-20 text-center">
        <p className="font-body text-xs tracking-[0.25em] text-[#b58a9a] mb-3 uppercase">Ready to Wear</p>
        <h1 className="font-display text-4xl lg:text-6xl font-light text-[#1a1a1a]">服飾 Fashion</h1>
        <p className="font-display text-lg italic font-light text-[#8a8a8a] mt-3">Curated runway pieces</p>
      </div>
      <ProductGrid title="" products={fashion} />
    </main>
  );
}
