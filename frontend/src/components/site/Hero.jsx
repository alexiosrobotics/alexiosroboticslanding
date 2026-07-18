import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { maskReveal } from "@/lib/motion";

const HERO_IMG =
  "https://images.unsplash.com/photo-1696258687323-495eb76047ca?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwyfHxib3N0b24lMjBkeW5hbWljcyUyMHJvYm90JTIwZG9nfGVufDB8fHx8MTc4NDQwNTczNXww&ixlib=rb-4.1.0&q=85";

const HeadingLine = ({ children, i }) => (
  <span className="block overflow-hidden">
    <motion.span
      custom={i}
      variants={maskReveal}
      initial="hidden"
      animate="show"
      className="block"
    >
      {children}
    </motion.span>
  </span>
);

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  return (
    <section
      ref={ref}
      data-testid="hero-section"
      className="relative min-h-screen w-full overflow-hidden border-b border-[#1B2130]"
    >
      {/* Background product image with parallax + spotlight */}
      <motion.div
        style={{ y: imgY, scale: imgScale }}
        className="absolute inset-0 z-0"
      >
        <img
          src={HERO_IMG}
          alt="Boston Dynamics Spot robot"
          className="h-full w-full object-cover object-right opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06070B] via-[#06070B]/85 to-[#06070B]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06070B] via-transparent to-[#06070B]/60" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 72% 42%, rgba(109,123,220,0.20), transparent 42%)",
          }}
        />
      </motion.div>

      {/* Blueprint grid lines */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.35]">
        <div className="absolute top-0 bottom-0 left-1/4 w-px bg-[#10131C]" />
        <div className="absolute top-0 bottom-0 left-2/4 w-px bg-[#10131C]" />
        <div className="absolute top-0 bottom-0 left-3/4 w-px bg-[#10131C]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1500px] px-6 md:px-10 min-h-screen flex flex-col justify-end pb-16 pt-32">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="overline mb-6 flex items-center gap-3"
          data-testid="hero-overline"
        >
          <span className="h-px w-10 bg-[#6D7BDC]" />
          Autonomous Payloads // Robotics R&amp;D // DoW Topics
        </motion.p>

        <h1 className="font-heading font-black tracking-tighter leading-[0.86] text-[#F5F5F5] text-[15vw] md:text-[10.5vw] lg:text-[9.5rem]">
          <HeadingLine i={0}>ALEXIOS</HeadingLine>
          <HeadingLine i={1}>
            <span className="text-[#6D7BDC]">ROBOTICS</span>
          </HeadingLine>
        </h1>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="lg:col-span-6 text-base md:text-lg text-[#B8BECC] max-w-xl leading-relaxed"
            data-testid="hero-subtext"
          >
            We engineer autonomous payloads and field-ready robotics for
            industrial and government partners — building the hardware and
            software that operates where it matters most.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.8 }}
            className="lg:col-span-6 flex flex-wrap gap-4 lg:justify-end"
          >
            <a
              href="#contact"
              data-testid="hero-cta-inquiry"
              className="group relative overflow-hidden bg-[#6D7BDC] px-7 py-4 flex items-center gap-3"
            >
              <span className="relative z-10 font-mono-tech text-xs uppercase tracking-[0.2em] text-white">
                Engineering Contracts
              </span>
              <ArrowDownRight className="relative z-10 h-4 w-4 text-white group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-300" />
              <span className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            </a>
            <a
              href="#capabilities"
              data-testid="hero-cta-capabilities"
              className="border border-[#3A4256] px-7 py-4 font-mono-tech text-xs uppercase tracking-[0.2em] text-[#F5F5F5] hover:border-[#6D7BDC] hover:text-[#6D7BDC] transition-colors duration-300"
            >
              View Capabilities
            </a>
          </motion.div>
        </div>
      </div>

      {/* corner HUD label */}
      <div className="absolute right-6 top-24 z-10 hidden lg:block text-right">
        <p className="font-mono-tech text-[0.65rem] tracking-[0.25em] text-[#666]">
          FIELD UNIT / SPOT-01
        </p>
        <p className="font-mono-tech text-[0.65rem] tracking-[0.25em] text-[#6D7BDC] mt-1">
          STATUS: PAYLOAD DEV
        </p>
      </div>
    </section>
  );
};

export default Hero;
