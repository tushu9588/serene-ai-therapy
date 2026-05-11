import { motion } from "framer-motion";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Wander", price: "Free", period: "",
    desc: "A gentle beginning. No card required.",
    features: ["Daily intention", "5 starter meditations", "Basic breathwork", "Mood check-ins"],
    cta: "Begin freely", highlight: false,
  },
  {
    name: "Sanctuary", price: "$14", period: "/month",
    desc: "Your full daily practice, beautifully guided.",
    features: ["Full library of journeys", "AI therapist conversations", "Cinematic sleep stories", "Reflective journaling", "Offline downloads"],
    cta: "Start 7-day trial", highlight: true,
  },
  {
    name: "Atelier", price: "$28", period: "/month",
    desc: "For couples, families, and small circles of care.",
    features: ["Up to 6 members", "Live monthly sessions with teachers", "Shared journeys & rituals", "Priority human support", "Everything in Sanctuary"],
    cta: "Gather your circle", highlight: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative py-32">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="text-[11px] uppercase tracking-[0.3em] text-gold">Membership</div>
          <h2 className="font-display mt-4 text-5xl sm:text-6xl tracking-tight">
            A practice that <span className="italic text-shimmer">honors your pace.</span>
          </h2>
          <p className="mt-5 text-foreground/65">Cancel anytime. Pause anytime. Return whenever the season feels right.</p>
        </motion.div>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {tiers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className={`relative rounded-3xl p-8 flex flex-col ${
                t.highlight ? "glass-strong shadow-glow ring-1 ring-gold/40" : "glass shadow-soft"
              }`}
            >
              {t.highlight && (
                <div className="absolute -top-3 left-8 text-[10px] uppercase tracking-[0.25em] px-3 py-1 rounded-full bg-gradient-gold text-primary-foreground">
                  Most loved
                </div>
              )}
              <div className="font-display text-2xl">{t.name}</div>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="font-display text-6xl tracking-tight">{t.price}</span>
                <span className="text-sm text-foreground/60">{t.period}</span>
              </div>
              <p className="mt-3 text-sm text-foreground/65">{t.desc}</p>

              <div className="my-7 divider-gold opacity-40" />

              <ul className="space-y-3 text-sm flex-1">
                {t.features.map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <Check className="size-4 mt-0.5 text-gold" />
                    <span className="text-foreground/85">{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#cta"
                className={`mt-9 inline-flex justify-center rounded-full px-5 py-3.5 text-sm font-medium transition ${
                  t.highlight
                    ? "bg-gradient-gold text-primary-foreground shadow-glow hover:scale-[1.02]"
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
