import { Sparkles, Github, Twitter, Linkedin } from "lucide-react";

const cols = [
  { title: "Product", links: ["Features", "Pricing", "Changelog", "Roadmap", "Status"] },
  { title: "Company", links: ["About", "Customers", "Careers", "Press", "Contact"] },
  { title: "Resources", links: ["Docs", "Blog", "Guides", "API reference", "Community"] },
  { title: "Legal", links: ["Privacy", "Terms", "Security", "DPA", "Cookie policy"] },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 mt-10">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid lg:grid-cols-[1.5fr_repeat(4,1fr)] gap-10">
          <div>
            <a href="#" className="flex items-center gap-2">
              <span className="grid place-items-center size-8 rounded-lg bg-gradient-brand shadow-glow">
                <Sparkles className="size-4 text-primary-foreground" />
              </span>
              <span className="font-semibold tracking-tight">Lumen<span className="text-gradient">AI</span></span>
            </a>
            <p className="mt-4 text-sm text-muted-foreground max-w-xs">
              The AI workspace for teams who ship. Built for trust, tuned for speed.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {[Twitter, Github, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="size-9 grid place-items-center rounded-lg glass hover:bg-white/10 transition">
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <div className="text-sm font-semibold">{c.title}</div>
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

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} Lumen Labs, Inc. All rights reserved.</div>
          <div className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
            All systems normal
          </div>
        </div>
      </div>
    </footer>
  );
}
