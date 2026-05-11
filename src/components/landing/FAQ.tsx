import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  { q: "Is Aurelia a replacement for therapy?", a: "No. Aurelia complements professional care with daily practice, but it is not a substitute for therapy or medical treatment. We always point you to professional help when it matters." },
  { q: "What if I've never meditated before?", a: "Most of our members haven't. Every journey begins with short, simple practices — three to five minutes is enough to start." },
  { q: "Who creates the content?", a: "Our practices are co-created with licensed psychologists, somatic therapists, breathwork facilitators and meditation teachers from around the world." },
  { q: "How does the AI therapist work?", a: "Our AI is trained on the work of leading clinical psychologists and reviewed continuously by our clinical board. It is private, gentle, and never replaces a human professional." },
  { q: "How private is my data?", a: "Deeply. Your reflections and mood entries are encrypted, never sold, and never used to train external models. Your inner life belongs to you." },
  { q: "Can I cancel anytime?", a: "Yes — and pausing is always free. Return whenever the season feels right." },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-32">
      <div className="mx-auto max-w-3xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="text-[11px] uppercase tracking-[0.3em] text-gold">FAQ</div>
          <h2 className="font-display mt-4 text-5xl sm:text-6xl tracking-tight">Questions, <span className="italic text-shimmer">gently answered.</span></h2>
        </motion.div>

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
                  <Plus className={`size-4 shrink-0 transition-transform text-gold ${isOpen ? "rotate-45" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm text-foreground/70 leading-relaxed">{f.a}</p>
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
