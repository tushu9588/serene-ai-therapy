import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section id="cta" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl glass-strong p-10 sm:p-16 text-center shadow-glow"
        >
          <div className="absolute inset-0 bg-hero-glow opacity-80 pointer-events-none" />
          <div className="absolute inset-0 grid-pattern opacity-50 pointer-events-none" />
          <div className="relative">
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight">
              Ship the future <span className="text-gradient">this quarter.</span>
            </h2>
            <p className="mt-4 max-w-xl mx-auto text-muted-foreground">
              Join thousands of teams building production AI on Lumen. Free to start, infinitely scalable.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href="#" className="inline-flex items-center gap-2 rounded-xl bg-gradient-brand px-6 py-3 text-sm font-medium text-primary-foreground shadow-glow hover:opacity-95 transition">
                Start free trial <ArrowRight className="size-4" />
              </a>
              <a href="#" className="inline-flex items-center gap-2 glass rounded-xl px-6 py-3 text-sm font-medium hover:bg-white/10 transition">
                Book a demo
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
