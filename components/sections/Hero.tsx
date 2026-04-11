import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden px-6 min-h-[calc(93vh-73px)] flex flex-col justify-center"
      style={{
        background:
          "linear-gradient(135deg, #E0F0E0 0%, #F5F3EE 45%, #EAF0E8 100%)",
      }}
    >
      {/* Dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle, #C8D0C0 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      {/* Forest green orb top right */}
      <div
        className="pointer-events-none absolute -right-20 -top-20 h-[500px] w-[500px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(27,58,27,0.18) 0%, transparent 65%)",
        }}
      />
      {/* Sage orb bottom left */}
      <div
        className="pointer-events-none absolute -bottom-20 -left-20 h-[380px] w-[380px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(108,115,99,0.12) 0%, transparent 65%)",
        }}
      />
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        {/* Tag */}
        <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-[rgba(27,58,27,0.2)] bg-[rgba(27,58,27,0.08)] px-4 py-1.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1B3A1B] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#1B3A1B]" />
          </span>
          <span className="text-xs font-bold uppercase tracking-widest text-[#1B3A1B]">
            Digital Studio — Cairo
          </span>
        </div>

        <h1 className="mb-4 max-w-4xl text-6xl font-black leading-[1.02] tracking-[-0.04em] text-[#0D000D]">
          We build brands
          <br />
          <span className="text-[#1B3A1B]">that grow.</span>
        </h1>

        <p className="mb-6 max-w-lg text-lg leading-relaxed text-[#6C7363]">
          Strategy, design, and motion for businesses that want to lead their
          market — not follow it.
        </p>

        <div className="mb-8 flex flex-wrap gap-4">
          <Link
            href="#contact"
            className="group flex items-center gap-2 rounded-xl bg-[#1B3A1B] px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-[rgba(27,58,27,0.25)] transition-all hover:opacity-90"
          >
            Start a Project
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
          <Link
            href="#services"
            className="flex items-center gap-2 rounded-xl border border-[#D5D0C5] bg-white/70 px-7 py-3.5 text-sm font-bold text-[#6C7363] backdrop-blur-sm transition-all hover:border-[#1B3A1B] hover:text-[#1B3A1B]"
          >
            See Our Work
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex">
            {[
              { initials: "AK", bg: "#1B3A1B" },
              { initials: "MR", bg: "#0D000D" },
              { initials: "SL", bg: "#6C7363" },
              { initials: "TW", bg: "#262626" },
            ].map((avatar, i) => (
              <div
                key={avatar.initials}
                className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#F5F3EE] text-xs font-black text-white"
                style={{
                  marginLeft: i === 0 ? 0 : -9,
                  background: avatar.bg,
                  zIndex: 4 - i,
                  position: "relative",
                }}
              >
                {avatar.initials}
              </div>
            ))}
          </div>
          <div className="h-7 w-px bg-[#D5D0C5]" />
          <div>
            <div className="text-xs font-bold text-[#1B3A1B]">★★★★★ 5.0</div>
            <div className="text-xs text-[#6C7363]">
              Trusted by{" "}
              <span className="font-bold text-[#0D000D]">40+ clients</span>{" "}
              worldwide
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
