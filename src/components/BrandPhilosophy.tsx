export default function BrandPhilosophy() {
  return (
    <section className="py-6 lg:py-8 bg-[#1a1a1a]">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 lg:gap-20">
          {[
            { num: "100%", label: "正品保證" },
            { num: "48H", label: "台灣到貨" },
            { num: "500+", label: "滿意顧客" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-2xl font-light text-white mb-0.5">{stat.num}</div>
              <div className="font-body text-[10px] tracking-[0.15em] text-[#8a8a8a]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
