export default function ReturnsPage() {
  return (
    <main className="py-20 lg:py-32">
      <div className="max-w-3xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <p className="font-body text-xs tracking-[0.25em] text-[#c9a96e] mb-3 uppercase">Returns</p>
          <h1 className="font-display text-4xl lg:text-6xl font-light text-[#1a1a1a]">退換貨政策</h1>
        </div>
        <div className="space-y-8 font-body text-sm font-light text-[#5a5a5a] leading-relaxed">
          <div className="bg-[#fafaf8] border border-[#e8e4dc] p-6">
            <p className="font-display text-base font-light text-[#1a1a1a] mb-2">退換貨原則</p>
            <p>由於代購商品性質特殊，商品一旦採購後原則上不接受退換貨。如收到商品有瑕疵或與描述不符，請於收貨後 48 小時內透過 LINE 聯繫客服，並附上照片說明。</p>
          </div>
          {[
            { title: "可申請退換貨的情況", desc: "商品有明顯製造瑕疵、商品與訂單描述明顯不符。" },
            { title: "不接受退換貨的情況", desc: "個人使用後不喜歡、尺寸選擇錯誤（請於下單前確認）、商品已拆封使用。" },
            { title: "處理時間", desc: "退換貨申請確認後，處理時間約 7–14 個工作天。" },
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
