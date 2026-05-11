const LINKS = {
  Explore: ["Features", "How It Works", "Pricing", "Changelog", "Roadmap"],
  Company: ["About Us", "Blog", "Careers", "Press Kit", "Contact"],
  Support: ["Help Centre", "Privacy Policy", "Terms of Service", "Cookie Policy"],
  Integrations: ["Apple Health", "Google Fit", "Calm", "Headspace", "Therapist Portal"],
};

export default function Footer() {
  return (
    <footer
      className="relative"
      style={{ background: "var(--w-moss)", borderTop: "1px solid rgba(108,155,100,0.15)" }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center"
                style={{ background: "rgba(168,197,160,0.2)", border: "1px solid rgba(168,197,160,0.25)" }}
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="rgba(168,197,160,0.9)">
                  <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 008 20C19 20 22 3 22 3c-1 2-8 3-11 6 0 0 1.5-5 8-7z"/>
                </svg>
              </div>
              <span className="text-base font-semibold" style={{ color: "#dce8d8", fontFamily: "var(--font-body)" }}>
                Aura Wellness
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-5" style={{ color: "rgba(122,170,110,0.6)" }}>
              A compassionate AI companion for emotional wellbeing and inner growth.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {[
                { label: "Twitter", d: "M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" },
                { label: "Instagram", d: "M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01M6.5 20h11a2 2 0 002-2V6a2 2 0 00-2-2h-11a2 2 0 00-2 2v12a2 2 0 002 2z" },
                { label: "LinkedIn", d: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z" },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:opacity-80"
                  style={{ background: "rgba(168,197,160,0.1)", border: "1px solid rgba(108,155,100,0.2)" }}
                >
                  <svg className="w-4 h-4" fill="none" stroke="rgba(122,170,110,0.7)" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d={s.d} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(LINKS).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-sm font-semibold mb-4" style={{ color: "#dce8d8" }}>{section}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm transition-colors hover:opacity-80"
                      style={{ color: "rgba(122,170,110,0.55)" }}
                      onMouseEnter={(e) => e.target.style.color = "rgba(168,197,160,0.85)"}
                      onMouseLeave={(e) => e.target.style.color = "rgba(122,170,110,0.55)"}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="divider-dark mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs" style={{ color: "rgba(122,170,110,0.4)" }}>
          <p>© {new Date().getFullYear()} Aura Wellness Inc. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse-soft"
              style={{ background: "#7aaa6e" }}
            />
            All systems operational
          </p>
        </div>
      </div>
    </footer>
  );
}
