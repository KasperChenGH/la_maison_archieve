export default function AuthenticityPage() {
  return (
    <main className="py-20 lg:py-32">
      <div className="max-w-3xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <p className="font-body text-xs tracking-[0.25em] text-[#c9a96e] mb-3 uppercase">Authenticity</p>
          <h1 className="font-display text-4xl lg:text-6xl font-light text-[#1a1a1a]">正品保證</h1>
        </div>
        <div className="space-y-8">
          <p className="font-display text-2xl italic font-light text-[#1a1a1a] leading-relaxed">
            &ldquo;每一件商品，皆直接從品牌官方店舖或授權通路採購。&rdquo;
          </p>
          <div className="space-y-6 font-body text-sm font-light text-[#5a5a5a] leading-relaxed">
            {[
              { title: "直接採購", desc: "所有商品直接從品牌官方門市、百貨公司專櫃或官方電商平台採購，絕不經過第三方轉手。" },
              { title: "購買憑證", desc: "採購時保留完整購買收據，如有需要可提供給顧客作為正品佐證。" },
              { title: "品質把關", desc: "收到商品後進行外觀及包裝檢查，確認完好無損才寄出給顧客。" },
            ].map((item) => (
              <div key={item.title} className="flex gap-4 items-start border-b border-[#e8e4dc] pb-6">
                <svg width="20" height="20" fill="none" stroke="#c9a96e" strokeWidth="1.5" viewBox="0 0 24 24" className="flex-shrink-0 mt-0.5">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
                </svg>
                <div>
                  <h2 className="font-display text-lg font-light text-[#1a1a1a] mb-1">{item.title}</h2>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
