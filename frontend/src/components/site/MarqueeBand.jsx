import Marquee from "react-fast-marquee";

const ITEMS = [
  "DoW TOPICS",
  "FUNDED RESEARCH",
  "AUTONOMOUS PAYLOADS",
  "BOSTON DYNAMICS SPOT",
  "INDUSTRIAL ROBOTICS",
  "FIELD AUTONOMY",
];

export const MarqueeBand = () => (
  <section
    data-testid="marquee-band"
    className="bg-[#0C0C0C] border-b border-[#1A1A1A] py-6"
  >
    <Marquee speed={38} gradient={false} autoFill>
      {ITEMS.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className="font-mono-tech uppercase tracking-[0.28em] text-sm text-[#888888] px-8">
            {t}
          </span>
          <span className="h-1.5 w-1.5 rotate-45 bg-[#FF3B30]" />
        </span>
      ))}
    </Marquee>
  </section>
);

export default MarqueeBand;
