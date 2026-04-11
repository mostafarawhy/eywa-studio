const testimonials = [
  {
    quote:
      "Nova Studio completely transformed how our brand shows up online. The results were immediate — more inquiries, better conversions, stronger positioning.",
    name: "Adam Khalil",
    role: "CEO, Strive Digital",
    initials: "AK",
    color: "#1B3A1B",
  },
  {
    quote:
      "The team delivered ahead of schedule and the quality exceeded everything we expected. Our new site has cut our bounce rate in half.",
    name: "Sara Lennox",
    role: "Founder, Lumio Agency",
    initials: "SL",
    color: "#6C7363",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-[#FFFFFF] px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-4">
          <p className="mb-3 text-xs font-black uppercase tracking-widest text-[#1B3A1B]">
            Testimonials
          </p>
          <h2 className="text-5xl text-[#0D000D]">Clients who trust us.</h2>
        </div>
        <div className="divide-y divide-[#E5E0D5]">
          {testimonials.map((t) => (
            <div key={t.name} className="grid grid-cols-[auto_1fr] gap-6 py-10">
              <div className="pt-1 font-serif text-5xl leading-none text-[#C8D0C0]">
                "
              </div>
              <div>
                <p className="mb-6 text-xl italic leading-relaxed text-[#0D000D]">
                  {t.quote}
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-full text-xs font-black text-white"
                    style={{ background: t.color }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-bold text-[#0D000D]">{t.name}</div>
                    <div className="text-xs text-[#9A9E8F]">{t.role}</div>
                  </div>
                  <div className="ml-auto text-xs font-bold text-[#1B3A1B]">
                    ★★★★★
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
