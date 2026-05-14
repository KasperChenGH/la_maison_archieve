"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const slides = [
  {
    tag: "New Arrivals",
    title: "Paris\nEdit",
    subtitle: "Dior · Celine · Miu Miu",
    desc: "本季巴黎精選，為妳帶回最值得擁有的精品",
    cta: "探索系列",
    href: "/fashion",
    bg: "from-[#f5f0e8] to-[#ede6d8]",
  },
  {
    tag: "Japan Edit",
    title: "Tokyo\nSeason",
    subtitle: "美妝 · 保養 · 生活選品",
    desc: "日本限定選物，每月精選上架",
    cta: "查看選品",
    href: "/japan",
    bg: "from-[#eeeae2] to-[#e5dfd4]",
  },
  {
    tag: "Beauty",
    title: "Luxury\nSkincare",
    subtitle: "La Mer · Clé de Peau · Sisley",
    desc: "頂級保養，只給值得最好的妳",
    cta: "立即選購",
    href: "/beauty",
    bg: "from-[#f8f4ee] to-[#ede7dc]",
  },
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  const slide = slides[current];

  return (
    <section className={`relative overflow-hidden bg-gradient-to-br ${slide.bg} transition-all duration-700`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className="space-y-6">
            <span className="inline-block text-xs tracking-[0.25em] font-body font-light px-3 py-1 border border-[#c9a96e] text-[#c9a96e]">
              {slide.tag}
            </span>
            <h1 className="font-display text-6xl lg:text-8xl font-light leading-none whitespace-pre-line text-[#1a1a1a]">
              {slide.title}
            </h1>
            <p className="font-display text-xl italic font-light text-[#8a8a8a] tracking-wide">
              {slide.subtitle}
            </p>
            <p className="font-body text-sm font-light text-[#5a5a5a] leading-relaxed max-w-sm">
              {slide.desc}
            </p>
            <div className="flex gap-4 pt-2">
              <Link
                href={slide.href}
                className="inline-block bg-[#1a1a1a] px-8 py-3 text-xs tracking-[0.2em] font-body font-light text-white transition-opacity hover:opacity-80"
              >
                {slide.cta}
              </Link>
              <Link
                href="/about"
                className="inline-block px-8 py-3 text-xs tracking-[0.2em] font-body font-light text-[#1a1a1a] border border-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white transition-colors"
              >
                關於我們
              </Link>
            </div>
          </div>

          {/* Decorative placeholder — replace with real product image */}
          <div className="relative hidden lg:flex items-center justify-center">
            <div className="w-80 h-96 rounded-sm flex items-center justify-center" style={{ backgroundColor: "#c9a96e12", border: "1px solid #c9a96e28" }}>
              <div className="text-center space-y-3">
                <div className="font-display text-4xl font-light text-[#c9a96e] tracking-[0.15em]">LMA</div>
                <div className="font-body text-[10px] tracking-[0.3em] text-[#b0a898]">PRODUCT IMAGE</div>
              </div>
            </div>
            <div className="absolute bottom-8 -left-4 bg-[#fafaf8] shadow-sm px-4 py-3 border-l-2 border-[#c9a96e]">
              <div className="font-body text-[10px] text-[#8a8a8a] tracking-widest uppercase">正品保證</div>
              <div className="font-display text-base font-light text-[#1a1a1a]">100% Authentic</div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className="transition-all duration-300"
            aria-label={`Slide ${i + 1}`}
          >
            <div
              className="rounded-full transition-all duration-300"
              style={{
                width: i === current ? "24px" : "6px",
                height: "6px",
                backgroundColor: i === current ? "#1a1a1a" : "#c9a96e",
                opacity: i === current ? 1 : 0.4,
              }}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
