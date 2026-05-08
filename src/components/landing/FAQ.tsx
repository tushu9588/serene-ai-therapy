import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  { q: "How is Lumen different from a generic chatbot?", a: "Lumen orchestrates specialised agents, tools and your data through a workflow engine — so it can plan, take actions and report back, not just answer." },
  { q: "Will my data be used to train models?", a: "Never. We default to zero data retention with model providers and keep your data encrypted with AES-256 at rest." },
  { q: "Can I bring my own model?", a: "Yes. Connect OpenAI, Anthropic, Google, Mistral or self-hosted models. Mix and match per workflow." },
  { q: "How long does setup take?", a: "Most teams are running production workflows the same day. Enterprise deployments typically go live in under two weeks." },
  { q: "Do you support SSO and audit logs?", a: "SAML SSO, SCIM, role-based access and full audit logs are included on the Enterprise plan." },
  { q: "Is there a free trial?", a: "Starter is free forever. Pro includes a 14-day trial with full feature access — no card required." },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4">
        <div className="text-center">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">FAQ</div>
          <h2 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight">Questions, answered</h2>
        </div>

        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="glass rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm sm:text-base font-medium">{f.q}</span>
                  <Plus className={`size-4 shrink-0 transition-transform ${isOpen ? "rotate-45" : ""}`} />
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
                      <p className="px-5 pb-5 text-sm text-muted-foreground">{f.a}</p>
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
