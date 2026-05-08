import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "Lumen replaced four tools and a contractor. Our ops team now ships in hours what used to take a quarter.",
    name: "Ava Martinez", role: "COO, Northwind", initials: "AM",
  },
  {
    quote: "The agent quality is in another league. It's the first AI product my engineers actually defend.",
    name: "Daniel Okafor", role: "VP Engineering, Helix", initials: "DO",
  },
  {
    quote: "We onboarded 200 reps in a weekend. Pipeline coverage is up 3× and forecasts are finally trustworthy.",
    name: "Priya Shah", role: "Head of Revenue, Cobalt", initials: "PS",
  },
  {
    quote: "Security review was painless. SOC 2, SSO, audit logs — everything an enterprise buyer expects.",
    name: "Marcus Lee", role: "CISO, Quanta", initials: "ML",
  },
  {
    quote: "It feels like hiring ten brilliant analysts who never sleep and remember every conversation.",
    name: "Elena Brandt", role: "Founder, Veridia", initials: "EB",
  },
  {
    quote: "We benchmarked five platforms. Lumen won on accuracy, latency and developer experience by a mile.",
    name: "Kai Nakamura", role: "CTO, Acme Labs", initials: "KN",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Loved by teams</div>
          <h2 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight">
            Built for the teams <span className="text-gradient">defining the next decade</span>
          </h2>
        </div>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="glass rounded-2xl p-6 flex flex-col"
            >
              <div className="flex gap-0.5 text-[oklch(0.85_0.15_85)]">
                {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="size-4 fill-current" />)}
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-foreground/90">"{t.quote}"</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <div className="size-9 rounded-full bg-gradient-brand grid place-items-center text-xs font-semibold text-primary-foreground">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-medium">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
