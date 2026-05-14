import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="py-20 lg:py-32">
      <div className="max-w-2xl mx-auto px-6 lg:px-12 text-center">
        <p className="font-body text-xs tracking-[0.25em] text-[#c9a96e] mb-3 uppercase">Get In Touch</p>
        <h1 className="font-display text-4xl lg:text-6xl font-light text-[#1a1a1a] mb-6">合作洽詢</h1>
        <p className="font-body text-sm font-light text-[#8a8a8a] mb-12 leading-relaxed">
          如需品牌合作、媒體採訪或其他商業合作，歡迎透過以下方式聯繫我們。
        </p>
        <div className="space-y-4">
          <Link
            href="/line"
            className="flex items-center justify-center gap-2 border border-[#06C755] text-[#06C755] text-sm tracking-[0.15em] px-10 py-4 font-body hover:bg-[#06C755] hover:text-white transition-colors"
          >
            LINE 客服
          </Link>
          <a
            href="mailto:hello@lamaisonarchive.com"
            className="flex items-center justify-center gap-2 border border-[#e8e4dc] text-[#1a1a1a] text-sm tracking-[0.15em] px-10 py-4 font-body hover:border-[#1a1a1a] transition-colors"
          >
            hello@lamaisonarchive.com
          </a>
        </div>
      </div>
    </main>
  );
}
