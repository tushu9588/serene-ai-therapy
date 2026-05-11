import { useEffect, useRef, useState } from "react";

const PLANS = [
  {
    name: "Seedling",
    price: { monthly: 0, annual: 0 },
    desc: "Begin your journey with no commitment. Free, always.",
    iconBg: "rgba(168,197,160,0.2)",
    iconColor: "#4a7e53",
    features: [
      "10 AI conversations / month",
      "Basic mood tracking",
      "3 guided exercises",
      "Community access",
    ],
    missing: ["Advanced analytics", "Unlimited conversations", "Priority support"],
    cta: "Start for Free",
    ctaClass: "btn-ghost w-full text-center py-3 rounded-full text-sm font-semibold",
  },
  {
    name: "Blossom",
    price: { monthly: 19, annual: 15 },
    desc: "For those ready to nurture their inner world with intention.",
    iconBg: "rgba(61,107,68,0.15)",
    iconColor: "#3d6b44",
    featured: true,
    badge: "Most Loved",
    features: [
      "Unlimited AI conversations",
      "Advanced mood & pattern analytics",
      "Full exercise library (300+)",
      "Voice conversations",
      "Weekly growth reports",
      "Priority support",
    ],
    missing: [],
    cta: "Begin 7-Day Free Trial",
    ctaClass: "btn-primary w-full text-center py-3 rounded-full text-sm font-semibold",
  },
  {
    name: "Grove",
    price: { monthly: 49, annual: 39 },
    desc: "Bring collective healing to your team or organisation.",
    iconBg: "rgba(196,168,130,0.2)",
    iconColor: "#7a5c48",
    features: [
      "Everything in Blossom",
      "Up to 25 members",
      "Admin wellbeing dashboard",
      "Custom onboarding",
      "Dedicated account manager",
      "Compliance reporting",
    ],
    missing: [],
    cta: "Talk to Us",
    ctaClass: "btn-ghost w-full text-center py-3 rounded-full text-sm font-semibold",
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.08 }
    );
    sectionRef.current?.querySelectorAll(".reveal")?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="pricing" className="relative py-28 overflow-hidden section-light" ref={sectionRef}>
      <div className="orb orb-forest w-[500px] h-[500px] -bottom-40 left-1/2 -translate-x-1/2 opacity-20" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="text-center mb-14 reveal">
          <span className="badge mb-5 inline-block">Simple Pricing</span>
          <h2 className="font-display text-4xl sm:text-5xl mb-5 leading-[1.1]"
            style={{ color: "var(--w-text-primary)", fontWeight: 400 }}>
            Invest in your{" "}
            <span className="italic gradient-text-warm">flourishing</span>
          </h2>
          <p className="text-lg leading-relaxed max-w-xl mx-auto mb-9" style={{ color: "var(--w-text-muted)" }}>
            No hidden costs. Cancel any time. Start where you are.
          </p>

          {/* Toggle */}
          <div
            className="inline-flex items-center gap-3 rounded-full px-5 py-2.5"
            style={{ background: "rgba(255,253,248,0.9)", border: "1px solid var(--w-border)" }}
          >
            <span className="text-sm font-medium" style={{ color: !annual ? "var(--w-text-primary)" : "var(--w-text-faint)" }}>Monthly</span>
            <button
              onClick={() => setAnnual(!annual)}
              className="relative w-11 h-6 rounded-full transition-colors duration-300"
              style={{ background: annual ? "var(--w-forest)" : "rgba(168,197,160,0.4)" }}
            >
              <span
                className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-300"
                style={{ transform: annual ? "translateX(20px)" : "translateX(0)" }}
              />
            </button>
            <span className="text-sm font-medium" style={{ color: annual ? "var(--w-text-primary)" : "var(--w-text-faint)" }}>
              Annual <span className="badge ml-1 text-[10px]" style={{ color: "var(--w-forest)" }}>−20%</span>
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-stretch reveal">
          {PLANS.map((plan, i) => (
            <div
              key={plan.name}
              className={`pricing-card rounded-3xl p-8 flex flex-col relative overflow-hidden ${plan.featured ? "featured" : ""}`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {plan.featured && (
                <div
                  className="absolute top-0 left-0 right-0 h-0.5"
                  style={{ background: "linear-gradient(90deg, transparent, rgba(122,170,110,0.7), transparent)" }}
                />
              )}
              {plan.badge && (
                <div
                  className="absolute top-5 right-5 text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full"
                  style={{
                    background: "rgba(168,197,160,0.2)",
                    border: "1px solid rgba(122,170,110,0.35)",
                    color: plan.featured ? "#a8c5a0" : "var(--w-forest)",
                  }}
                >
                  {plan.badge}
                </div>
              )}

              {/* Plan icon */}
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                style={{
                  background: plan.featured ? "rgba(168,197,160,0.15)" : plan.iconBg,
                  color: plan.featured ? "#a8c5a0" : plan.iconColor,
                }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>

              <h3 className="text-xl font-semibold mb-1.5" style={{ color: plan.featured ? "#dce8d8" : "var(--w-text-primary)" }}>
                {plan.name}
              </h3>
              <p className="text-sm mb-5 leading-relaxed" style={{ color: plan.featured ? "rgba(168,197,160,0.7)" : "var(--w-text-muted)" }}>
                {plan.desc}
              </p>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-bold" style={{ color: plan.featured ? "#f4f0e8" : "var(--w-text-primary)" }}>
                    ${annual ? plan.price.annual : plan.price.monthly}
                  </span>
                  {plan.price.monthly > 0 && (
                    <span className="text-sm mb-1.5" style={{ color: plan.featured ? "rgba(168,197,160,0.6)" : "var(--w-text-faint)" }}>
                      /month
                    </span>
                  )}
                </div>
                {annual && plan.price.monthly > 0 && (
                  <p className="text-xs mt-1" style={{ color: plan.featured ? "#7aaa6e" : "var(--w-sage-mid)" }}>
                    Billed annually · Save ${(plan.price.monthly - plan.price.annual) * 12}/yr
                  </p>
                )}
              </div>

              {/* CTA */}
              <a href="#" className={plan.ctaClass} style={
                plan.featured
                  ? {}
                  : { borderColor: "var(--w-border-dark)", color: "var(--w-text-body)" }
              }>
                {plan.cta}
              </a>

              <div className="my-6" style={{ height: 1, background: plan.featured ? "rgba(108,155,100,0.2)" : "var(--w-border)" }} />

              {/* Features */}
              <ul className="space-y-3 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <svg className="w-4 h-4 flex-shrink-0 mt-0.5" fill="none" stroke={plan.featured ? "#7aaa6e" : "#3d6b44"} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <span style={{ color: plan.featured ? "rgba(220,232,216,0.85)" : "var(--w-text-body)" }}>{f}</span>
                  </li>
                ))}
                {plan.missing.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <svg className="w-4 h-4 flex-shrink-0 mt-0.5" fill="none" stroke="rgba(168,197,160,0.3)" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <span style={{ color: "var(--w-text-faint)" }}>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
