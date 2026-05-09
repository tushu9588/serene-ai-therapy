import { motion } from "framer-motion";
import { Wind, Moon, HeartHandshake, Sparkles, BookHeart, Sun } from "lucide-react";
import canopy from "@/assets/canopy.jpg";

const features = [
  { icon: Wind, title: "Breath as medicine", desc: "Somatic breathwork patterns to dissolve anxiety and return you to your body." },
  { icon: Moon, title: "Cinematic sleep stories", desc: "Voice-acted nocturnes scored with binaural soundscapes for deep, healing rest." },
  { icon: HeartHandshake, title: "AI therapist by your side", desc: "Compassionate conversations trained on the work of leading clinical psychologists." },
  { icon: BookHeart, title: "Sacred journaling", desc: "Prompts that turn rumination into clarity, and clarity into self-trust." },
  { icon: Sparkles, title: "Daily rituals", desc: "Small ceremonies for waking, working and unwinding — designed by ritual artists." },
  { icon: Sun, title: "Patterns of the heart", desc: "Quiet insights that reveal what your moods, dreams and seasons are asking of you." },
];

export function Features() {
  return (
    <section id="features" className="relative py-32 overflow-hidden">
      {/* Atmospheric backdrop */}
      <div className="absolute inset-0 -z-10">
        <img src={canopy} alt="" aria-hidden loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/85 to-background" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="text-[11px] uppercase tracking-[0.3em] text-gold">A grounded toolkit</div>
          <h2 className="font-display mt-4 text-5xl sm:text-6xl tracking-tight">
            Practices for the <span className="italic text-shimmer">tender modern life.</span>
          </h2>
          <p className="mt-6 text-foreground/65 leading-relaxed text-lg">
            Six pillars of care, built with licensed therapists, somatic facilitators and
            ritual artists from around the world.
          </p>
          <div className="divider-gold w-32 mx-auto mt-8 opacity-60" />
        </motion.div>

        <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.1 }}
              className="group relative glass rounded-3xl p-8 hover:bg-white/[0.06] transition shadow-soft"
            >
              <div className="size-14 grid place-items-center rounded-2xl bg-gradient-brand/20 ring-1 ring-gold/30 mb-6 group-hover:scale-105 transition">
                <f.icon className="size-6 text-gold" />
              </div>
              <h3 className="font-display text-2xl">{f.title}</h3>
              <p className="mt-3 text-sm text-foreground/65 leading-relaxed">{f.desc}</p>
              <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition pointer-events-none"
                   style={{ boxShadow: "0 0 0 1px oklch(0.78 0.11 85 / 0.25), 0 30px 80px -20px oklch(0.78 0.11 85 / 0.3)" }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
