import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "@/lib/motion";

const FACILITY_IMG =
  "https://images.unsplash.com/photo-1496247749665-49cf5b1022e9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODh8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwdGVjaG5vbG9neSUyMGRhcmt8ZW58MHx8fHwxNzg0NDA1NzM1fDA&ixlib=rb-4.1.0&q=85";

const CHAPTERS = [
  {
    n: "01",
    title: "Engineering, not slideware",
    body: "We ship working hardware and software. Every claim we make is backed by a system we have built, integrated, and run in the field.",
  },
  {
    n: "02",
    title: "Built for hard environments",
    body: "Our systems are designed for the places automation usually fails — dust, denial, degradation. Reliability is the specification, not the afterthought.",
  },
  {
    n: "03",
    title: "Partners, from concept to deployment",
    body: "We work alongside industrial leaders, government programs, and research teams — translating requirements into deployable robotics.",
  },
];

export const Manifesto = () => (
  <section
    id="manifesto"
    data-testid="manifesto-section"
    className="relative bg-[#050505] border-b border-[#1A1A1A]"
  >
    <div className="mx-auto max-w-[1500px] px-6 md:px-10 pt-24 md:pt-32 pb-16">
      <p className="overline mb-5">[ 02 ] — Operating Principles</p>
      <h2 className="font-heading font-black tracking-tighter text-4xl md:text-6xl leading-[0.95]">
        How we work.
      </h2>
    </div>

    <div className="mx-auto max-w-[1500px] px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 pb-24 md:pb-32">
      {/* Sticky media / left */}
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-24">
          <div className="relative aspect-[4/5] overflow-hidden border border-[#1A1A1A]">
            <img
              src={FACILITY_IMG}
              alt="Industrial facility interior"
              className="h-full w-full object-cover grayscale"
              style={{ clipPath: "polygon(0 0, 100% 0, 100% 92%, 0 100%)" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/70 to-transparent" />
            <p className="absolute bottom-6 left-6 font-mono-tech text-[0.65rem] tracking-[0.25em] text-[#F5F5F5]">
              ALEXIOS // WORKSHOP
            </p>
          </div>
        </div>
      </div>

      {/* Chapters / right */}
      <div className="lg:col-span-7 lg:col-start-6">
        {CHAPTERS.map((c, i) => (
          <motion.div
            key={c.n}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            data-testid={`chapter-${c.n}`}
            className="border-t border-[#1A1A1A] py-12 flex gap-6 md:gap-10"
          >
            <span className="font-mono-tech text-[#FF3B30] text-lg md:text-xl pt-2 shrink-0">
              {c.n}
            </span>
            <div>
              <h3 className="font-heading font-bold tracking-tight text-2xl md:text-4xl text-[#F5F5F5]">
                {c.title}
              </h3>
              <p className="mt-4 text-[#888888] text-base md:text-lg max-w-xl leading-relaxed">
                {c.body}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Manifesto;
