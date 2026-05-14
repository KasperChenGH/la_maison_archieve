import { allProducts } from "@/data/products";
import Link from "next/link";

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = allProducts.find((p) => p.id === params.id);

  if (!product) {
    return (
      <main className="py-32 text-center">
        <p className="font-body text-sm text-[#8a8a8a]">找不到此商品</p>
        <Link href="/" className="mt-4 inline-block font-body text-xs tracking-widest text-[#c9a96e] underline">
          返回首頁
        </Link>
      </main>
    );
  }

  const currency = product.currency ?? "NT$";

  return (
    <main className="py-14 lg:py-20">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Breadcrumb */}
        <nav className="flex gap-2 text-xs font-body font-light text-[#8a8a8a] mb-10">
          <Link href="/" className="hover:text-[#1a1a1a] transition-colors">首頁</Link>
          <span>/</span>
          <Link href={`/${product.category}`} className="hover:text-[#1a1a1a] transition-colors capitalize">{product.category}</Link>
          <span>/</span>
          <span className="text-[#1a1a1a]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Image */}
          <div className="bg-[#f5f3ef] aspect-square flex items-center justify-center">
            {product.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
            ) : (
              <div className="text-center">
                <div className="font-display text-6xl font-light text-[#c9a96e] opacity-30">
                  {product.brand.slice(0, 2).toUpperCase()}
                </div>
                <div className="font-body text-xs tracking-widest text-[#c9c9c9] mt-2">IMAGE COMING SOON</div>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center space-y-6">
            <div>
              <p className="font-body text-xs tracking-[0.25em] text-[#8a8a8a] uppercase mb-2">{product.brand}</p>
              <h1 className="font-display text-3xl lg:text-4xl font-light text-[#1a1a1a] leading-snug">{product.name}</h1>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-body text-xl font-light text-[#1a1a1a]">
                {currency} {product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="font-body text-sm text-[#8a8a8a] line-through">
                  {currency} {product.originalPrice.toLocaleString()}
                </span>
              )}
              {product.badge && (
                <span className="font-body text-[10px] tracking-widest px-2 py-1 bg-[#c9a96e] text-white">
                  {product.badge}
                </span>
              )}
            </div>

            <div className="border-t border-[#e8e4dc] pt-6 space-y-3">
              <p className="font-body text-sm font-light text-[#5a5a5a] leading-relaxed">
                此商品為代購商品，下單後我們將於 3–5 個工作天內為您從海外採購。
              </p>
              <p className="font-body text-xs text-[#8a8a8a]">
                ✓ 正品保證　✓ 全台免運　✓ 到貨通知
              </p>
            </div>

            <Link
              href="/line"
              className="flex items-center justify-center gap-2 bg-[#06C755] text-white text-sm tracking-[0.15em] px-8 py-4 font-body hover:bg-[#05b34d] transition-colors"
            >
              LINE 詢問此商品
            </Link>

            <Link
              href={`/${product.category}`}
              className="text-center text-xs tracking-[0.15em] text-[#8a8a8a] hover:text-[#1a1a1a] transition-colors font-body"
            >
              ← 返回{product.category === "bags" ? "包款" : product.category === "beauty" ? "美妝" : product.category === "japan" ? "日本精選" : "服飾"}系列
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
