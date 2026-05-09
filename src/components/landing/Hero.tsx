import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles, Wind, Heart } from "lucide-react";
import heroMountains from "@/assets/hero-cinematic.png";
import { Particles } from "./Particles";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center pt-32 pb-24 overflow-hidden">
      {/* Cinematic layered background — GPU-friendly: animation on transform, contained, no blur on the image */}
      <div className="absolute inset-0 -z-10 [contain:paint] [transform:translateZ(0)]">
        <div className="absolute inset-0 motion-safe:animate-[breathe_18s_ease-in-out_infinite] will-change-transform [backface-visibility:hidden]">
          <img
            src={heroMountains}
            alt=""
            aria-hidden
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover scale-110"
          />
        </div>
        {/* depth gradients — softer top, deeper bottom for legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.18_0.025_155)]/20 via-[oklch(0.18_0.025_155)]/55 to-[oklch(0.14_0.02_155)]/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.18_0.025_155)]/55 via-transparent to-[oklch(0.18_0.025_155)]/45" />
        <div className="absolute inset-0 bg-hero-glow opacity-70 mix-blend-soft-light" />
        <div className="absolute inset-0 vignette pointer-events-none" />
      </div>

      {/* Ambient glow orbs — fewer, lighter blur, transform-only animation */}
      <div aria-hidden className="hidden sm:block absolute -top-20 left-10 size-[24rem] rounded-full bg-[oklch(0.5_0.12_158_/_0.3)] blur-3xl motion-safe:animate-breathe will-change-transform [transform:translateZ(0)]" />
      <div aria-hidden className="hidden md:block absolute top-40 right-0 size-[28rem] rounded-full bg-[oklch(0.78_0.11_85_/_0.22)] blur-3xl motion-safe:animate-breathe will-change-transform [transform:translateZ(0)]" style={{ animationDelay: "2.5s" }} />

      <Particles />

      <div className="relative mx-auto max-w-5xl px-4 text-center w-full">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs text-foreground/80"
        >
          <span className="size-1.5 rounded-full bg-gradient-gold animate-pulse" />
          AI-guided therapy · now in private beta
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="font-display mt-7 text-[2.75rem] sm:text-7xl md:text-[5.5rem] tracking-tight leading-[1.02]"
        >
          The mind is a forest. <br className="hidden sm:block" />
          <span className="italic text-shimmer">We'll walk you through.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="mt-7 max-w-2xl mx-auto text-lg sm:text-xl text-foreground/70 leading-relaxed font-light"
        >
          Aurelia is a luxury sanctuary for the modern psyche — where AI-guided therapy,
          somatic practice and ancient ritual meet to bring you home to yourself.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <a
            href="#cta"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-gold px-8 py-4 text-sm font-medium text-primary-foreground shadow-glow hover:scale-[1.02] transition"
          >
            Begin your journey
            <ArrowRight className="size-4 group-hover:translate-x-1 transition" />
          </a>
          <a
            href="#features"
            className="inline-flex items-center gap-2 glass rounded-full px-7 py-4 text-sm font-medium hover:bg-white/10 transition"
          >
            <Play className="size-4 text-gold" />
            Experience the trailer
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-foreground/60"
        >
          <span className="inline-flex items-center gap-2"><Heart className="size-3.5 text-gold" /> 220k souls served</span>
          <span className="inline-flex items-center gap-2"><Sparkles className="size-3.5 text-gold" /> 4.9 ★ on App Store</span>
          <span className="inline-flex items-center gap-2"><Wind className="size-3.5 text-gold" /> Built with licensed therapists</span>
        </motion.div>

        {/* Cinematic floating ambient cards */}
        <div className="hidden md:block">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9 }}
            className="absolute left-4 top-1/2 -translate-y-1/2 glass-strong rounded-2xl p-4 w-48 text-left animate-float"
          >
            <div className="text-[10px] uppercase tracking-[0.2em] text-gold">Tonight</div>
            <div className="font-display mt-1 text-base leading-tight">Forest rain · 38m</div>
            <div className="mt-3 h-1 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-2/3 bg-gradient-gold" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.1 }}
            className="absolute right-4 top-1/3 glass-strong rounded-2xl p-4 w-52 text-left animate-float"
            style={{ animationDelay: "1.5s" }}
          >
            <div className="flex items-center gap-2">
              <div className="size-9 rounded-full bg-gradient-brand grid place-items-center animate-breathe">
                <Wind className="size-4 text-primary-foreground" />
              </div>
              <div>
                <div className="font-display text-sm leading-none">Inhale, slowly</div>
                <div className="text-[10px] text-foreground/60 mt-1">Box breath · 4·4·4·4</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-foreground/50"
        >
          <div className="mx-auto mb-2 h-8 w-px bg-gradient-to-b from-transparent via-gold to-transparent" />
          Scroll to descend
        </motion.div>
      </div>
    </section>
  );
}
