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
    className="bg-[#0D0F15] border-b border-[#1B2130] py-6"
  >
    <Marquee speed={38} gradient={false} autoFill>
      {ITEMS.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className="font-mono-tech uppercase tracking-[0.28em] text-sm text-[#8A90A2] px-8">
            {t}
          </span>
          <span className="h-1.5 w-1.5 rotate-45 bg-[#6D7BDC]" />
        </span>
      ))}
    </Marquee>
  </section>
);

export default MarqueeBand;
