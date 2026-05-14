import HeroBanner from "@/components/HeroBanner";
import ProductGrid from "@/components/ProductGrid";
import CategoryShowcase from "@/components/CategoryShowcase";
import LineCtaBanner from "@/components/LineCtaBanner";
import { bestSellers, japanEdit } from "@/data/products";

export default function Home() {
  return (
    <main>
      <HeroBanner />
      <ProductGrid title="Best Sellers" subtitle="本季熱銷" products={bestSellers} viewAllHref="/best-sellers" viewAllLabel="查看全部熱銷" />
      <CategoryShowcase />
      <ProductGrid title="Japan Edit" subtitle="日本精選" products={japanEdit} viewAllHref="/japan" viewAllLabel="探索日本選品" />
      <LineCtaBanner />
    </main>
  );
}
