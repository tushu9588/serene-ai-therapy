import { Leaf, Instagram, Twitter, Youtube } from "lucide-react";

const cols = [
  { title: "Practice", links: ["Meditations", "Breathwork", "Sleep", "Journeys", "Journaling"] },
  { title: "Solace", links: ["About", "Teachers", "Research", "Press", "Contact"] },
  { title: "Resources", links: ["Library", "Blog", "Guides", "For workplaces", "Help center"] },
  { title: "Considered", links: ["Privacy", "Terms", "Accessibility", "Ethics", "Cookies"] },
];

export function Footer() {
  return (
    <footer className="relative border-t border-[var(--forest)]/10 mt-10">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid lg:grid-cols-[1.5fr_repeat(4,1fr)] gap-10">
          <div>
            <a href="#" className="flex items-center gap-2">
              <span className="grid place-items-center size-9 rounded-full bg-gradient-brand shadow-glow">
                <Leaf className="size-4 text-primary-foreground" />
              </span>
              <span className="font-display text-lg tracking-tight">Solace</span>
            </a>
            <p className="mt-5 text-sm text-muted-foreground max-w-xs leading-relaxed">
              A sanctuary for the modern mind. Made slowly, with care, by humans who needed it too.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {[Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="size-10 grid place-items-center rounded-full glass hover:bg-white/80 transition">
                  <Icon className="size-4 text-[var(--forest)]" />
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <div className="font-display text-base">{c.title}</div>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-[var(--forest)]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} Solace Wellness Co. Made with care.</div>
          <div className="italic font-display">Breathe. You're already home.</div>
        </div>
      </div>
    </footer>
  );
}
