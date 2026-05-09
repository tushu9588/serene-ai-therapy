import { motion } from "framer-motion";
import { Wind, Moon, HeartHandshake, Sparkles, BookHeart, Sun } from "lucide-react";

const features = [
  { icon: Wind, title: "Guided breathwork", desc: "Box, 4-7-8 and somatic patterns to settle a racing mind in minutes." },
  { icon: Moon, title: "Sleep stories & soundscapes", desc: "Drift off to forest rain, ocean tides and tales whispered just for you." },
  { icon: HeartHandshake, title: "Therapist-led journeys", desc: "Multi-week programs co-created with licensed psychologists and somatic coaches." },
  { icon: BookHeart, title: "Reflective journaling", desc: "Gentle prompts that turn busy thoughts into clarity and self-understanding." },
  { icon: Sparkles, title: "Daily rituals", desc: "Small, beautiful practices to begin and end the day with intention." },
  { icon: Sun, title: "Mood & energy insights", desc: "Notice your patterns over weeks and seasons — without judgement." },
];

export function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs uppercase tracking-[0.2em] text-[var(--forest)]/70">A grounded toolkit</div>
          <h2 className="font-display mt-3 text-4xl sm:text-5xl tracking-tight">
            Everything you need to <span className="text-gradient italic">feel like yourself</span> again
          </h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            Practices rooted in psychology, somatic therapy and timeless wisdom —
            designed to be felt, not just understood.
          </p>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group relative glass rounded-3xl p-7 hover:bg-white/80 transition shadow-soft"
            >
              <div className="size-12 grid place-items-center rounded-2xl bg-gradient-warm ring-1 ring-[var(--forest)]/10 mb-5">
                <f.icon className="size-5 text-[var(--forest)]" />
              </div>
              <h3 className="font-display text-xl">{f.title}</h3>
              <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
