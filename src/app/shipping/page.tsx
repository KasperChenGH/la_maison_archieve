export default function ShippingPage() {
  return (
    <main className="py-20 lg:py-32">
      <div className="max-w-3xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <p className="font-body text-xs tracking-[0.25em] text-[#c9a96e] mb-3 uppercase">Shipping</p>
          <h1 className="font-display text-4xl lg:text-6xl font-light text-[#1a1a1a]">運送資訊</h1>
        </div>
        <div className="space-y-8 font-body text-sm font-light text-[#5a5a5a] leading-relaxed">
          {[
            { title: "台灣全島免運", desc: "所有訂單均提供台灣本島免費配送，離島地區請洽 LINE 客服確認運費。" },
            { title: "到貨時間", desc: "依商品採購地點不同，一般需 7–14 個工作天。特殊商品或限定款可能需較長時間，我們會提前告知。" },
            { title: "配送方式", desc: "商品到台後以黑貓宅急便或郵局掛號配送，到貨前 LINE 主動通知。" },
            { title: "包裝", desc: "所有商品以安全包材妥善包裝，確保到貨完好無損。" },
          ].map((item) => (
            <div key={item.title} className="border-b border-[#e8e4dc] pb-6">
              <h2 className="font-display text-lg font-light text-[#1a1a1a] mb-2">{item.title}</h2>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
