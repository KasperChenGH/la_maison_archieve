export default function PrivacyPage() {
  return (
    <main className="py-20 lg:py-32">
      <div className="max-w-3xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h1 className="font-display text-4xl lg:text-5xl font-light text-[#1a1a1a]">隱私政策</h1>
          <p className="font-body text-xs text-[#8a8a8a] mt-3">最後更新：2024 年</p>
        </div>
        <div className="space-y-8 font-body text-sm font-light text-[#5a5a5a] leading-relaxed">
          {[
            { title: "個人資料收集", desc: "我們僅收集完成代購服務所需的必要資料，包含姓名、聯絡方式及收件地址。" },
            { title: "資料使用", desc: "您的個人資料僅用於處理訂單及相關服務，不會出售或提供給第三方。" },
            { title: "資料安全", desc: "我們採取適當的技術及組織措施，保護您的個人資料免於未授權存取。" },
            { title: "聯絡我們", desc: "如有任何關於隱私的疑問，請透過 LINE 客服或 Email 聯絡我們。" },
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
