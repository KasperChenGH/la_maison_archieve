import Link from "next/link";

const categories = [
  {
    title: "Bags &\nAccessories",
    sub: "精品包款",
    desc: "Dior · Celine · Miu Miu",
    href: "/bags",
    bg: "bg-[#f0ebe0]",
    accent: "#c9a96e",
  },
  {
    title: "Beauty &\nSkincare",
    sub: "美妝保養",
    desc: "La Mer · Clé de Peau · Sisley",
    href: "/beauty",
    bg: "bg-[#ede8f0]",
    accent: "#b58a9a",
  },
  {
    title: "Japan\nEdit",
    sub: "日本精選",
    desc: "每月直送・限定選品",
    href: "/japan",
    bg: "bg-[#e8ecf0]",
    accent: "#8a9bb5",
  },
];

export default function CategoryShowcase() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-12">
          <p className="font-body text-xs tracking-[0.25em] text-[#c9a96e] mb-3 uppercase">
            Explore
          </p>
          <h2 className="font-display text-3xl lg:text-5xl font-light text-[#1a1a1a]">
            Shop by Category
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              className="group relative overflow-hidden block"
            >
              <div className={`${cat.bg} p-10 lg:p-12 min-h-72 flex flex-col justify-between transition-transform duration-500 group-hover:scale-[1.02]`}>
                <div>
                  <p
                    className="text-xs tracking-[0.2em] font-body font-light mb-3"
                    style={{ color: cat.accent }}
                  >
                    {cat.sub}
                  </p>
                  <h3 className="font-display text-3xl lg:text-4xl font-light text-[#1a1a1a] leading-tight whitespace-pre-line">
                    {cat.title}
                  </h3>
                </div>
                <div>
                  <p className="font-display text-sm italic font-light text-[#8a8a8a] mb-4">
                    {cat.desc}
                  </p>
                  <span
                    className="inline-flex items-center gap-2 text-xs tracking-[0.15em] font-body"
                    style={{ color: cat.accent }}
                  >
                    探索系列
                    <svg
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      viewBox="0 0 24 24"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
