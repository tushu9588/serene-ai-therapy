import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import canopy from "@/assets/canopy.jpg";
import { Particles } from "./Particles";

export function CTA() {
  return (
    <section id="cta" className="relative py-32">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="relative overflow-hidden rounded-[3rem] py-20 px-6 sm:px-16 text-center shadow-glow"
        >
          <img src={canopy} alt="" aria-hidden loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-[oklch(0.18_0.025_155)]/85 via-[oklch(0.32_0.05_155)]/75 to-[oklch(0.5_0.12_158)]/70" />
          <div aria-hidden className="absolute -top-20 -left-10 size-96 rounded-full bg-[oklch(0.78_0.11_85_/_0.35)] blur-[120px] animate-breathe" />
          <div aria-hidden className="absolute -bottom-20 -right-10 size-96 rounded-full bg-[oklch(0.5_0.12_158_/_0.4)] blur-[120px] animate-breathe" style={{ animationDelay: "2s" }} />
          <Particles />

          <div className="relative">
            <div className="text-[11px] uppercase tracking-[0.3em] text-gold">A new season begins</div>
            <h2 className="font-display mt-5 text-5xl sm:text-7xl tracking-tight leading-[1.05]">
              Step into your <span className="italic text-shimmer">sanctuary.</span>
            </h2>
            <p className="mt-7 max-w-xl mx-auto text-foreground/75 leading-relaxed text-lg">
              Seven days, freely given. A small clearing in the noise of modern life — yours
              to step into whenever you're ready.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href="#" className="inline-flex items-center gap-2 rounded-full bg-gradient-gold text-primary-foreground px-8 py-4 text-sm font-medium hover:scale-[1.03] transition shadow-glow">
                Begin 7-day trial <ArrowRight className="size-4" />
              </a>
              <a href="#" className="inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-medium border border-white/20 hover:bg-white/10 transition">
                Gift Aurelia
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
