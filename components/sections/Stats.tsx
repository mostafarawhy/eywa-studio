const stats = [
  {
    num: "120+",
    label: "Projects Delivered",
    desc: "Across branding, web, and motion",
  },
  {
    num: "98%",
    label: "Client Satisfaction",
    desc: "Based on post-project surveys",
  },
  { num: "5★", label: "Average Review", desc: "On Upwork and direct clients" },
];

export default function Stats() {
  return (
    <section className="bg-[#1B3A1B] px-6 py-6">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 md:grid-cols-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className="border-l-2 border-white/10 pl-8 first:border-l-0 first:pl-0"
          >
            <div className="mb-1 text-3xl font-black text-[#F5F3EE]">
              {s.num}
            </div>
            <div className="mb-1 text-base font-bold text-[#F5F3EE]">
              {s.label}
            </div>
            <div className="text-sm text-[#6C7363]">{s.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
