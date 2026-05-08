import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles, Shield, Zap } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-36 sm:pt-44 pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="absolute inset-0 grid-pattern pointer-events-none" />

      <div className="relative mx-auto max-w-6xl px-4 text-center">
        <motion.a
          href="#features"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-2 glass rounded-full px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground transition"
        >
          <span className="size-1.5 rounded-full bg-gradient-brand animate-pulse" />
          New · Lumen 3.0 multi-agent reasoning is live
          <ArrowRight className="size-3" />
        </motion.a>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-6 text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[1.05]"
        >
          The AI workspace that <br className="hidden sm:block" />
          <span className="text-gradient">thinks alongside your team.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-6 max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground"
        >
          Lumen turns scattered docs, calls and data into a single intelligent surface.
          Draft, decide and ship 10× faster with agents tuned to how you actually work.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <a
            href="#cta"
            className="group inline-flex items-center gap-2 rounded-xl bg-gradient-brand px-6 py-3 text-sm font-medium text-primary-foreground shadow-glow hover:opacity-95 transition"
          >
            Start free trial
            <ArrowRight className="size-4 group-hover:translate-x-0.5 transition" />
          </a>
          <a
            href="#features"
            className="inline-flex items-center gap-2 glass rounded-xl px-6 py-3 text-sm font-medium text-foreground hover:bg-white/10 transition"
          >
            <Play className="size-4" />
            Watch 2-min demo
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 flex items-center justify-center gap-5 text-xs text-muted-foreground"
        >
          <span className="inline-flex items-center gap-1.5"><Shield className="size-3.5" /> SOC 2 Type II</span>
          <span className="inline-flex items-center gap-1.5"><Zap className="size-3.5" /> 99.99% uptime</span>
          <span className="hidden sm:inline-flex items-center gap-1.5"><Sparkles className="size-3.5" /> No credit card</span>
        </motion.div>

        {/* Hero product mock */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="relative mt-16"
        >
          <div className="absolute -inset-x-10 -top-10 h-40 bg-gradient-brand opacity-30 blur-3xl rounded-full pointer-events-none" />
          <div className="relative ring-border-gradient rounded-2xl glass-strong p-2 shadow-card">
            <div className="rounded-xl overflow-hidden bg-[oklch(0.13_0.02_265)] border border-white/5">
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/5">
                <span className="size-2.5 rounded-full bg-red-400/70" />
                <span className="size-2.5 rounded-full bg-yellow-400/70" />
                <span className="size-2.5 rounded-full bg-green-400/70" />
                <div className="ml-4 text-xs text-muted-foreground">lumen.ai / workspace</div>
              </div>
              <div className="grid md:grid-cols-[220px_1fr] min-h-[360px]">
                <div className="hidden md:block border-r border-white/5 p-4 space-y-3">
                  {["Inbox", "Docs", "Agents", "Calls", "Pipelines", "Insights"].map((item, i) => (
                    <div key={item} className={`flex items-center gap-2 text-xs ${i === 2 ? "text-foreground" : "text-muted-foreground"}`}>
                      <span className={`size-2 rounded-full ${i === 2 ? "bg-gradient-brand" : "bg-white/10"}`} />
                      {item}
                    </div>
                  ))}
                </div>
                <div className="p-6 space-y-4 text-left">
                  <div className="flex items-center gap-2">
                    <span className="size-7 grid place-items-center rounded-lg bg-gradient-brand"><Sparkles className="size-3.5 text-primary-foreground" /></span>
                    <div className="text-sm font-medium">Research agent</div>
                    <span className="ml-auto text-[10px] text-muted-foreground">thinking…</span>
                  </div>
                  <div className="space-y-2">
                    <div className="h-3 w-3/4 rounded animate-shimmer bg-white/5" />
                    <div className="h-3 w-2/3 rounded animate-shimmer bg-white/5" />
                    <div className="h-3 w-5/6 rounded animate-shimmer bg-white/5" />
                  </div>
                  <div className="grid sm:grid-cols-3 gap-3 pt-2">
                    {["Q3 revenue", "Churn risk", "Pipeline health"].map((t) => (
                      <div key={t} className="glass rounded-lg p-3">
                        <div className="text-[10px] uppercase tracking-wide text-muted-foreground">{t}</div>
                        <div className="mt-1 text-lg font-semibold text-gradient">+{Math.floor(Math.random()*40)+10}%</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* floating cards */}
          <div className="hidden md:block absolute -left-6 top-24 animate-float">
            <div className="glass-strong rounded-xl p-3 w-44 text-left">
              <div className="text-[10px] text-muted-foreground">Latency</div>
              <div className="text-base font-semibold">128ms</div>
              <div className="mt-2 h-1.5 rounded-full bg-white/5 overflow-hidden">
                <div className="h-full w-3/4 bg-gradient-brand" />
              </div>
            </div>
          </div>
          <div className="hidden md:block absolute -right-4 top-40 animate-float" style={{ animationDelay: "1.5s" }}>
            <div className="glass-strong rounded-xl p-3 w-48 text-left">
              <div className="flex items-center gap-2">
                <Shield className="size-3.5 text-[oklch(0.74_0.16_220)]" />
                <div className="text-xs">Encrypted at rest</div>
              </div>
              <div className="mt-2 text-[10px] text-muted-foreground">AES-256 · zero retention</div>
            </div>
          </div>
        </motion.div>

        {/* Logo strip */}
        <div className="mt-16">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Trusted by teams at</div>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-70">
            {["Northwind", "Acme Labs", "Helix", "Cobalt", "Quanta", "Veridia"].map((n) => (
              <div key={n} className="text-sm font-semibold tracking-wider text-muted-foreground/80">{n.toUpperCase()}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
