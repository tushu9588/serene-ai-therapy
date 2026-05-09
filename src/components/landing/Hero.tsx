import { motion } from "framer-motion";
import { ArrowRight, Play, Leaf, Heart, Sun, Wind } from "lucide-react";
import heroForest from "@/assets/hero-forest.jpg";
import meditate from "@/assets/meditate.jpg";
import leaves from "@/assets/leaves.jpg";

export function Hero() {
  return (
    <section className="relative pt-36 sm:pt-44 pb-28 overflow-hidden">
      {/* Cinematic background */}
      <div className="absolute inset-0 -z-10">
        <img
          src={heroForest}
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.97_0.018_95)]/60 via-[oklch(0.97_0.018_95)]/40 to-[oklch(0.97_0.018_95)]" />
        <div className="absolute inset-0 bg-hero-glow opacity-80" />
      </div>

      {/* Floating ambient orbs */}
      <div aria-hidden className="absolute -top-10 left-10 size-72 rounded-full bg-[oklch(0.85_0.09_140_/_0.35)] blur-3xl animate-breathe" />
      <div aria-hidden className="absolute top-40 right-0 size-96 rounded-full bg-[oklch(0.9_0.07_90_/_0.35)] blur-3xl animate-breathe" style={{ animationDelay: "2s" }} />
      <div aria-hidden className="absolute bottom-0 left-1/3 size-80 rounded-full bg-[oklch(0.78_0.07_140_/_0.3)] blur-3xl animate-breathe" style={{ animationDelay: "4s" }} />

      <div className="relative mx-auto max-w-6xl px-4 grid lg:grid-cols-[1.1fr_1fr] gap-14 items-center">
        <div className="text-center lg:text-left">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 glass rounded-full px-3.5 py-1.5 text-xs text-[var(--forest)]"
          >
            <Leaf className="size-3.5" />
            A new season for your inner life
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-display mt-6 text-5xl sm:text-6xl md:text-7xl tracking-tight leading-[1.05]"
          >
            Find your way back to <span className="text-gradient italic">stillness.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 max-w-xl mx-auto lg:mx-0 text-lg text-muted-foreground leading-relaxed"
          >
            Solace is a sanctuary for the modern mind — guided meditations,
            grounded therapy and rituals designed to bring you home to yourself.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-9 flex flex-col sm:flex-row items-center lg:justify-start justify-center gap-3"
          >
            <a
              href="#cta"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-brand px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-glow hover:opacity-95 transition"
            >
              Begin your practice
              <ArrowRight className="size-4 group-hover:translate-x-0.5 transition" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center gap-2 glass rounded-full px-6 py-3.5 text-sm font-medium hover:bg-white/80 transition"
            >
              <Play className="size-4" />
              Watch a 90-second tour
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 flex items-center lg:justify-start justify-center gap-6 text-xs text-muted-foreground"
          >
            <span className="inline-flex items-center gap-1.5"><Heart className="size-3.5" /> 120k members</span>
            <span className="inline-flex items-center gap-1.5"><Sun className="size-3.5" /> 4.9 ★ App Store</span>
            <span className="hidden sm:inline-flex items-center gap-1.5"><Wind className="size-3.5" /> 7-day free</span>
          </motion.div>
        </div>

        {/* Elegant visual composition */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="relative h-[520px] hidden lg:block"
        >
          <div className="absolute right-0 top-0 w-[78%] h-[68%] rounded-[2rem] overflow-hidden shadow-card ring-1 ring-black/5">
            <img src={meditate} alt="Person in meditation" className="w-full h-full object-cover" />
          </div>

          <div className="absolute left-0 bottom-0 w-[58%] h-[48%] rounded-[2rem] overflow-hidden shadow-card ring-1 ring-black/5 animate-float">
            <img src={leaves} alt="Botanical detail" className="w-full h-full object-cover" />
          </div>

          {/* Floating glass card — daily intention */}
          <div className="absolute left-[42%] top-[8%] glass-strong rounded-2xl p-4 w-56 shadow-soft animate-float" style={{ animationDelay: "1.2s" }}>
            <div className="flex items-center gap-2 text-xs text-[var(--forest)]">
              <span className="size-2 rounded-full bg-gradient-brand animate-pulse" />
              Today's intention
            </div>
            <div className="mt-2 font-display text-lg leading-tight">
              "I meet this moment with softness."
            </div>
          </div>

          {/* Floating glass card — breath */}
          <div className="absolute right-[6%] bottom-[2%] glass-strong rounded-2xl p-4 w-52 shadow-soft animate-float" style={{ animationDelay: "2.5s" }}>
            <div className="text-xs text-muted-foreground">Breathwork · 4-7-8</div>
            <div className="mt-2 flex items-center gap-3">
              <div className="size-10 rounded-full bg-gradient-brand grid place-items-center animate-breathe">
                <Wind className="size-4 text-primary-foreground" />
              </div>
              <div>
                <div className="font-display text-lg leading-none">Inhale</div>
                <div className="text-[11px] text-muted-foreground mt-0.5">3 of 8 cycles</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
