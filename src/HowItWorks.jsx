import { useEffect, useRef } from "react";

const STEPS = [
  {
    num: "01",
    iconBg: "rgba(61,107,68,0.12)",
    iconColor: "#3d6b44",
    accentLine: "rgba(61,107,68,0.2)",
    title: "Share Your Story",
    desc: "Begin with a gentle assessment — no clinical jargon, no pressure. Aura simply gets to know your emotional landscape, your goals, and how you like to be supported.",
    visual: (
      <div
        className="rounded-xl p-5 space-y-3"
        style={{ background: "rgba(245,242,236,0.8)", border: "1px solid rgba(168,197,160,0.25)" }}
      >
        {[
          { label: "Anxiety & stress", done: true },
          { label: "Sleep quality", done: true },
          { label: "Relationship wellbeing", done: false },
          { label: "Work-life harmony", done: false },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-3">
            <div
              className="w-4 h-4 rounded flex-shrink-0 flex items-center justify-center"
              style={{
                background: item.done ? "rgba(61,107,68,0.2)" : "transparent",
                border: item.done ? "1px solid rgba(61,107,68,0.4)" : "1px solid rgba(168,197,160,0.4)",
              }}
            >
              {item.done && (
                <svg className="w-2.5 h-2.5" fill="none" stroke="#3d6b44" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
            <span className="text-sm" style={{ color: item.done ? "var(--w-text-body)" : "var(--w-text-faint)" }}>
              {item.label}
            </span>
          </div>
        ))}
      </div>
    ),
  },
  {
    num: "02",
    iconBg: "rgba(168,197,160,0.2)",
    iconColor: "#4a7e53",
    accentLine: "rgba(122,170,110,0.2)",
    title: "Talk Freely, Be Heard",
    desc: "Open a conversation any time — text or voice. Aura listens with full attention, asks gentle follow-ups, and meets you exactly where you are without any agenda.",
    visual: (
      <div
        className="rounded-xl p-5 space-y-3"
        style={{ background: "rgba(245,242,236,0.8)", border: "1px solid rgba(168,197,160,0.25)" }}
      >
        <div
          className="text-sm px-4 py-2.5 ml-auto max-w-[82%] rounded-2xl rounded-br-sm leading-relaxed"
          style={{ background: "rgba(61,107,68,0.1)", color: "var(--w-text-body)", border: "1px solid rgba(61,107,68,0.15)" }}
        >
          I've been struggling with motivation lately…
        </div>
        <div
          className="text-sm px-4 py-2.5 max-w-[88%] rounded-2xl rounded-bl-sm leading-relaxed"
          style={{ background: "rgba(255,253,248,0.9)", color: "var(--w-text-body)", border: "1px solid var(--w-border)" }}
        >
          That sounds really draining. How long has it felt this way?
        </div>
        <div className="flex items-center gap-1.5 px-2">
          {[0, 150, 300].map((delay) => (
            <div
              key={delay}
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: "var(--w-sage-mid)", animationDelay: `${delay}ms` }}
            />
          ))}
        </div>
      </div>
    ),
  },
  {
    num: "03",
    iconBg: "rgba(201,168,76,0.12)",
    iconColor: "#8a6f2e",
    accentLine: "rgba(201,168,76,0.2)",
    title: "Grow & Flourish",
    desc: "Aura maps your emotional journey with clarity — celebrating growth, identifying patterns, and offering weekly reflections to keep you moving gently forward.",
    visual: (
      <div
        className="rounded-xl p-5"
        style={{ background: "rgba(245,242,236,0.8)", border: "1px solid rgba(168,197,160,0.25)" }}
      >
        <p className="text-[11px] font-medium mb-3" style={{ color: "var(--w-text-faint)", letterSpacing: "0.06em", textTransform: "uppercase" }}>
          Mood · Last 7 days
        </p>
        <div className="flex items-end gap-1.5 h-14 mb-2">
          {[40, 55, 48, 72, 62, 78, 85].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm"
              style={{
                height: `${h}%`,
                background: `linear-gradient(to top, rgba(61,107,68,${0.25 + i * 0.05}), rgba(122,170,110,${0.3 + i * 0.05}))`,
              }}
            />
          ))}
        </div>
        <div className="flex justify-between">
          {["M","T","W","T","F","S","S"].map((d, i) => (
            <span key={i} className="text-[10px]" style={{ color: "var(--w-text-faint)" }}>{d}</span>
          ))}
        </div>
      </div>
    ),
  },
];

export default function HowItWorks() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.08 }
    );
    sectionRef.current?.querySelectorAll(".reveal")?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="how-it-works" className="relative py-28 overflow-hidden" style={{ background: "var(--w-cream)" }} ref={sectionRef}>
      <div className="orb orb-earth w-[450px] h-[450px] -bottom-32 -left-20 opacity-30" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="text-center mb-16 reveal">
          <span className="badge mb-5 inline-block">A Gentle Path</span>
          <h2 className="font-display text-4xl sm:text-5xl text-[3.4rem] mb-5 leading-[1.1]"
            style={{ color: "var(--w-text-primary)", fontWeight: 400 }}>
            Healing in{" "}
            <span className="italic gradient-text">three quiet steps</span>
          </h2>
          <p className="text-lg leading-relaxed max-w-xl mx-auto" style={{ color: "var(--w-text-muted)" }}>
            Simple, unhurried, and always at your pace. There is no wrong way to begin.
          </p>
        </div>

        <div className="space-y-8 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-8">
          {STEPS.map((step, i) => (
            <div key={step.num} className="reveal" style={{ transitionDelay: `${i * 110}ms` }}>
              <div className="wellness-card rounded-3xl p-8 h-full flex flex-col">

                {/* Step marker */}
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center font-semibold text-sm"
                    style={{ background: step.iconBg, color: step.iconColor, border: `1px solid ${step.accentLine}` }}
                  >
                    {step.num}
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className="hidden lg:block flex-1 h-px step-line" />
                  )}
                </div>

                <h3 className="text-xl font-semibold mb-3" style={{ color: "var(--w-text-primary)" }}>{step.title}</h3>
                <p className="text-sm leading-[1.85] mb-7 flex-1" style={{ color: "var(--w-text-muted)" }}>{step.desc}</p>

                {step.visual}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
