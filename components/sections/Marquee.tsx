export default function Marquee() {
  const items = [
    "Brand Identity",
    "Web Design",
    "Motion Design",
    "Digital Strategy",
    "UX Design",
    "Creative Direction",
  ];

  return (
    <div className="overflow-hidden bg-[#0D000D] py-4">
      <style>{`
        @keyframes marquee-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .marquee-track {
          animation: marquee-scroll 25s linear infinite;
          display: flex;
          width: max-content;
        }
      `}</style>
      <div className="marquee-track">
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span key={i} className="flex items-center whitespace-nowrap">
            <span className="px-7 text-xs font-bold uppercase tracking-[0.2em] text-[#6C7363]">
              {item}
            </span>
            <span className="text-[#1B3A1B] text-sm">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
