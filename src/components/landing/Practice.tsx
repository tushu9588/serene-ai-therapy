import { motion } from "framer-motion";
import ritual from "@/assets/ritual.jpg";

const stats = [
  { v: "220k+", l: "members in 38 countries" },
  { v: "4.9 ★", l: "across 28k reviews" },
  { v: "92%", l: "feel calmer in two weeks" },
  { v: "60+", l: "therapists & teachers" },
];

export function Practice() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 grid lg:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-card">
            <img src={ritual} alt="A candle and eucalyptus, lit at dusk" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          </div>
          <div className="absolute -right-6 -bottom-6 glass-strong rounded-2xl p-5 w-60 shadow-soft animate-float">
            <div className="text-[10px] uppercase tracking-[0.25em] text-gold">Evening ceremony</div>
            <div className="font-display mt-2 text-xl leading-tight">Three breaths,<br/>one candle, one wish.</div>
          </div>
          <div className="absolute -left-4 top-10 size-40 rounded-full bg-gradient-gold opacity-30 blur-3xl" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
        >
          <div className="text-[11px] uppercase tracking-[0.3em] text-gold">A daily practice</div>
          <h2 className="font-display mt-4 text-5xl sm:text-6xl tracking-tight leading-[1.05]">
            Small ceremonies. <br/><span className="italic text-shimmer">Profound effects.</span>
          </h2>
          <p className="mt-6 text-foreground/70 leading-relaxed text-lg">
            Aurelia turns each day into a series of soft thresholds — moments to pause,
            breathe, name what you feel, and return to your life with more presence.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div key={s.l} className="glass rounded-2xl p-5">
                <div className="font-display text-3xl text-gradient">{s.v}</div>
                <div className="mt-1 text-xs text-foreground/65">{s.l}</div>
              </div>
            ))}
          </div>

          <a href="#cta" className="mt-10 inline-flex items-center gap-2 rounded-full bg-gradient-gold px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-glow hover:scale-[1.02] transition">
            Begin your daily practice
          </a>
        </motion.div>
      </div>
    </section>
  );
}
