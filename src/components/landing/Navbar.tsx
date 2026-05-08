import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";

const links = [
  { href: "#features", label: "Features" },
  { href: "#testimonials", label: "Customers" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 inset-x-0 z-50 px-4 pt-4"
    >
      <nav
        className={`mx-auto max-w-6xl flex items-center justify-between rounded-2xl px-4 sm:px-6 py-3 transition-all ${
          scrolled ? "glass-strong shadow-card" : "glass"
        }`}
      >
        <a href="#" className="flex items-center gap-2 group">
          <span className="grid place-items-center size-8 rounded-lg bg-gradient-brand shadow-glow">
            <Sparkles className="size-4 text-primary-foreground" />
          </span>
          <span className="font-semibold tracking-tight text-foreground">Lumen<span className="text-gradient">AI</span></span>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-white/5"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-2">
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground px-3 py-2">Sign in</a>
          <a
            href="#cta"
            className="text-sm font-medium px-4 py-2 rounded-lg bg-gradient-brand text-primary-foreground shadow-glow hover:opacity-95 transition"
          >
            Get started
          </a>
        </div>

        <button
          className="md:hidden p-2 rounded-lg text-foreground hover:bg-white/5"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden mx-auto max-w-6xl mt-2 glass-strong rounded-2xl p-4 flex flex-col gap-1"
        >
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="px-3 py-2 rounded-lg hover:bg-white/5 text-sm">
              {l.label}
            </a>
          ))}
          <a href="#cta" onClick={() => setOpen(false)} className="mt-2 text-center text-sm font-medium px-4 py-2 rounded-lg bg-gradient-brand text-primary-foreground">
            Get started
          </a>
        </motion.div>
      )}
    </motion.header>
  );
}
