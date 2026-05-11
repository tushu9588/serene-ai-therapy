import { useEffect, useRef } from "react";

const TESTIMONIALS = [
  {
    quote: "I was sceptical about AI therapy, but Aura genuinely changed how I approach anxiety. It's like having a calm, wise friend available at 3am.",
    name: "Priya S.",
    role: "UX Designer, Bangalore",
    avatar: { bg: "linear-gradient(135deg, #7aaa6e, #3d6b44)", initials: "PS" },
  },
  {
    quote: "The mood tracking helped me see that my worst days always follow poor sleep. Such a small insight that led to such a profound shift.",
    name: "Marcus T.",
    role: "Software Engineer, Berlin",
    avatar: { bg: "linear-gradient(135deg, #c4a882, #9c7b65)", initials: "MT" },
  },
  {
    quote: "I've tried many wellness apps. Aura is the first that actually listens — it adapts to me, not the other way around.",
    name: "Layla M.",
    role: "Teacher, London",
    avatar: { bg: "linear-gradient(135deg, #a8c5a0, #7aaa6e)", initials: "LM" },
  },
  {
    quote: "As someone with social anxiety, the anonymous circles were life-changing. Finally a safe space without any social pressure.",
    name: "Ryo K.",
    role: "Graduate Student, Tokyo",
    avatar: { bg: "linear-gradient(135deg, #c9a84c, #9c7b65)", initials: "RK" },
  },
  {
    quote: "The CBT exercises feel genuinely tailored to me. Six weeks in and I respond to stress so differently — calmer, clearer.",
    name: "Ana F.",
    role: "Project Manager, São Paulo",
    avatar: { bg: "linear-gradient(135deg, #a8c5a0, #3d6b44)", initials: "AF" },
  },
  {
    quote: "What moves me most is the continuity — Aura remembers where we left off and builds on it. It truly feels like progress.",
    name: "David O.",
    role: "Entrepreneur, Lagos",
    avatar: { bg: "linear-gradient(135deg, #c4a882, #7a5c48)", initials: "DO" },
  },
];

function TestimonialCard({ t }) {
  return (
    <div className="testimonial-card rounded-2xl p-7 h-full flex flex-col">
      <div className="quote-mark mb-2">&ldquo;</div>
      <p className="text-[0.95rem] leading-[1.85] flex-1 mb-6" style={{ color: "var(--w-text-body)", fontFamily: "var(--font-display)", fontWeight: 400 }}>
        {t.quote}
      </p>
      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-white text-[11px] font-semibold flex-shrink-0"
          style={{ background: t.avatar.bg }}
        >
          {t.avatar.initials}
        </div>
        <div>
          <p className="text-sm font-semibold" style={{ color: "var(--w-text-primary)" }}>{t.name}</p>
          <p className="text-xs" style={{ color: "var(--w-text-faint)" }}>{t.role}</p>
        </div>
        {/* Stars */}
        <div className="ml-auto flex items-center gap-0.5">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-3.5 h-3.5" fill="#c9a84c" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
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
    <section id="testimonials" className="relative py-28 overflow-hidden section-mist" ref={sectionRef}>
      <div className="orb orb-sage w-[500px] h-[500px] top-0 right-0 opacity-35" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="text-center mb-16 reveal">
          <span className="badge mb-5 inline-block">Lived Experiences</span>
          <h2 className="font-display text-4xl sm:text-5xl mb-5 leading-[1.1]"
            style={{ color: "var(--w-text-primary)", fontWeight: 400 }}>
            Voices finding{" "}
            <span className="italic gradient-text">peace</span>
          </h2>
          <p className="text-lg leading-relaxed max-w-xl mx-auto" style={{ color: "var(--w-text-muted)" }}>
            Real words from real people whose relationship with themselves has quietly transformed.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 reveal">
          {TESTIMONIALS.map((t) => (
            <TestimonialCard key={t.name} t={t} />
          ))}
        </div>

        {/* Trust bar */}
        <div className="mt-16 reveal">
          <div className="divider mb-10" />
          <div className="flex flex-wrap justify-center items-center gap-8 text-sm" style={{ color: "var(--w-text-faint)" }}>
            {[
              "HIPAA Compliant",
              "SOC 2 Type II",
              "256-bit Encryption",
              "Zero-Knowledge Architecture",
              "GDPR Ready",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="#3d6b44" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
