import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  { q: "Is Solace a replacement for therapy?", a: "No. Solace complements professional care with daily practices, but it is not a substitute for therapy or medical treatment. We'll always point you to professional help when it matters." },
  { q: "What if I've never meditated before?", a: "Most of our members haven't. Every journey begins with short, simple practices — three to five minutes is enough to start." },
  { q: "Who creates the content?", a: "Our practices are co-created with licensed psychologists, somatic therapists, breathwork facilitators and meditation teachers from around the world." },
  { q: "Can I use Solace offline?", a: "Yes. On Sanctuary and Circle plans you can download journeys, sleep stories and soundscapes for offline use." },
  { q: "How private is my data?", a: "Deeply. Your reflections and mood entries are encrypted, never sold, and never used to train external models. Your inner life belongs to you." },
  { q: "Can I cancel anytime?", a: "Yes — and pausing is always free. Return whenever the season feels right." },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4">
        <div className="text-center">
          <div className="text-xs uppercase tracking-[0.2em] text-[var(--forest)]/70">FAQ</div>
          <h2 className="font-display mt-3 text-4xl sm:text-5xl tracking-tight">Questions, gently answered</h2>
        </div>

        <div className="mt-14 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="glass rounded-2xl overflow-hidden shadow-soft">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-base font-medium">{f.q}</span>
                  <Plus className={`size-4 shrink-0 transition-transform text-[var(--forest)] ${isOpen ? "rotate-45" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
