import Link from "next/link";

export default function About() {
  return (
    <section id="about" className="bg-[#F5F3EE] px-6 py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 md:grid-cols-2">
        <div>
          <p className="mb-3 text-xs font-black uppercase tracking-widest text-[#1B3A1B]">
            About Us
          </p>
          <h2 className="mb-6 text-5xl text-[#0D000D]">
            A studio that
            <br />
            actually delivers.
          </h2>
          <p className="mb-4 text-[#6C7363]">
            We're a small, senior team of designers, developers, and
            strategists. No juniors on your project. No handoffs to agencies.
          </p>
          <p className="mb-8 text-[#6C7363]">
            Based in Cairo. Working globally. Every project gets our full
            attention — not a template.
          </p>
          <Link
            href="#contact"
            className="text-sm font-bold text-[#1B3A1B] hover:underline"
          >
            Meet the team →
          </Link>
        </div>
        <div
          className="relative h-80 overflow-hidden rounded-2xl"
          style={{ background: "linear-gradient(135deg, #E0F0E0, #EEF5EE)" }}
        >
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#1B3A1B]" />
          <div className="flex h-full items-center justify-center text-sm font-medium text-[#9A9E8F]">
            Team Photo
          </div>
        </div>
      </div>
    </section>
  );
}
