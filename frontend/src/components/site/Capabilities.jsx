import { motion } from "framer-motion";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { Cpu, Bot, Radar, Wrench, ArrowUpRight } from "lucide-react";

const ARM_IMG =
  "https://images.pexels.com/photos/34207359/pexels-photo-34207359.jpeg";

const Cell = ({ children, className = "", testid }) => (
  <motion.div
    variants={fadeUp}
    data-testid={testid}
    className={`group relative border-r border-b border-[#1A1A1A] p-8 md:p-10 hover:bg-[#0C0C0C] transition-colors duration-300 ${className}`}
  >
    {children}
  </motion.div>
);

export const Capabilities = () => (
  <section
    id="capabilities"
    data-testid="capabilities-section"
    className="relative bg-[#050505] border-b border-[#1A1A1A]"
  >
    <div className="mx-auto max-w-[1500px] px-6 md:px-10 pt-24 md:pt-32">
      <p className="overline mb-5">[ 01 ] — What We Build</p>
      <h2 className="font-heading font-black tracking-tighter text-4xl md:text-6xl leading-[0.95] max-w-3xl">
        Payloads, autonomy, and systems built for the field.
      </h2>
    </div>

    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className="mx-auto max-w-[1500px] mt-16 grid grid-cols-1 md:grid-cols-12 border-t border-l border-[#1A1A1A]"
    >
      {/* Feature cell with image, spans wide */}
      <Cell testid="cap-spot" className="md:col-span-8 md:row-span-2 overflow-hidden">
        <div className="relative h-full min-h-[340px] flex flex-col justify-between">
          <div className="relative z-10">
            <Bot className="h-7 w-7 text-[#FF3B30] mb-6" strokeWidth={1.4} />
            <p className="overline mb-3">Active Program</p>
            <h3 className="font-heading font-bold text-2xl md:text-3xl tracking-tight text-[#F5F5F5] max-w-md">
              Payload development for Boston Dynamics Spot
            </h3>
            <p className="mt-4 text-[#888888] max-w-md leading-relaxed">
              Sensor and effector payloads that extend Spot into new mission
              profiles — integrated hardware, onboard compute, and control
              software.
            </p>
          </div>
          <span className="relative z-10 mt-8 inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-[#F5F5F5] group-hover:text-[#FF3B30] transition-colors duration-300">
            Learn more <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </Cell>

      <Cell testid="cap-autonomy" className="md:col-span-4">
        <Radar className="h-6 w-6 text-[#FF3B30] mb-5" strokeWidth={1.4} />
        <h3 className="font-heading font-bold text-xl tracking-tight text-[#F5F5F5]">
          Field Autonomy
        </h3>
        <p className="mt-3 text-sm text-[#888888] leading-relaxed">
          Perception and navigation stacks for GPS-denied and unstructured
          environments.
        </p>
      </Cell>

      <Cell testid="cap-software" className="md:col-span-4">
        <Cpu className="h-6 w-6 text-[#FF3B30] mb-5" strokeWidth={1.4} />
        <h3 className="font-heading font-bold text-xl tracking-tight text-[#F5F5F5]">
          Control Software
        </h3>
        <p className="mt-3 text-sm text-[#888888] leading-relaxed">
          Real-time control and teleoperation interfaces engineered for
          reliability under load.
        </p>
      </Cell>

      {/* Image cell */}
      <Cell testid="cap-manufacturing" className="md:col-span-5 overflow-hidden p-0">
        <div className="relative h-full min-h-[240px]">
          <img
            src={ARM_IMG}
            alt="Industrial robotic arm"
            className="absolute inset-0 h-full w-full object-cover grayscale group-hover:grayscale-0 transition-[filter] duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8">
            <p className="overline mb-2">Hardware Integration</p>
            <h3 className="font-heading font-bold text-xl tracking-tight text-[#F5F5F5]">
              Mechatronics &amp; manufacturing
            </h3>
          </div>
        </div>
      </Cell>

      <Cell testid="cap-rd" className="md:col-span-4">
        <Wrench className="h-6 w-6 text-[#FF3B30] mb-5" strokeWidth={1.4} />
        <h3 className="font-heading font-bold text-xl tracking-tight text-[#F5F5F5]">
          Applied R&amp;D
        </h3>
        <p className="mt-3 text-sm text-[#888888] leading-relaxed">
          Rapid prototyping to de-risk hard problems on funded research
          timelines.
        </p>
      </Cell>

      {/* Intentional negative-space cell */}
      <div className="hidden md:block md:col-span-3 border-r border-b border-[#1A1A1A]" />
    </motion.div>
  </section>
);

export default Capabilities;
