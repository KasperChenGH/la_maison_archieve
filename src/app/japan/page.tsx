import ProductGrid from "@/components/ProductGrid";
import { japanEdit } from "@/data/products";

export default function JapanPage() {
  return (
    <main>
      <div className="bg-[#e8ecf0] py-14 lg:py-20 text-center">
        <p className="font-body text-xs tracking-[0.25em] text-[#8a9bb5] mb-3 uppercase">Japan Edit</p>
        <h1 className="font-display text-4xl lg:text-6xl font-light text-[#1a1a1a]">日本精選</h1>
        <p className="font-body text-sm font-light text-[#8a8a8a] mt-3">每月直送 · 限定選品 · 日本當季話題商品</p>
      </div>
      <ProductGrid title="" products={japanEdit} />
    </main>
  );
}
