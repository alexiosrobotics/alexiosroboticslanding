import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const LINKS = [
  { label: "Capabilities", href: "#capabilities" },
  { label: "Research", href: "#research" },
  { label: "Manifesto", href: "#manifesto" },
  { label: "Contact", href: "#contact" },
];

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      data-testid="site-header"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-[#0D0F15]/75 backdrop-blur-xl border-b border-[#1B2130]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1500px] px-6 md:px-10 h-16 flex items-center justify-between">
        <button
          data-testid="logo-home"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 group"
        >
          <img
            src={`${process.env.PUBLIC_URL}/brand/icon-navy.png`}
            alt="Alexios Robotics logo"
            className="h-7 w-auto group-hover:scale-110 transition-transform duration-300"
          />
          <span className="font-heading font-black text-lg tracking-tighter text-[#F5F5F5]">
            ALEXIOS
          </span>
          <span className="overline hidden sm:inline pt-[3px]">ROBOTICS</span>
        </button>

        <nav className="hidden md:flex items-center gap-9">
          {LINKS.map((l) => (
            <button
              key={l.href}
              data-testid={`nav-${l.label.toLowerCase()}`}
              onClick={() => go(l.href)}
              className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#8A90A2] hover:text-[#F5F5F5] transition-colors duration-200"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <button
          data-testid="header-cta"
          onClick={() => go("#contact")}
          className="group relative overflow-hidden border border-[#6D7BDC] px-5 py-2"
        >
          <span className="relative z-10 font-mono-tech text-xs uppercase tracking-[0.2em] text-[#6D7BDC] group-hover:text-white transition-colors duration-300">
            Start Inquiry
          </span>
          <span className="absolute inset-0 bg-[#6D7BDC] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
        </button>
      </div>
    </motion.header>
  );
};

export default Header;
