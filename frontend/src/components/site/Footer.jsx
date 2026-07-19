export const Footer = () => (
  <footer data-testid="site-footer" className="relative bg-[#06070B] pt-24 md:pt-32 overflow-hidden">
    <div className="mx-auto max-w-[1500px] px-6 md:px-10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pb-20">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2.5 mb-4">
            <img src={`${process.env.PUBLIC_URL}/brand/icon-navy.png`} alt="Alexios Robotics logo" className="h-7 w-auto" />
            <span className="font-heading font-black text-lg tracking-tighter">ALEXIOS</span>
          </div>
          <p className="text-sm text-[#8A90A2] leading-relaxed max-w-xs">
            Advanced robotics specializing in human safety and risk prevention.
          </p>
        </div>

        {[
          { h: "Company", items: ["Capabilities", "Research", "Manifesto", "Contact"] },
          { h: "Engage", items: ["Engineering Contracts", "Funded Research", "Partnerships", "Careers"] },
          { h: "Contact", items: ["alexiosrobotics@gmail.com", "United States", "DoW Topics", "SBIR / STTR"] },
        ].map((col) => (
          <div key={col.h}>
            <p className="overline mb-5">{col.h}</p>
            <ul className="space-y-3">
              {col.items.map((it) => (
                <li key={it}>
                  {it.includes("@") ? (
                    <a
                      href={`mailto:${it}`}
                      data-testid="footer-email"
                      className="text-sm text-[#8A90A2] hover:text-[#6070D8] transition-colors duration-200 break-all"
                    >
                      {it}
                    </a>
                  ) : (
                    <span className="text-sm text-[#8A90A2] hover:text-[#F5F5F5] transition-colors duration-200 cursor-default">
                      {it}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row justify-between gap-4 border-t border-[#1B2130] py-8">
        <p className="font-mono-tech text-[0.65rem] tracking-[0.25em] text-[#666]">
          © {new Date().getFullYear()} ALEXIOS ROBOTICS — ALL SYSTEMS OPERATIONAL
        </p>
        <p className="font-mono-tech text-[0.65rem] tracking-[0.25em] text-[#666]">
          ENGINEERED FOR THE FIELD
        </p>
      </div>
    </div>

    <div className="select-none pointer-events-none leading-none -mb-[2vw]">
      <p className="font-heading font-black tracking-tighter text-[#0D1018] text-[26vw] text-center whitespace-nowrap">
        ALEXIOS
      </p>
    </div>
  </footer>
);

export default Footer;
