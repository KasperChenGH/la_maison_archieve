import Link from "next/link";
import Image from "next/image";

const policyLinks = [
  { label: "代購說明", href: "/how-it-works" },
  { label: "付款方式", href: "/payment" },
  { label: "運送資訊", href: "/shipping" },
  { label: "退換貨政策", href: "/returns" },
  { label: "正品保證", href: "/authenticity" },
  { label: "其他聯絡方式", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-[#fafaf8]">

      {/* Main body — Brand + Contact */}
      <div className="px-8 lg:px-16 xl:px-20 pt-10 pb-6 lg:pt-12 lg:pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">

          {/* Col 1 — Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo/logo.png"
                alt="La Maison Archive"
                width={42}
                height={42}
                className="h-[42px] w-[42px] object-contain opacity-90"
              />
              <div className="leading-none">
                <div className="font-display text-[18px] font-light tracking-[0.18em] text-[#fafaf8]">LA MAISON</div>
                <div className="font-body text-[11px] tracking-[0.35em] text-[#c9a96e] mt-[3px]">ARCHIVE</div>
              </div>
            </div>
            <p className="font-body text-[15px] font-light text-[#6a6a6a] leading-relaxed max-w-sm">
              精選來自巴黎、東京、首爾的頂級精品與美妝。每一件商品親身挑選，正品保證，直送台灣。
            </p>
            <p className="font-display text-[15px] italic font-light text-[#4a4a4a]">
              &ldquo;Curated with love, delivered with trust.&rdquo;
            </p>
            <div className="flex items-center gap-4 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#5a5a5a] hover:text-[#c9a96e] transition-colors"
                aria-label="Instagram"
              >
                <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <Link href="/line" className="font-body text-[13px] text-[#5a5a5a] hover:text-[#c9a96e] transition-colors tracking-[0.1em]">
                LINE
              </Link>
            </div>
          </div>

          {/* Col 2 — Contact */}
          <div className="flex flex-col">
            <h4 className="font-body text-[12px] tracking-[0.28em] text-[#c9a96e] uppercase mb-3">聯絡我們</h4>
            <p className="font-body text-[15px] font-light text-[#6a6a6a] leading-relaxed mb-2">
              商品詢問歡迎透過 LINE 即時聯繫。
            </p>
            <p className="font-body text-[13px] text-[#4a4a4a] mb-3">週一至週日　10:00 – 22:00</p>
            <Link
              href="/line"
              className="self-start inline-block border border-[#c9a96e] text-[#c9a96e] text-[13px] tracking-[0.18em] px-5 py-2.5 font-body font-light hover:bg-[#c9a96e] hover:text-[#1a1a1a] transition-all duration-200"
            >
              加入 LINE 好友 →
            </Link>
          </div>

        </div>
      </div>

      {/* Policy links row */}
      <div className="border-t border-[#252525] px-8 lg:px-16 xl:px-20 py-3.5 flex flex-wrap gap-x-5 gap-y-2">
        {policyLinks.map((link, i) => (
          <span key={link.href} className="flex items-center gap-5">
            {i > 0 && <span className="text-[#2a2a2a]">·</span>}
            <Link
              href={link.href}
              className="font-body text-[13px] font-light text-[#3a3a3a] hover:text-[#6a6a6a] transition-colors"
            >
              {link.label}
            </Link>
          </span>
        ))}
      </div>

      {/* Copyright bar */}
      <div className="border-t border-[#222222] px-8 lg:px-16 xl:px-20 py-3 flex flex-col md:flex-row items-center justify-between gap-2">
        <p className="font-body text-[12px] text-[#2e2e2e]">© 2024 La Maison Archive. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <Link href="/about" className="font-body text-[12px] text-[#2e2e2e] hover:text-[#5a5a5a] transition-colors">關於我們</Link>
          <span className="text-[#222222]">·</span>
          <Link href="/privacy" className="font-body text-[12px] text-[#2e2e2e] hover:text-[#5a5a5a] transition-colors">隱私政策</Link>
        </div>
      </div>

    </footer>
  );
}
