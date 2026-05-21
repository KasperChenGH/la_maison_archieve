import Link from "next/link";

const serviceLinks = [
  { label: "代購說明", href: "/how-it-works" },
  { label: "付款方式", href: "/payment" },
  { label: "運送資訊", href: "/shipping" },
  { label: "退換貨政策", href: "/returns" },
  { label: "正品保證", href: "/authenticity" },
];

const brandLinks = [
  { label: "關於我們", href: "/about" },
  { label: "其他聯絡方式", href: "/contact" },
  { label: "隱私政策", href: "/privacy" },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "rgb(185, 154, 111)" }}>

      <div style={{ borderTop: "1px solid rgba(26,26,26,0.2)" }} />

      {/* Main grid */}
      <div className="max-w-5xl mx-auto px-10 lg:px-14 pt-8 pb-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-20">

        {/* Col 1 — Brand */}
        <div className="flex flex-col gap-4">
          <div className="leading-none">
            <div className="font-display text-[24px] font-light tracking-[0.18em] text-[#1a1a1a]">LA MAISON</div>
            <div className="font-body text-[12px] tracking-[0.38em] text-[#2a1a00] mt-[6px]">ARCHIVE</div>
          </div>
          <p className="font-body text-[15px] font-light text-[#2a1a00] leading-relaxed max-w-[240px]">
            精選來自巴黎、東京、首爾的頂級精品。正品保證，直送台灣。
          </p>
          <div className="flex items-center gap-5 mt-1">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1a1a1a] opacity-50 hover:opacity-100 transition-opacity"
              aria-label="Instagram"
            >
              <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <Link href="/line" className="text-[#1a1a1a] opacity-50 hover:opacity-100 transition-opacity" aria-label="LINE">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1.5" y="1.5" width="21" height="21" rx="5.5" />
                <path d="M19 11c0 3.314-3.134 6-7 6-.917 0-1.792-.165-2.6-.466L5 19l1.534-3.46A6.95 6.95 0 0 1 5 11c0-3.314 3.134-6 7-6s7 2.686 7 6z" />
                <text x="12" y="11.2" textAnchor="middle" dominantBaseline="middle" fill="currentColor" stroke="currentColor" strokeWidth="0.4" paintOrder="stroke fill" fontSize="3.5" fontWeight="900" fontFamily="Arial, sans-serif" letterSpacing="0.3">LINE</text>
              </svg>
            </Link>
          </div>
        </div>

        {/* Col 2 — 服務資訊 */}
        <div className="flex flex-col gap-3 lg:pl-8">
          <h4 className="font-body text-[18px] font-normal tracking-[0.12em] text-[#1a1a1a] mb-3">服務資訊</h4>
          {serviceLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-[14px] font-light text-[#2a1a00] opacity-70 hover:opacity-100 transition-opacity"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Col 3 — 聯絡我們 */}
        <div className="flex flex-col gap-3">
          <h4 className="font-body text-[18px] font-normal tracking-[0.12em] text-[#1a1a1a] mb-3">聯絡我們</h4>
          {brandLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-[14px] font-light text-[#2a1a00] opacity-70 hover:opacity-100 transition-opacity"
            >
              {link.label}
            </Link>
          ))}
        </div>

      </div>

      {/* Bottom legal bar */}
      <div style={{ borderTop: "1px solid rgba(26,26,26,0.15)" }} className="py-4 max-w-5xl mx-auto px-10 lg:px-14 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="font-body text-[11px] text-[#1a1a1a] opacity-40 tracking-[0.03em]">© 2024 La Maison Archive. All rights reserved.</p>
        <Link href="/privacy" className="font-body text-[11px] text-[#1a1a1a] opacity-40 hover:opacity-70 transition-opacity">隱私政策</Link>
      </div>

    </footer>
  );
}
