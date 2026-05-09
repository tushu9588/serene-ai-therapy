import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import journey from "@/assets/journey.jpg";
import meditate from "@/assets/meditate.jpg";
import ritual from "@/assets/ritual.jpg";
import leaves from "@/assets/leaves.jpg";

const journeys = [
  { title: "Letting go", weeks: "6 weeks", desc: "A tender path through grief, with somatic practice and reflective writing.", img: journey, hue: "from-[oklch(0.5_0.12_158)]/60" },
  { title: "Quiet the racing mind", weeks: "4 weeks", desc: "Calm an anxious nervous system with breath, sound and gentle CBT.", img: meditate, hue: "from-[oklch(0.78_0.11_85)]/60" },
  { title: "Sacred mornings", weeks: "21 days", desc: "Build a ceremony for waking — light, breath, intention, presence.", img: ritual, hue: "from-[oklch(0.32_0.05_155)]/70" },
  { title: "Coming home to the body", weeks: "8 weeks", desc: "Somatic therapy to soften old patterns and meet yourself with kindness.", img: leaves, hue: "from-[oklch(0.5_0.12_158)]/60" },
];

export function Journeys() {
  return (
    <section id="journeys" className="relative py-32">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div className="max-w-xl">
            <div className="text-[11px] uppercase tracking-[0.3em] text-gold">Guided journeys</div>
            <h2 className="font-display mt-4 text-5xl sm:text-6xl tracking-tight leading-[1.05]">
              Walk a path <span className="italic text-shimmer">made for you.</span>
            </h2>
          </div>
          <p className="text-foreground/65 max-w-md leading-relaxed">
            Multi-week journeys co-created with clinical psychologists, somatic therapists
            and meditation teachers — to be felt, not just consumed.
          </p>
        </motion.div>

        <div className="mt-16 grid md:grid-cols-2 gap-6">
          {journeys.map((j, i) => (
            <motion.a
              href="#"
              key={j.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: (i % 2) * 0.12 }}
              className="group relative overflow-hidden rounded-[2rem] aspect-[5/4] block shadow-card"
            >
              <img src={j.img} alt={j.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-105" />
              <div className={`absolute inset-0 bg-gradient-to-t ${j.hue} via-background/30 to-background/85`} />
              <div className="relative h-full flex flex-col justify-end p-8">
                <div className="text-[11px] uppercase tracking-[0.25em] text-gold">{j.weeks}</div>
                <h3 className="font-display mt-2 text-3xl sm:text-4xl tracking-tight">{j.title}</h3>
                <p className="mt-3 max-w-md text-sm text-foreground/75 leading-relaxed">{j.desc}</p>
                <div className="mt-5 inline-flex items-center gap-2 text-sm">
                  <span className="text-gold">Begin journey</span>
                  <ArrowUpRight className="size-4 text-gold group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
