import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  { quote: "Solace became the quiet hour of my day. I sleep deeper, react less, and finally feel at home in my own skin.", name: "Ava M.", role: "Member · 9 months", initials: "AM" },
  { quote: "The therapist-led journey on grief unlocked something I'd been carrying for years. It's tender, and it works.", name: "Daniel O.", role: "Member · 1 year", initials: "DO" },
  { quote: "I came for sleep. I stayed for the rituals. My mornings feel sacred again.", name: "Priya S.", role: "Member · 6 months", initials: "PS" },
  { quote: "Beautifully made. Every detail feels like it was designed by someone who actually cares about your nervous system.", name: "Marcus L.", role: "Member · 3 months", initials: "ML" },
  { quote: "I've tried every meditation app. Solace is the first one that feels like a real practice, not a productivity hack.", name: "Elena B.", role: "Member · 2 years", initials: "EB" },
  { quote: "The breathwork before big meetings has genuinely changed how I show up — calmer, kinder, clearer.", name: "Kai N.", role: "Member · 1 year", initials: "KN" },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs uppercase tracking-[0.2em] text-[var(--forest)]/70">Stories from members</div>
          <h2 className="font-display mt-3 text-4xl sm:text-5xl tracking-tight">
            A quieter mind, <span className="text-gradient italic">a softer day</span>
          </h2>
        </div>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="glass rounded-3xl p-7 flex flex-col shadow-soft"
            >
              <Quote className="size-6 text-[var(--sage)]" />
              <blockquote className="mt-4 text-[15px] leading-relaxed text-foreground/90 font-display italic">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 pt-5 border-t border-[var(--forest)]/10">
                <div className="size-10 rounded-full bg-gradient-brand grid place-items-center text-xs font-semibold text-primary-foreground">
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
