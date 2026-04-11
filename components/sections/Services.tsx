const services = [
  {
    num: "01",
    title: "Brand Identity",
    desc: "Logo, color systems, typography, and brand guidelines that make you instantly recognizable.",
    tag: "Strategy + Design",
  },
  {
    num: "02",
    title: "Web Design & Development",
    desc: "Responsive, fast, and conversion-focused websites built on modern stacks.",
    tag: "Design + Dev",
  },
  {
    num: "03",
    title: "Motion Design",
    desc: "Animations, explainer videos, and micro-interactions that bring your brand to life.",
    tag: "Animation",
  },
  {
    num: "04",
    title: "Digital Strategy",
    desc: "Data-driven roadmaps for positioning, growth, and digital presence.",
    tag: "Consulting",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#FFFFFF] px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-xs font-black uppercase tracking-widest text-[#1B3A1B]">
              What We Do
            </p>
            <h2 className="text-5xl text-[#0D000D]">
              Services built
              <br />
              for growth.
            </h2>
          </div>
          <p className="max-w-xs text-[#6C7363]">
            Every service is designed to move the needle — not just look good.
          </p>
        </div>
        <div className="divide-y divide-[#E5E0D5]">
          {services.map((s) => (
            <div
              key={s.num}
              className="group flex cursor-pointer items-center gap-8 py-8 transition-all hover:pl-2"
            >
              <span className="min-w-[40px] text-sm font-black text-[#C8D0C0] transition-colors group-hover:text-[#1B3A1B]">
                {s.num}
              </span>
              <div className="flex-1">
                <h3 className="mb-1.5 text-2xl font-black text-[#0D000D] transition-colors group-hover:text-[#1B3A1B]">
                  {s.title}
                </h3>
                <p className="text-[#6C7363]">{s.desc}</p>
              </div>
              <span className="hidden rounded-full border border-[rgba(27,58,27,0.2)] bg-[rgba(27,58,27,0.07)] px-3 py-1 text-xs font-bold text-[#1B3A1B] md:block">
                {s.tag}
              </span>
              <span className="text-xl text-[#C8D0C0] transition-all group-hover:translate-x-2 group-hover:text-[#1B3A1B]">
                →
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
