export const Footer = () => (
  <footer data-testid="site-footer" className="relative bg-[#050505] pt-24 md:pt-32 overflow-hidden">
    <div className="mx-auto max-w-[1500px] px-6 md:px-10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pb-20">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <span className="h-2 w-2 bg-[#FF3B30]" />
            <span className="font-heading font-black text-lg tracking-tighter">ALEXIOS</span>
          </div>
          <p className="text-sm text-[#888888] leading-relaxed max-w-xs">
            Autonomous payloads and field robotics for industrial and government
            partners.
          </p>
        </div>

        {[
          { h: "Company", items: ["Capabilities", "Research", "Manifesto", "Contact"] },
          { h: "Engage", items: ["Engineering Contracts", "Funded Research", "Partnerships", "Careers"] },
          { h: "Contact", items: ["contact@alexios.robotics", "United States", "DoW Topics", "SBIR / STTR"] },
        ].map((col) => (
          <div key={col.h}>
            <p className="overline mb-5">{col.h}</p>
            <ul className="space-y-3">
              {col.items.map((it) => (
                <li key={it}>
                  <span className="text-sm text-[#888888] hover:text-[#F5F5F5] transition-colors duration-200 cursor-default">
                    {it}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row justify-between gap-4 border-t border-[#1A1A1A] py-8">
        <p className="font-mono-tech text-[0.65rem] tracking-[0.25em] text-[#666]">
          © {new Date().getFullYear()} ALEXIOS ROBOTICS — ALL SYSTEMS OPERATIONAL
        </p>
        <p className="font-mono-tech text-[0.65rem] tracking-[0.25em] text-[#666]">
          ENGINEERED FOR THE FIELD
        </p>
      </div>
    </div>

    <div className="select-none pointer-events-none leading-none -mb-[2vw]">
      <p className="font-heading font-black tracking-tighter text-[#0F0F0F] text-[26vw] text-center whitespace-nowrap">
        ALEXIOS
      </p>
    </div>
  </footer>
);

export default Footer;
