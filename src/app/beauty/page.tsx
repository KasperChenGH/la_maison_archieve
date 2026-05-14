import ProductGrid from "@/components/ProductGrid";
import { beauty } from "@/data/products";

export default function BeautyPage() {
  return (
    <main>
      <div className="bg-[#ede8f0] py-14 lg:py-20 text-center">
        <p className="font-body text-xs tracking-[0.25em] text-[#b58a9a] mb-3 uppercase">Skincare & Beauty</p>
        <h1 className="font-display text-4xl lg:text-6xl font-light text-[#1a1a1a]">美妝保養</h1>
        <p className="font-display text-lg italic font-light text-[#8a8a8a] mt-3">La Mer · Clé de Peau · Sisley</p>
      </div>
      <ProductGrid title="" products={beauty} />
    </main>
  );
}
