import { Leaf, Instagram, Twitter, Youtube } from "lucide-react";

const cols = [
  { title: "Practice", links: ["Meditations", "Breathwork", "Sleep stories", "Journeys", "Journaling"] },
  { title: "Aurelia", links: ["About", "Teachers", "Clinical board", "Press", "Contact"] },
  { title: "Resources", links: ["Library", "Field notes", "For workplaces", "Help center", "Status"] },
  { title: "Considered", links: ["Privacy", "Terms", "Accessibility", "Ethics", "Cookies"] },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 mt-12">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent to-[oklch(0.14_0.02_155)]" />
      <div className="mx-auto max-w-6xl px-4 py-20">
        <div className="grid lg:grid-cols-[1.5fr_repeat(4,1fr)] gap-10">
          <div>
            <a href="#" className="flex items-center gap-2.5">
              <span className="grid place-items-center size-9 rounded-full bg-gradient-gold shadow-glow">
                <Leaf className="size-4 text-primary-foreground" />
              </span>
              <span className="font-display text-xl tracking-tight">Aurelia</span>
            </a>
            <p className="mt-6 text-sm text-foreground/65 max-w-xs leading-relaxed">
              A sanctuary for the modern psyche. Made slowly, with care, by humans who needed it too.
            </p>
            <div className="mt-7 flex items-center gap-2">
              {[Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="size-10 grid place-items-center rounded-full glass hover:bg-white/10 transition">
                  <Icon className="size-4 text-gold" />
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <div className="font-display text-base text-gold">{c.title}</div>
              <ul className="mt-5 space-y-3">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-foreground/65 hover:text-foreground transition">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-foreground/55">
          <div>© {new Date().getFullYear()} Aurelia Wellness Co. Made with care.</div>
          <div className="italic font-display text-base text-foreground/70">Breathe. You're already home.</div>
        </div>
      </div>
    </footer>
  );
}
