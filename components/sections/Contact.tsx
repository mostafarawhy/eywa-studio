export default function Contact() {
  return (
    <section id="contact" className="bg-[#F5F3EE] px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2 items-start">
          <div className="pt-4">
            <p className="mb-3 text-xs font-black uppercase tracking-widest text-[#1B3A1B]">
              Get In Touch
            </p>
            <h2 className="mb-6 text-5xl text-[#0D000D]">
              Let's build
              <br />
              something great.
            </h2>
            <p className="mb-8 text-lg text-[#6C7363]">
              Tell us about your project and we'll get back to you within 24
              hours.
            </p>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(27,58,27,0.08)]">
                  <span className="text-sm text-[#1B3A1B]">✉</span>
                </div>
                <span className="text-sm text-[#6C7363]">
                  hello@novastudio.co
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(27,58,27,0.08)]">
                  <span className="text-sm text-[#1B3A1B]">⚡</span>
                </div>
                <span className="text-sm text-[#6C7363]">
                  Response within 24 hours
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(27,58,27,0.08)]">
                  <span className="text-sm text-[#1B3A1B]">★</span>
                </div>
                <span className="text-sm text-[#6C7363]">
                  5★ rated on Upwork
                </span>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-[#E5E0D5] bg-white p-8 shadow-xl shadow-[rgba(27,58,27,0.06)]">
            <form className="flex flex-col gap-5">
              <div>
                <label className="mb-2 block text-xs font-black uppercase tracking-widest text-[#9A9E8F]">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="Mostafa Rawhy"
                  className="w-full rounded-xl border border-[#E5E0D5] bg-[#F9F8F5] px-4 py-3.5 text-sm text-[#0D000D] outline-none transition-all focus:border-[#1B3A1B] focus:ring-2 focus:ring-[rgba(27,58,27,0.12)]"
                />
              </div>
              <div>
                <label className="mb-2 block text-xs font-black uppercase tracking-widest text-[#9A9E8F]">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#E5E0D5] bg-[#F9F8F5] px-4 py-3.5 text-sm text-[#0D000D] outline-none transition-all focus:border-[#1B3A1B] focus:ring-2 focus:ring-[rgba(27,58,27,0.12)]"
                />
              </div>
              <div>
                <label className="mb-2 block text-xs font-black uppercase tracking-widest text-[#9A9E8F]">
                  Tell Us About Your Project
                </label>
                <textarea
                  rows={5}
                  placeholder="We need a new brand identity and website..."
                  className="w-full rounded-xl border border-[#E5E0D5] bg-[#F9F8F5] px-4 py-3.5 text-sm text-[#0D000D] outline-none transition-all focus:border-[#1B3A1B] focus:ring-2 focus:ring-[rgba(27,58,27,0.12)]"
                />
              </div>
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B3A1B] py-4 text-sm font-black text-white shadow-lg shadow-[rgba(27,58,27,0.25)] transition-all hover:opacity-90"
              >
                Send Message
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
