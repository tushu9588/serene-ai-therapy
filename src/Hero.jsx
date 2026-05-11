import { useEffect, useRef } from "react";

export default function Hero() {
  const sectionRef = useRef(null);

  useEffect(() => {
    // Stagger the text reveals
    const items = sectionRef.current?.querySelectorAll(".hero-reveal");
    items?.forEach((el, i) => {
      setTimeout(() => {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }, 200 + i * 160);
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden hero-bg grain"
    >
      {/* Soft ambient orbs */}
      <div className="orb orb-sage w-[650px] h-[650px] -top-32 -right-32 opacity-50" />
      <div className="orb orb-earth w-[400px] h-[400px] bottom-0 -left-20 opacity-35" />
      <div className="orb orb-gold w-[300px] h-[300px] top-1/3 left-1/4 opacity-20" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* ── Left column: copy ── */}
          <div className="max-w-xl">

            {/* Eyebrow label */}
            <div
              className="hero-reveal mb-7"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.7s ease" }}
            >
              <span className="badge">Mental Wellness · AI Companion</span>
            </div>

            {/* Headline */}
            <h1
              className="hero-reveal font-display leading-[1.08] text-5xl sm:text-6xl lg:text-[4.2rem] mb-7"
              style={{
                opacity: 0,
                transform: "translateY(20px)",
                transition: "all 0.8s ease",
                color: "var(--w-text-primary)",
                fontWeight: 400,
              }}
            >
              Find stillness within the{" "}
              <span className="italic gradient-text">noise of life</span>
            </h1>

            {/* Body */}
            <p
              className="hero-reveal text-lg leading-[1.85] mb-10"
              style={{
                opacity: 0,
                transform: "translateY(20px)",
                transition: "all 0.8s ease",
                color: "var(--w-text-muted)",
                maxWidth: "32rem",
              }}
            >
              Aura is a compassionate AI companion rooted in clinical psychology —
              offering gentle, personalised support for your emotional wellbeing,
              available whenever you need a quiet moment of clarity.
            </p>

            {/* CTAs */}
            <div
              className="hero-reveal flex flex-col sm:flex-row gap-4 mb-12"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.8s ease" }}
            >
              <a
                href="#"
                className="btn-primary inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-[0.95rem] font-semibold"
              >
                <span>Begin Your Journey</span>
                <svg style={{ width: 16, height: 16, position: "relative", zIndex: 1 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              <a
                href="#how-it-works"
                className="btn-ghost inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-[0.95rem] font-medium"
              >
                Explore the approach
              </a>
            </div>

            {/* Social proof */}
            <div
              className="hero-reveal flex items-center gap-5"
              style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.8s ease" }}
            >
              {/* Avatars */}
              <div className="flex -space-x-2.5">
                {[
                  { bg: "from-[#7aaa6e] to-[#3d6b44]", i: "AS" },
                  { bg: "from-[#c4a882] to-[#9c7b65]", i: "MK" },
                  { bg: "from-[#a8c5a0] to-[#7aaa6e]", i: "JP" },
                  { bg: "from-[#c9a84c] to-[#9c7b65]", i: "RL" },
                ].map((av) => (
                  <div
                    key={av.i}
                    className={`w-9 h-9 rounded-full bg-gradient-to-br ${av.bg} flex items-center justify-center text-white text-[11px] font-semibold border-2`}
                    style={{ borderColor: "var(--w-cream)" }}
                  >
                    {av.i}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 mb-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-3.5 h-3.5" fill="#c9a84c" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="text-sm font-medium ml-1" style={{ color: "var(--w-text-body)" }}>4.9</span>
                </div>
                <p className="text-xs" style={{ color: "var(--w-text-faint)" }}>Trusted by 50,000+ people</p>
              </div>
            </div>
          </div>

          {/* ── Right column: nature visual composition ── */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[440px] h-[480px] sm:h-[520px]">

              {/* Large background circle — sage */}
              <div
                className="absolute animate-breathe"
                style={{
                  width: "360px", height: "360px",
                  top: "50%", left: "50%",
                  transform: "translate(-50%, -50%)",
                  borderRadius: "60% 40% 55% 45% / 50% 55% 45% 50%",
                  background: "radial-gradient(ellipse at 40% 40%, rgba(168,197,160,0.35) 0%, rgba(122,170,110,0.15) 60%, transparent 100%)",
                  border: "1px solid rgba(168,197,160,0.3)",
                }}
              />

              {/* Inner warm circle */}
              <div
                className="absolute float-slow"
                style={{
                  width: "220px", height: "220px",
                  top: "52%", left: "48%",
                  transform: "translate(-50%, -50%)",
                  borderRadius: "45% 55% 40% 60% / 55% 40% 60% 45%",
                  background: "radial-gradient(ellipse at 35% 40%, rgba(196,168,130,0.3) 0%, rgba(201,168,76,0.08) 70%, transparent 100%)",
                  border: "1px solid rgba(196,168,130,0.25)",
                }}
              />

              {/* Forest-green accent ring */}
              <div
                className="absolute float-med"
                style={{
                  width: "280px", height: "280px",
                  top: "48%", left: "50%",
                  transform: "translate(-50%,-50%)",
                  borderRadius: "50%",
                  border: "1px dashed rgba(61,107,68,0.2)",
                }}
              />

              {/* Leaf SVG centrepiece */}
              <div
                className="absolute animate-breathe"
                style={{
                  top: "50%", left: "50%",
                  transform: "translate(-50%, -50%)",
                  zIndex: 5,
                }}
              >
                <svg
                  viewBox="0 0 120 140"
                  width="110"
                  height="130"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Outer leaf */}
                  <path
                    d="M60 130 C60 130 8 95 8 50 C8 20 30 5 60 5 C90 5 112 20 112 50 C112 95 60 130 60 130Z"
                    fill="rgba(61,107,68,0.12)"
                    stroke="rgba(61,107,68,0.3)"
                    strokeWidth="1"
                  />
                  {/* Inner leaf highlight */}
                  <path
                    d="M60 115 C60 115 22 86 22 52 C22 28 38 14 60 14 C82 14 98 28 98 52 C98 86 60 115 60 115Z"
                    fill="rgba(122,170,110,0.15)"
                  />
                  {/* Centre vein */}
                  <line x1="60" y1="14" x2="60" y2="120" stroke="rgba(61,107,68,0.35)" strokeWidth="1" />
                  {/* Side veins */}
                  <line x1="60" y1="40" x2="30" y2="65" stroke="rgba(61,107,68,0.2)" strokeWidth="0.8" />
                  <line x1="60" y1="40" x2="90" y2="65" stroke="rgba(61,107,68,0.2)" strokeWidth="0.8" />
                  <line x1="60" y1="60" x2="25" y2="82" stroke="rgba(61,107,68,0.15)" strokeWidth="0.8" />
                  <line x1="60" y1="60" x2="95" y2="82" stroke="rgba(61,107,68,0.15)" strokeWidth="0.8" />
                </svg>
              </div>

              {/* Small decorative dots */}
              {[
                { top: "18%", left: "12%", size: 10, color: "rgba(168,197,160,0.6)" },
                { top: "72%", left: "80%", size: 7, color: "rgba(196,168,130,0.5)" },
                { top: "25%", right: "10%", size: 13, color: "rgba(201,168,76,0.35)" },
                { bottom: "20%", left: "18%", size: 8, color: "rgba(61,107,68,0.3)" },
              ].map((dot, i) => (
                <div
                  key={i}
                  className="absolute rounded-full animate-pulse-soft"
                  style={{
                    width: dot.size, height: dot.size,
                    top: dot.top, left: dot.left,
                    right: dot.right, bottom: dot.bottom,
                    background: dot.color,
                    animationDelay: `${i * 0.8}s`,
                  }}
                />
              ))}

              {/* Floating quote card — top left */}
              <div
                className="absolute z-10 wellness-card rounded-2xl px-4 py-3.5 max-w-[200px] shadow-lg float-slow"
                style={{ top: "8%", left: "-5%", animationDelay: "1s" }}
              >
                <p className="text-xs leading-relaxed italic" style={{ color: "var(--w-text-body)", fontFamily: "var(--font-display)" }}>
                  "I finally feel heard at 3am."
                </p>
                <p className="text-[10px] mt-1.5 font-medium" style={{ color: "var(--w-text-faint)" }}>— Priya, UX Designer</p>
              </div>

              {/* Floating stat card — bottom right */}
              <div
                className="absolute z-10 wellness-card rounded-2xl px-4 py-3.5 shadow-lg float-med"
                style={{ bottom: "10%", right: "-4%", animationDelay: "0.5s" }}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(61,107,68,0.12)" }}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="#3d6b44" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-bold" style={{ color: "var(--w-text-primary)" }}>98%</p>
                    <p className="text-[10px]" style={{ color: "var(--w-text-faint)" }}>feel supported</p>
                  </div>
                </div>
              </div>

              {/* Privacy badge */}
              <div
                className="absolute z-10 rounded-full px-3.5 py-1.5 text-xs font-medium flex items-center gap-1.5 float-slow shadow-sm"
                style={{
                  bottom: "28%", left: "-2%",
                  background: "rgba(255,253,248,0.9)",
                  border: "1px solid var(--w-border)",
                  color: "var(--w-text-body)",
                  animationDelay: "2s",
                }}
              >
                <svg className="w-3 h-3" fill="none" stroke="#3d6b44" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                End-to-end encrypted
              </div>
            </div>
          </div>
        </div>

        {/* ── Stats row ── */}
        <div
          className="hero-reveal mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4"
          style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.8s ease" }}
        >
          {[
            { value: "50K+", label: "People supported", icon: "🌿" },
            { value: "4.9★", label: "App Store rating", icon: "✨" },
            { value: "98%", label: "Feel truly heard", icon: "🤍" },
            { value: "24/7", label: "Always with you", icon: "🌙" },
          ].map((s) => (
            <div key={s.label} className="stat-card rounded-2xl px-5 py-4 flex items-center gap-3">
              <span className="text-xl">{s.icon}</span>
              <div>
                <p className="text-lg font-bold" style={{ color: "var(--w-text-primary)" }}>{s.value}</p>
                <p className="text-xs mt-0.5" style={{ color: "var(--w-text-faint)" }}>{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade into next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none"
        style={{ background: "linear-gradient(to top, var(--w-parchment), transparent)" }}
      />
    </section>
  );
}
