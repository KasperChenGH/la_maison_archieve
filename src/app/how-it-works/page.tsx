const steps = [
  { num: "01", title: "諮詢商品", desc: "透過 LINE 客服或網站告知您想要的商品品牌、品項、顏色及尺寸。" },
  { num: "02", title: "確認報價", desc: "我們提供含代購費、運費的完整報價，確認後才進行採購。" },
  { num: "03", title: "付款下訂", desc: "確認報價後完成付款，我們即刻展開採購流程。" },
  { num: "04", title: "安心等待", desc: "我們從海外採購並寄送，全程追蹤，到貨時主動通知。" },
  { num: "05", title: "收到商品", desc: "台灣全島免運，附正品保證。收到後如有任何問題，客服全力支援。" },
];

export default function HowItWorksPage() {
  return (
    <main className="py-20 lg:py-32">
      <div className="max-w-3xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <p className="font-body text-xs tracking-[0.25em] text-[#c9a96e] mb-3 uppercase">How It Works</p>
          <h1 className="font-display text-4xl lg:text-6xl font-light text-[#1a1a1a]">代購說明</h1>
        </div>
        <div className="space-y-8">
          {steps.map((step) => (
            <div key={step.num} className="flex gap-6 items-start border-b border-[#e8e4dc] pb-8">
              <span className="font-display text-3xl font-light text-[#c9a96e] flex-shrink-0">{step.num}</span>
              <div>
                <h2 className="font-display text-xl font-light text-[#1a1a1a] mb-2">{step.title}</h2>
                <p className="font-body text-sm font-light text-[#5a5a5a] leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
