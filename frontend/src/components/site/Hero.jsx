import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { maskReveal } from "@/lib/motion";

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
  const markY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const markScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section
      ref={ref}
      data-testid="hero-section"
      className="relative min-h-screen w-full overflow-hidden border-b border-[#1B2130] bg-[#06070B]"
    >
      {/* Atmospheric background — no third-party robot imagery */}
      <div className="absolute inset-0 z-0">
        {/* Deep navy radial anchor from the brand mark */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 72% 45%, rgba(50,62,118,0.45), transparent 55%)",
          }}
        />
        {/* Accent glow for depth + focus */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 78% 40%, rgba(96,112,216,0.18), transparent 40%)",
          }}
        />
        {/* Bottom vignette so headline reads crisply */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#06070B] via-transparent to-[#06070B]/30" />
      </div>

      {/* Oversized brand-mark watermark with subtle parallax */}
      <motion.img
        src={`${process.env.PUBLIC_URL}/brand/icon-navy.png`}
        alt=""
        aria-hidden="true"
        style={{ y: markY, scale: markScale }}
        className="pointer-events-none select-none absolute top-1/2 right-[-6vw] -translate-y-1/2 z-0 w-[68vw] max-w-[900px] opacity-[0.12]"
      />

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
          <span className="h-px w-10 bg-[#6070D8]" />
          Autonomous Payloads // Robotics R&amp;D // DoW Topics
        </motion.p>

        <h1 className="font-heading font-black tracking-tighter leading-[0.86] text-[#F5F5F5] text-[15vw] md:text-[10.5vw] lg:text-[9.5rem]">
          <HeadingLine i={0}>ALEXIOS</HeadingLine>
          <HeadingLine i={1}>
            <span className="text-[#6070D8]">ROBOTICS</span>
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
              className="group relative overflow-hidden bg-[#6070D8] px-7 py-4 flex items-center gap-3"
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
              className="border border-[#3A4256] px-7 py-4 font-mono-tech text-xs uppercase tracking-[0.2em] text-[#F5F5F5] hover:border-[#6070D8] hover:text-[#6070D8] transition-colors duration-300"
            >
              View Capabilities
            </a>
          </motion.div>
        </div>
      </div>

      {/* corner HUD label */}
      <div className="absolute right-6 top-24 z-10 hidden lg:block text-right">
        <p className="font-mono-tech text-[0.65rem] tracking-[0.25em] text-[#666]">
          FIELD UNIT / A-01
        </p>
        <p className="font-mono-tech text-[0.65rem] tracking-[0.25em] text-[#6070D8] mt-1">
          STATUS: PAYLOAD DEV
        </p>
      </div>
    </section>
  );
};

export default Hero;
