import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center py-32 px-6 bg-[#fafaf8]">
      <Image
        src="/images/logo/logo.png"
        alt="La Maison Archive"
        width={80}
        height={80}
        className="h-20 w-20 object-contain mb-8 opacity-70"
      />
      <p className="font-body text-xs tracking-[0.3em] text-[#c9a96e] mb-3 uppercase">404</p>
      <h1 className="font-display text-3xl lg:text-4xl font-light text-[#1a1a1a] mb-4">頁面不存在</h1>
      <p className="font-body text-sm font-light text-[#8a8a8a] mb-10">您所尋找的頁面已移動或不存在。</p>
      <Link
        href="/"
        className="font-body text-xs tracking-[0.2em] font-light text-[#1a1a1a] border border-[#1a1a1a] px-8 py-3 hover:bg-[#1a1a1a] hover:text-white transition-colors"
      >
        返回首頁
      </Link>
    </main>
  );
}
