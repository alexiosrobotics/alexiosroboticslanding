import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { fadeUp, viewportOnce } from "@/lib/motion";
import { submitInquiry, subscribeNewsletter } from "@/lib/api";
import { Send, Mail } from "lucide-react";

const TYPES = [
  { key: "general", label: "General" },
  { key: "engineering_contract", label: "Engineering" },
  { key: "funded_research", label: "Research" },
];

const inputCls =
  "bg-[#0D0F15] border-[#1B2130] rounded-none h-12 text-[#F5F5F5] placeholder:text-[#555] focus-visible:ring-0 focus-visible:border-[#6070D8] transition-colors duration-200";

const InquiryForm = ({ type }) => {
  const [form, setForm] = useState({ name: "", email: "", organization: "", message: "" });
  const [loading, setLoading] = useState(false);

  const upd = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please complete name, email, and message.");
      return;
    }
    setLoading(true);
    try {
      await submitInquiry({ ...form, inquiry_type: type });
      toast.success("Transmission received. We'll be in touch.");
      setForm({ name: "", email: "", organization: "", message: "" });
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4" data-testid={`inquiry-form-${type}`}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input data-testid="field-name" placeholder="Full name" value={form.name} onChange={upd("name")} className={inputCls} />
        <Input data-testid="field-email" type="email" placeholder="Work email" value={form.email} onChange={upd("email")} className={inputCls} />
      </div>
      <Input data-testid="field-org" placeholder="Organization / Agency" value={form.organization} onChange={upd("organization")} className={inputCls} />
      <Textarea
        data-testid="field-message"
        placeholder={
          type === "funded_research"
            ? "Describe the solicitation, topic, or research scope..."
            : type === "engineering_contract"
            ? "Describe the engineering contract or system you need..."
            : "How can we help?"
        }
        value={form.message}
        onChange={upd("message")}
        rows={5}
        className={`${inputCls} h-auto py-3`}
      />
      <Button
        type="submit"
        disabled={loading}
        data-testid="submit-inquiry"
        className="group relative overflow-hidden rounded-none bg-[#6070D8] hover:bg-[#6070D8] h-12 px-8 w-full sm:w-auto"
      >
        <span className="relative z-10 flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-white">
          {loading ? "Sending..." : "Send Inquiry"} <Send className="h-4 w-4" />
        </span>
        <span className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
      </Button>
    </form>
  );
};

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!email) return toast.error("Enter your email.");
    setLoading(true);
    try {
      await subscribeNewsletter(email);
      toast.success("Subscribed. Welcome to the signal.");
      setEmail("");
    } catch (err) {
      const msg = err?.response?.data?.detail || "Subscription failed. Try again.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#0D0F15] border border-[#1B2130] border-t-2 border-t-[#6070D8] p-8 md:p-10 h-full flex flex-col justify-center">
      <Mail className="h-7 w-7 text-[#6070D8] mb-6" strokeWidth={1.4} />
      <p className="overline mb-3">Signal / Newsletter</p>
      <h3 className="font-heading font-bold text-2xl tracking-tight text-[#F5F5F5]">
        Follow the research.
      </h3>
      <p className="mt-3 text-sm text-[#8A90A2] leading-relaxed">
        Program updates, capability releases, and open solicitations — direct to
        your inbox.
      </p>
      <form onSubmit={submit} className="mt-6 space-y-3" data-testid="newsletter-form">
        <Input
          data-testid="newsletter-email"
          type="email"
          placeholder="you@organization.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputCls}
        />
        <Button
          type="submit"
          disabled={loading}
          data-testid="newsletter-submit"
          className="group relative overflow-hidden w-full rounded-none h-12 bg-[#6070D8] hover:bg-[#6070D8]"
        >
          <span className="relative z-10 font-mono-tech text-xs uppercase tracking-[0.2em] text-white">
            {loading ? "Subscribing..." : "Subscribe"}
          </span>
          <span className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
        </Button>
      </form>
    </div>
  );
};

export const Contact = () => (
  <section
    id="contact"
    data-testid="contact-section"
    className="relative bg-[#06070B] border-b border-[#1B2130]"
  >
    <div className="mx-auto max-w-[1500px] px-6 md:px-10 py-24 md:py-32">
      <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce}>
        <p className="overline mb-5">[ 03 ] — Contact</p>
        <h2 className="font-heading font-black tracking-tighter text-4xl md:text-6xl leading-[0.95] max-w-3xl">
          Start an inquiry.
        </h2>
        <p className="mt-6 text-[#8A90A2] max-w-xl leading-relaxed">
          Reach us for anything — and especially if you have an engineering
          contract or funded research topic in mind.
        </p>
        <a
          href="mailto:alexiosrobotics@gmail.com"
          data-testid="contact-email"
          className="mt-5 inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-[#6070D8] hover:text-[#F5F5F5] transition-colors duration-200"
        >
          <Mail className="h-4 w-4" /> alexiosrobotics@gmail.com
        </a>
      </motion.div>

      <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-[#06070B] border border-[#1B2130] border-t-2 border-t-[#6070D8] p-8 md:p-10">
          <Tabs defaultValue="general">
            <TabsList className="bg-[#0D0F15] border border-[#1B2130] rounded-none p-1 mb-8 h-auto flex-wrap">
              {TYPES.map((t) => (
                <TabsTrigger
                  key={t.key}
                  value={t.key}
                  data-testid={`tab-${t.key}`}
                  className="rounded-none font-mono-tech text-xs uppercase tracking-[0.15em] data-[state=active]:bg-[#6070D8] data-[state=active]:text-white text-[#8A90A2] px-4 py-2"
                >
                  {t.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {TYPES.map((t) => (
              <TabsContent key={t.key} value={t.key}>
                <InquiryForm type={t.key} />
              </TabsContent>
            ))}
          </Tabs>
        </div>

        <div className="lg:col-span-5">
          <Newsletter />
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
