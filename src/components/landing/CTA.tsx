import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import leaves from "@/assets/leaves.jpg";

export function CTA() {
  return (
    <section id="cta" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2.5rem] p-10 sm:p-16 text-center shadow-glow"
        >
          <img src={leaves} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-[oklch(0.36_0.06_150)]/85 via-[oklch(0.36_0.06_150)]/75 to-[oklch(0.5_0.08_140)]/80" />
          <div aria-hidden className="absolute -top-10 -left-10 size-72 rounded-full bg-[oklch(0.9_0.07_90_/_0.35)] blur-3xl animate-breathe" />
          <div aria-hidden className="absolute -bottom-10 -right-10 size-72 rounded-full bg-[oklch(0.78_0.07_140_/_0.4)] blur-3xl animate-breathe" style={{ animationDelay: "2s" }} />

          <div className="relative text-[oklch(0.97_0.02_95)]">
            <h2 className="font-display text-4xl sm:text-5xl tracking-tight">
              Begin your practice <span className="italic text-[oklch(0.9_0.06_90)]">today.</span>
            </h2>
            <p className="mt-5 max-w-xl mx-auto opacity-90 leading-relaxed">
              Seven days, freely given. A small clearing in the noise of modern life — yours to step into whenever you're ready.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href="#" className="inline-flex items-center gap-2 rounded-full bg-[oklch(0.97_0.02_95)] text-[var(--forest)] px-7 py-3.5 text-sm font-medium hover:opacity-95 transition shadow-soft">
                Start 7-day trial <ArrowRight className="size-4" />
              </a>
              <a href="#" className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium border border-white/30 hover:bg-white/10 transition">
                Gift Solace
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
