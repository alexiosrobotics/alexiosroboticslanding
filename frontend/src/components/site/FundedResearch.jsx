import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "@/lib/motion";
import { FileText } from "lucide-react";

const GEARS_IMG =
  "https://images.unsplash.com/photo-1524514587686-e2909d726e9b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODh8MHwxfHNlYXJjaHw0fHxpbmR1c3RyaWFsJTIwdGVjaG5vbG9neSUyMGRhcmt8ZW58MHx8fHwxNzg0NDA1NzM1fDA&ixlib=rb-4.1.0&q=85";

export const FundedResearch = () => (
  <section
    id="research"
    data-testid="funded-research-section"
    className="relative overflow-hidden border-b border-[#1B2130]"
  >
    <img
      src={GEARS_IMG}
      alt="Precision machinery"
      className="absolute inset-0 h-full w-full object-cover opacity-25"
    />
    <div className="absolute inset-0 bg-[#0A0E1E]/85" />
    <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(50,62,118,0.55) 0%, rgba(50,62,118,0.15) 45%, transparent 70%)" }} />
    <div className="absolute inset-y-0 left-0 w-1.5 bg-[#323e76]" />

    <div className="relative z-10 mx-auto max-w-[1500px] px-6 md:px-10 py-24 md:py-40">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="border-l-4 border-[#6D7BDC] pl-6 md:pl-10 max-w-3xl"
      >
        <p className="overline mb-6 flex items-center gap-3">
          <FileText className="h-4 w-4 text-[#6D7BDC]" />
          Funded Research Contracts
        </p>
        <h2 className="font-heading font-black tracking-tighter text-4xl md:text-7xl leading-[0.9] text-[#F5F5F5]">
          We take funded research contracts.
        </h2>
        <p className="mt-8 text-lg md:text-xl text-[#B8BECC] leading-relaxed">
          Alexios Robotics partners with government programs, grant funders, and
          industrial sponsors to pursue applied robotics research. We are
          actively engaging on DoW topics and are open to new solicitations.
        </p>

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-px bg-[#1B2130] border border-[#1B2130] max-w-2xl">
          {[
            ["Contract Vehicles", "SBIR / STTR / BAA"],
            ["Focus", "Autonomy & Payloads"],
            ["Status", "Open to solicitations"],
          ].map(([k, v]) => (
            <div key={k} className="bg-[#06070B] p-6">
              <p className="overline mb-2">{k}</p>
              <p className="font-heading font-bold text-[#F5F5F5] text-sm md:text-base leading-tight">
                {v}
              </p>
            </div>
          ))}
        </div>

        <a
          href="#contact"
          data-testid="research-cta"
          className="group relative mt-12 inline-flex overflow-hidden bg-[#6D7BDC] px-8 py-4"
        >
          <span className="relative z-10 font-mono-tech text-xs uppercase tracking-[0.2em] text-white">
            Discuss a Research Contract
          </span>
          <span className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
        </a>
      </motion.div>
    </div>
  </section>
);

export default FundedResearch;
