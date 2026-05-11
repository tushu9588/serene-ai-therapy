import { useEffect, useRef } from "react";

const FEATURES = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    iconBg: "rgba(61,107,68,0.12)",
    iconColor: "#3d6b44",
    badge: "Core",
    title: "Empathic Conversations",
    desc: "Grounded in CBT, DBT, and ACT — Aura listens without judgement and responds with warmth, helping you untangle what feels heavy.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    iconBg: "rgba(122,170,110,0.15)",
    iconColor: "#4a7e53",
    badge: "Insights",
    title: "Mood & Pattern Awareness",
    desc: "Visualise your emotional rhythms over days and weeks. Gently discover what lifts you, what drains you, and how far you've grown.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    iconBg: "rgba(196,168,130,0.18)",
    iconColor: "#7a5c48",
    badge: "Privacy",
    title: "Complete Confidentiality",
    desc: "Everything you share stays with you. End-to-end encryption and a zero-knowledge design mean your inner world remains yours alone.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    iconBg: "rgba(201,168,76,0.15)",
    iconColor: "#8a6f2e",
    badge: "Healing",
    title: "Guided Meditation & CBT",
    desc: "Over 300 therapist-designed exercises — breathwork, cognitive reframing, and journaling — chosen to meet you exactly where you are.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    iconBg: "rgba(168,197,160,0.2)",
    iconColor: "#3d6b44",
    badge: "Community",
    title: "Peer Support Circles",
    desc: "Anonymous, safe group sessions gently facilitated by Aura. Hear and be heard by others walking a similar path toward peace.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
    iconBg: "rgba(156,123,101,0.15)",
    iconColor: "#6b5744",
    badge: "Personalised",
    title: "Adaptive & Ever-Growing",
    desc: "Aura learns your communication style, emotional rhythms, and healing preferences — deepening its understanding of you every day.",
  },
];

export default function Features() {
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
    <section id="features" className="relative py-28 overflow-hidden section-light" ref={sectionRef}>
      <div className="orb orb-sage w-[500px] h-[500px] top-0 right-0 opacity-40" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">

        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span className="badge mb-5 inline-block">What Aura Offers</span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] mb-5 leading-[1.1]"
            style={{ color: "var(--w-text-primary)", fontWeight: 400 }}>
            Tools shaped by{" "}
            <span className="italic gradient-text-warm">compassion</span>
          </h2>
          <p className="text-lg leading-relaxed max-w-2xl mx-auto" style={{ color: "var(--w-text-muted)" }}>
            Not just technology — a gentle companion built with clinical depth, human warmth,
            and a genuine desire for your flourishing.
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feat, i) => (
            <div
              key={feat.title}
              className="wellness-card rounded-2xl p-7 reveal"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{ background: feat.iconBg, color: feat.iconColor }}
              >
                {feat.icon}
              </div>

              <span className="badge mb-3.5 inline-block">{feat.badge}</span>
              <h3 className="text-lg font-semibold mb-2.5 leading-snug" style={{ color: "var(--w-text-primary)" }}>
                {feat.title}
              </h3>
              <p className="text-sm leading-[1.8]" style={{ color: "var(--w-text-muted)" }}>
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
