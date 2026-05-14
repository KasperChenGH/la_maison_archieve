export default function PaymentPage() {
  return (
    <main className="py-20 lg:py-32">
      <div className="max-w-3xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <p className="font-body text-xs tracking-[0.25em] text-[#c9a96e] mb-3 uppercase">Payment</p>
          <h1 className="font-display text-4xl lg:text-6xl font-light text-[#1a1a1a]">付款方式</h1>
        </div>
        <div className="space-y-6">
          {[
            { method: "銀行轉帳 ATM", desc: "確認訂單後提供帳號，轉帳後請告知後五碼。" },
            { method: "LINE Pay", desc: "透過 LINE 客服進行 LINE Pay 付款。" },
            { method: "街口支付", desc: "透過 LINE 客服進行街口支付。" },
            { method: "信用卡", desc: "詳情請洽 LINE 客服確認。" },
          ].map((item) => (
            <div key={item.method} className="flex items-start gap-4 border border-[#e8e4dc] p-6">
              <span className="text-[#c9a96e]">
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M20 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
                  <path d="M16 16v1a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1" />
                </svg>
              </span>
              <div>
                <h2 className="font-display text-lg font-light text-[#1a1a1a] mb-1">{item.method}</h2>
                <p className="font-body text-sm font-light text-[#5a5a5a]">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
