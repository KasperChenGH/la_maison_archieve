import ProductGrid from "@/components/ProductGrid";
import { bags } from "@/data/products";

export default function BagsPage() {
  return (
    <main>
      <div className="bg-[#f0ebe0] py-14 lg:py-20 text-center">
        <p className="font-body text-xs tracking-[0.25em] text-[#c9a96e] mb-3 uppercase">Luxury Bags</p>
        <h1 className="font-display text-4xl lg:text-6xl font-light text-[#1a1a1a]">精品包款</h1>
        <p className="font-display text-lg italic font-light text-[#8a8a8a] mt-3">Dior · Celine · Miu Miu</p>
      </div>
      <ProductGrid title="" products={bags} />
    </main>
  );
}
