import Link from "next/link";

export default function LineCtaBanner() {
  return (
    <section className="bg-[#1c1a17] py-7" style={{ borderTop: "1px solid #c9a96e33", borderBottom: "1px solid #c9a96e33" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="text-center md:text-left">
            <p className="font-display text-lg lg:text-xl font-light text-[#f5f0e8] italic">
              想詢問特定商品？加入 LINE 立即諮詢
            </p>
            <p className="font-body text-xs font-light text-[#8a8a8a] mt-1 tracking-wide">
              客服時間：週一至週日 10:00–22:00
            </p>
          </div>
          <Link
            href="/line"
            className="flex-shrink-0 border border-[#c9a96e] text-[#c9a96e] text-xs tracking-[0.2em] px-8 py-3 font-body font-light hover:bg-[#c9a96e] hover:text-[#1c1a17] transition-all duration-300"
          >
            加入 LINE 好友 →
          </Link>
        </div>
      </div>
    </section>
  );
}
