import Noise from "@/components/site/Noise";
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import MarqueeBand from "@/components/site/MarqueeBand";
import Capabilities from "@/components/site/Capabilities";
import Manifesto from "@/components/site/Manifesto";
import FundedResearch from "@/components/site/FundedResearch";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";

export default function Landing() {
  return (
    <div className="relative bg-[#050505] min-h-screen" data-testid="landing-page">
      <Noise />
      <Header />
      <main>
        <Hero />
        <MarqueeBand />
        <Capabilities />
        <Manifesto />
        <FundedResearch />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
