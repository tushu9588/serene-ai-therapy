import { motion } from "framer-motion";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Starter", price: "$0", period: "/mo",
    desc: "Explore Lumen with up to 3 teammates.",
    features: ["1 workspace", "100 agent runs / mo", "Community support", "Core integrations"],
    cta: "Start free", highlight: false,
  },
  {
    name: "Pro", price: "$29", period: "/seat / mo",
    desc: "For growing teams running AI in production.",
    features: ["Unlimited workspaces", "10k agent runs / mo", "Priority support", "All integrations", "Custom workflows"],
    cta: "Start 14-day trial", highlight: true,
  },
  {
    name: "Enterprise", price: "Custom", period: "",
    desc: "Advanced security, scale and dedicated support.",
    features: ["SSO / SAML", "Audit logs & SOC 2", "Dedicated infra", "99.99% SLA", "Solutions engineer"],
    cta: "Talk to sales", highlight: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Pricing</div>
          <h2 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight">
            Simple plans that <span className="text-gradient">scale with you</span>
          </h2>
          <p className="mt-4 text-muted-foreground">Start free. Upgrade as your AI footprint grows. Cancel anytime.</p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {tiers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className={`relative rounded-2xl p-6 flex flex-col ${
                t.highlight ? "glass-strong shadow-glow ring-1 ring-[oklch(0.72_0.18_295_/_0.5)]" : "glass"
              }`}
            >
              {t.highlight && (
                <div className="absolute -top-3 left-6 text-[10px] uppercase tracking-widest px-2 py-1 rounded-full bg-gradient-brand text-primary-foreground">
                  Most popular
                </div>
              )}
              <div className="text-sm font-medium text-muted-foreground">{t.name}</div>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-4xl font-semibold tracking-tight">{t.price}</span>
                <span className="text-sm text-muted-foreground">{t.period}</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{t.desc}</p>

              <ul className="mt-6 space-y-2.5 text-sm flex-1">
                {t.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <Check className="size-4 mt-0.5 text-[oklch(0.78_0.17_165)]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#cta"
                className={`mt-7 inline-flex justify-center rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                  t.highlight
                    ? "bg-gradient-brand text-primary-foreground shadow-glow hover:opacity-95"
                    : "glass hover:bg-white/10 text-foreground"
                }`}
              >
                {t.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
