export default function LinePage() {
  return (
    <main className="py-20 lg:py-32">
      <div className="max-w-3xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="font-body text-xs tracking-[0.25em] text-[#c9a96e] mb-3 uppercase">Contact Us</p>
          <h1 className="font-display text-4xl lg:text-6xl font-light text-[#1a1a1a] mb-4">LINE 客服</h1>
          <p className="font-body text-sm font-light text-[#8a8a8a]">加入好友，立即諮詢任何代購問題</p>
        </div>

        {/* LINE Card */}
        <div className="border border-[#e8e4dc] p-10 lg:p-14 text-center mb-10">
          {/* QR code placeholder */}
          <div className="w-40 h-40 mx-auto mb-6 bg-[#f5f3ef] border border-[#e8e4dc] flex items-center justify-center">
            <div className="text-center">
              <div className="font-body text-xs text-[#8a8a8a] tracking-widest">QR CODE</div>
              <div className="font-body text-[10px] text-[#c9c9c9] mt-1">即將上線</div>
            </div>
          </div>

          <p className="font-body text-xs tracking-[0.2em] text-[#8a8a8a] mb-2 uppercase">Official LINE ID</p>
          <p className="font-display text-3xl font-light text-[#1a1a1a] mb-6">
            @lamaisonarchive
          </p>
          <p className="font-body text-xs text-[#8a8a8a] mb-8">
            ※ LINE ID 即將公開，敬請期待
          </p>

          <a
            href="https://line.me/ti/p/@lamaisonarchive"
            className="inline-block bg-[#06C755] text-white text-sm tracking-[0.15em] px-10 py-3 font-body hover:bg-[#05b34d] transition-colors"
          >
            加入 LINE 好友
          </a>
        </div>

        {/* Info grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
          <div className="bg-[#fafaf8] border border-[#e8e4dc] p-6">
            <p className="font-body text-xs tracking-[0.2em] text-[#c9a96e] mb-3 uppercase">客服時間</p>
            <p className="font-display text-lg font-light text-[#1a1a1a] mb-1">週一 — 週日</p>
            <p className="font-body text-sm font-light text-[#8a8a8a]">10:00 AM — 10:00 PM</p>
          </div>
          <div className="bg-[#fafaf8] border border-[#e8e4dc] p-6">
            <p className="font-body text-xs tracking-[0.2em] text-[#c9a96e] mb-3 uppercase">回覆時間</p>
            <p className="font-display text-lg font-light text-[#1a1a1a] mb-1">平均 30 分鐘內</p>
            <p className="font-body text-sm font-light text-[#8a8a8a]">非假日尖峰時段可能較長</p>
          </div>
        </div>

        {/* What to include */}
        <div className="border border-[#e8e4dc] p-8">
          <p className="font-body text-xs tracking-[0.2em] text-[#c9a96e] mb-5 uppercase">詢問代購請提供</p>
          <ul className="space-y-3">
            {[
              "商品名稱 / 品牌 / 品項",
              "顏色、尺寸（如適用）",
              "數量",
              "參考圖片或連結（選填）",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="font-body text-xs text-[#c9a96e] mt-0.5">0{i + 1}</span>
                <span className="font-body text-sm font-light text-[#5a5a5a]">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
