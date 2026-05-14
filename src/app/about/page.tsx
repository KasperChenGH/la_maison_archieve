import Image from "next/image";

export default function AboutPage() {
  return (
    <main>
      {/* Brand story */}
      <section className="py-20 lg:py-28 bg-[#fafaf8]">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <Image
                src="/images/logo/logo.png"
                alt="La Maison Archive"
                width={80}
                height={80}
                className="h-20 w-20 object-contain"
              />
            </div>
            <p className="font-body text-xs tracking-[0.25em] text-[#c9a96e] mb-3 uppercase">Our Story</p>
            <h1 className="font-display text-4xl lg:text-5xl font-light text-[#1a1a1a]">關於我們</h1>
          </div>
          <div className="space-y-7 font-body text-sm font-light text-[#5a5a5a] leading-relaxed">
            <p className="font-display text-xl lg:text-2xl font-light text-[#1a1a1a] italic">
              &ldquo;La Maison Archive — 為每一位值得最好的妳。&rdquo;
            </p>
            <p>
              La Maison Archive 是一個專注於精品代購的品牌，我們的使命是讓台灣的女性消費者，能夠輕鬆取得來自巴黎、東京、首爾的頂級商品。
            </p>
            <p>
              每一件商品都經過我們親身挑選，確保品質與真實性。我們相信，每一位女性都值得擁有讓自己閃耀的精品。
            </p>
            <p>
              從 Dior 的精緻包款、Celine 的俐落設計、到 Miu Miu 的前衛風格，以及來自日本的當季限定選品——La Maison Archive 是妳通往世界時尚的窗口。
            </p>
          </div>
        </div>
      </section>


    </main>
  );
}
