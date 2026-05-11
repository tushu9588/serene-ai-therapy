import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  { quote: "Aurelia is the first thing in years that has met me at the level I'm actually living at — soft, real, and quietly powerful.", name: "Ava M.", role: "Member · 14 months", initials: "AM" },
  { quote: "The grief journey unlocked something I'd been carrying for a decade. I cried, I rested, I came back to myself.", name: "Daniel O.", role: "Member · 1 year", initials: "DO" },
  { quote: "I came for sleep. I stayed for the rituals. My mornings finally feel sacred again.", name: "Priya S.", role: "Member · 8 months", initials: "PS" },
  { quote: "Designed like a piece of art. Felt like being held by someone who actually understands the nervous system.", name: "Marcus L.", role: "Member · 3 months", initials: "ML" },
  { quote: "I've tried every meditation app. This one feels like a real practice, not a productivity hack.", name: "Elena B.", role: "Member · 2 years", initials: "EB" },
  { quote: "Breathwork before big meetings has changed how I show up — calmer, kinder, clearer.", name: "Kai N.", role: "Member · 1 year", initials: "KN" },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-32">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="text-[11px] uppercase tracking-[0.3em] text-gold">Stories from members</div>
          <h2 className="font-display mt-4 text-5xl sm:text-6xl tracking-tight">
            A quieter mind, <span className="italic text-shimmer">a softer day.</span>
          </h2>
        </motion.div>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.1 }}
              className="glass rounded-3xl p-7 flex flex-col shadow-soft"
            >
              <Quote className="size-6 text-gold" />
              <blockquote className="mt-4 text-[15px] leading-relaxed text-foreground/85 font-display italic">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-3 pt-5 border-t border-white/10">
                <div className="size-10 rounded-full bg-gradient-gold grid place-items-center text-xs font-semibold text-primary-foreground">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-medium">{t.name}</div>
                  <div className="text-xs text-foreground/55">{t.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
