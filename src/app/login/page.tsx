"use client";
import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [tab, setTab] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    // TODO: POST /api/auth/login — see docs/backend-skills.md Skill 4
    setTimeout(() => setLoading(false), 800);
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password !== confirmPassword) return setError("密碼不一致，請重新輸入");
    setLoading(true);
    // TODO: POST /api/auth/signup — see docs/backend-skills.md Skill 4
    setTimeout(() => setLoading(false), 800);
  };

  return (
    <main className="min-h-[calc(100vh-160px)] flex items-center justify-center px-6 py-16 bg-[#fafaf8]">
      <div className="w-full max-w-md">

        {/* Header */}
        <div className="text-center mb-10">
          <Link href="/" className="inline-block mb-8">
            <p className="font-display text-2xl font-light tracking-[0.18em] text-[#1a1a1a]">LA MAISON</p>
            <p className="font-body text-[10px] tracking-[0.42em] text-[#8a8a8a] font-light mt-[3px]">ARCHIVE</p>
          </Link>
          <h1 className="font-display text-3xl font-light text-[#1a1a1a] mb-2">
            {tab === "login" ? "歡迎回來" : "建立帳號"}
          </h1>
          <p className="font-body text-sm font-light text-[#8a8a8a]">
            {tab === "login" ? "登入以追蹤您的代購訂單" : "加入我們，開始您的精品代購體驗"}
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex border-b border-[#e8e4dc] mb-8">
          <button
            onClick={() => { setTab("login"); setError(""); }}
            className={`flex-1 pb-3 font-body text-sm tracking-[0.1em] transition-colors ${
              tab === "login"
                ? "text-[#1a1a1a] border-b-2 border-[#c9a96e] -mb-px"
                : "text-[#8a8a8a] hover:text-[#1a1a1a]"
            }`}
          >
            登入
          </button>
          <button
            onClick={() => { setTab("signup"); setError(""); }}
            className={`flex-1 pb-3 font-body text-sm tracking-[0.1em] transition-colors ${
              tab === "signup"
                ? "text-[#1a1a1a] border-b-2 border-[#c9a96e] -mb-px"
                : "text-[#8a8a8a] hover:text-[#1a1a1a]"
            }`}
          >
            註冊
          </button>
        </div>

        {/* Error message */}
        {error && (
          <p className="mb-5 text-center font-body text-xs text-red-500 tracking-wide">{error}</p>
        )}

        {/* Login form */}
        {tab === "login" && (
          <form onSubmit={handleLogin} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <label className="font-body text-[11px] tracking-[0.15em] text-[#8a8a8a] uppercase">電子信箱</label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full border border-[#e8e4dc] bg-white px-4 py-3 font-body text-sm text-[#1a1a1a] placeholder:text-[#c8c4bc] focus:outline-none focus:border-[#c9a96e] transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label className="font-body text-[11px] tracking-[0.15em] text-[#8a8a8a] uppercase">密碼</label>
                <Link href="/forgot-password" className="font-body text-[11px] text-[#c9a96e] hover:opacity-70 transition-opacity">
                  忘記密碼？
                </Link>
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-[#e8e4dc] bg-white px-4 py-3 font-body text-sm text-[#1a1a1a] placeholder:text-[#c8c4bc] focus:outline-none focus:border-[#c9a96e] transition-colors"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full bg-[#1a1a1a] text-[#fafaf8] font-body text-[12px] tracking-[0.2em] py-4 hover:bg-[#2a2a2a] transition-colors disabled:opacity-50"
            >
              {loading ? "登入中..." : "登入"}
            </button>
          </form>
        )}

        {/* Signup form */}
        {tab === "signup" && (
          <form onSubmit={handleSignup} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <label className="font-body text-[11px] tracking-[0.15em] text-[#8a8a8a] uppercase">姓名</label>
              <input
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="您的姓名"
                className="w-full border border-[#e8e4dc] bg-white px-4 py-3 font-body text-sm text-[#1a1a1a] placeholder:text-[#c8c4bc] focus:outline-none focus:border-[#c9a96e] transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="font-body text-[11px] tracking-[0.15em] text-[#8a8a8a] uppercase">電子信箱</label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full border border-[#e8e4dc] bg-white px-4 py-3 font-body text-sm text-[#1a1a1a] placeholder:text-[#c8c4bc] focus:outline-none focus:border-[#c9a96e] transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="font-body text-[11px] tracking-[0.15em] text-[#8a8a8a] uppercase">密碼</label>
              <input
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-[#e8e4dc] bg-white px-4 py-3 font-body text-sm text-[#1a1a1a] placeholder:text-[#c8c4bc] focus:outline-none focus:border-[#c9a96e] transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="font-body text-[11px] tracking-[0.15em] text-[#8a8a8a] uppercase">確認密碼</label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-[#e8e4dc] bg-white px-4 py-3 font-body text-sm text-[#1a1a1a] placeholder:text-[#c8c4bc] focus:outline-none focus:border-[#c9a96e] transition-colors"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full bg-[#1a1a1a] text-[#fafaf8] font-body text-[12px] tracking-[0.2em] py-4 hover:bg-[#2a2a2a] transition-colors disabled:opacity-50"
            >
              {loading ? "建立中..." : "建立帳號"}
            </button>
            <p className="text-center font-body text-[11px] text-[#8a8a8a] leading-relaxed">
              註冊即代表您同意我們的{" "}
              <Link href="/privacy" className="text-[#c9a96e] hover:opacity-70 transition-opacity">隱私政策</Link>
            </p>
          </form>
        )}

        {/* Divider */}
        <div className="flex items-center gap-4 my-8">
          <div className="flex-1 h-px bg-[#e8e4dc]" />
          <span className="font-body text-[11px] text-[#c8c4bc] tracking-widest">或</span>
          <div className="flex-1 h-px bg-[#e8e4dc]" />
        </div>

        {/* LINE CTA */}
        <Link
          href="/line"
          className="flex items-center justify-center gap-2 border border-[#c9a96e] text-[#c9a96e] font-body text-[11px] tracking-[0.15em] py-3.5 hover:bg-[#c9a96e] hover:text-[#1a1a1a] transition-all duration-200"
        >
          不想註冊？直接 LINE 客服諮詢
        </Link>

      </div>
    </main>
  );
}
