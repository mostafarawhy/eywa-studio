import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-[#E5E0D5] bg-[rgba(245,243,238,0.88)] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-[15px] font-black tracking-tight text-[#0D000D]"
        >
          Nova<span className="text-[#1B3A1B]">.</span>
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="#services"
            className="text-sm text-[#9A9E8F] transition-colors hover:text-[#0D000D]"
          >
            Services
          </Link>
          <Link
            href="#about"
            className="text-sm text-[#9A9E8F] transition-colors hover:text-[#0D000D]"
          >
            About
          </Link>
          <Link
            href="#testimonials"
            className="text-sm text-[#9A9E8F] transition-colors hover:text-[#0D000D]"
          >
            Work
          </Link>
          <Link
            href="#contact"
            className="text-sm text-[#9A9E8F] transition-colors hover:text-[#0D000D]"
          >
            Contact
          </Link>
        </div>
        <Link
          href="#contact"
          className="rounded-xl bg-[#1B3A1B] px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-[rgba(27,58,27,0.2)] transition-all hover:opacity-90"
        >
          Start a Project
        </Link>
      </div>
    </nav>
  );
}
