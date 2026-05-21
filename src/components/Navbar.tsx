"use client";
import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { label: "熱銷", href: "/best-sellers" },
  { label: "精品包款", href: "/bags" },
  { label: "服飾", href: "/fashion" },
  { label: "美妝保養", href: "/beauty" },
  { label: "日本選品", href: "/japan" },
  { label: "關於我們", href: "/about" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-[#fafaf8]">
      {/* Announcement bar */}
      <div className="bg-[#1a1a1a] text-[#fafaf8] text-center py-2.5 text-xs tracking-[0.18em] font-body font-light">
        全台免運 · 正品保證 · LINE 客服即時回覆
      </div>

      {/* Main nav bar */}
      <div className="border-b border-[#e8e4dc] px-6 lg:px-12">
        <div className="grid grid-cols-3 items-center h-16 lg:h-20">

          {/* Left — Wordmark */}
          <div>
            <Link href="/" className="inline-block leading-none">
              <p className="font-display text-2xl lg:text-3xl font-light tracking-[0.18em] text-[#1a1a1a]">
                LA MAISON
              </p>
              <p className="font-body text-[11px] tracking-[0.42em] text-[#8a8a8a] font-light mt-[3px]">
                ARCHIVE
              </p>
            </Link>
          </div>

          {/* Center — Nav links */}
          <nav className="hidden lg:flex items-center justify-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-[15px] tracking-[0.06em] text-[#3a3a3a] font-body font-light group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#c9a96e] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* Right — Actions */}
          <div className="flex items-center justify-end gap-3 lg:gap-4">
            <button className="hidden lg:block text-[#3a3a3a] hover:text-[#c9a96e] transition-colors" aria-label="Search">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="7" /><path d="m21 21-4.35-4.35" />
              </svg>
            </button>
            <button className="relative text-[#3a3a3a] hover:text-[#c9a96e] transition-colors" aria-label="Cart">
              <svg width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span className="absolute -top-1.5 -right-1.5 bg-[#c9a96e] text-[#1a1a1a] text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-body font-medium">
                0
              </span>
            </button>
            <Link
              href="/line"
              className="hidden lg:flex items-center border border-[#c9a96e] text-[#c9a96e] text-[11px] tracking-[0.15em] px-4 py-2 font-body font-light hover:bg-[#c9a96e] hover:text-[#1a1a1a] transition-all duration-200"
            >
              LINE 客服
            </Link>
            <Link
              href="/login"
              className="hidden lg:flex items-center border border-[#1a1a1a] text-[#1a1a1a] text-[11px] tracking-[0.15em] px-4 py-2 font-body font-light hover:bg-[#1a1a1a] hover:text-[#fafaf8] transition-all duration-200"
            >
              登入 / 註冊
            </Link>
            <button
              className="lg:hidden text-[#1a1a1a]"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              {menuOpen ? (
                <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M3 12h18M3 6h18M3 18h18" />
                </svg>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden border-b border-[#e8e4dc] bg-[#fafaf8]">
          <nav className="flex flex-col px-6 py-5 gap-0">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-body text-sm font-light text-[#3a3a3a] hover:text-[#c9a96e] transition-colors py-3 border-b border-[#f0ece4] last:border-0"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 flex gap-3">
              <Link
                href="/line"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center border border-[#c9a96e] text-[#c9a96e] text-xs tracking-[0.15em] px-5 py-2.5 font-body font-light hover:bg-[#c9a96e] hover:text-[#1a1a1a] transition-all duration-200"
              >
                LINE 客服
              </Link>
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center border border-[#1a1a1a] text-[#1a1a1a] text-xs tracking-[0.15em] px-5 py-2.5 font-body font-light hover:bg-[#1a1a1a] hover:text-[#fafaf8] transition-all duration-200"
              >
                登入 / 註冊
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
