import { motion } from "framer-motion";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Wander", price: "Free", period: "",
    desc: "A gentle start. No card required.",
    features: ["Daily intention", "5 starter meditations", "Basic breathwork", "Mood check-ins"],
    cta: "Begin freely", highlight: false,
  },
  {
    name: "Sanctuary", price: "$12", period: "/month",
    desc: "Your full daily practice, beautifully guided.",
    features: ["Full library of journeys", "Therapist-led programs", "Sleep stories & soundscapes", "Reflective journaling", "Offline downloads"],
    cta: "Start 7-day trial", highlight: true,
  },
  {
    name: "Circle", price: "$24", period: "/month",
    desc: "For couples, families and small circles of care.",
    features: ["Up to 6 members", "Shared rituals & journeys", "Live monthly sessions", "Priority support", "Everything in Sanctuary"],
    cta: "Gather your circle", highlight: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs uppercase tracking-[0.2em] text-[var(--forest)]/70">Membership</div>
          <h2 className="font-display mt-3 text-4xl sm:text-5xl tracking-tight">
            A practice that <span className="text-gradient italic">honors your pace</span>
          </h2>
          <p className="mt-5 text-muted-foreground">Cancel anytime. Pause anytime. Return whenever you're ready.</p>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-5">
          {tiers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className={`relative rounded-3xl p-8 flex flex-col ${
                t.highlight ? "glass-strong shadow-glow ring-1 ring-[var(--forest)]/15" : "glass shadow-soft"
              }`}
            >
              {t.highlight && (
                <div className="absolute -top-3 left-8 text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-gradient-brand text-primary-foreground">
                  Most loved
                </div>
              )}
              <div className="font-display text-xl">{t.name}</div>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-display text-5xl tracking-tight">{t.price}</span>
                <span className="text-sm text-muted-foreground">{t.period}</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{t.desc}</p>

              <ul className="mt-7 space-y-3 text-sm flex-1">
                {t.features.map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <Check className="size-4 mt-0.5 text-[var(--forest)]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#cta"
                className={`mt-8 inline-flex justify-center rounded-full px-5 py-3 text-sm font-medium transition ${
                  t.highlight
                    ? "bg-gradient-brand text-primary-foreground shadow-glow hover:opacity-95"
                    : "glass hover:bg-white/80 text-foreground"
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
