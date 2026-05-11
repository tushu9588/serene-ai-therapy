import { useEffect, useRef } from "react";

export default function CTA() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.15 }
    );
    sectionRef.current?.querySelectorAll(".reveal")?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative py-28 px-5 sm:px-8 overflow-hidden section-dark" ref={sectionRef}>
      {/* Ambient orbs */}
      <div className="orb orb-sage w-[500px] h-[500px] top-0 left-1/4 opacity-25" />
      <div className="orb orb-gold w-[300px] h-[300px] bottom-0 right-1/4 opacity-15" />

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <div className="reveal">

          <span className="badge-light mb-7 inline-block">Begin Today</span>

          <h2
            className="font-display text-4xl sm:text-5xl lg:text-6xl mb-7 leading-[1.08]"
            style={{ color: "#f4f0e8", fontWeight: 400 }}
          >
            Your mind is{" "}
            <span className="italic" style={{
              background: "linear-gradient(135deg, #c4a882, #a8c5a0 55%, #7aaa6e)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>
              worth tending
            </span>
          </h2>

          <p
            className="text-lg leading-[1.85] max-w-xl mx-auto mb-12"
            style={{ color: "rgba(168,197,160,0.7)" }}
          >
            Join over 50,000 people who have discovered that a moment of stillness,
            a compassionate listener, and a little guidance can change everything.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <a
              href="#"
              className="btn-primary inline-flex items-center justify-center gap-2.5 px-9 py-4 rounded-full text-[0.95rem] font-semibold"
              style={{
                background: "linear-gradient(145deg, #4a7e53, #3d6b44)",
                color: "#f4f0e8",
              }}
            >
              <span>Start Free — No Card Needed</span>
              <svg style={{ width: 16, height: 16, position: "relative", zIndex: 1 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <a
              href="#"
              className="btn-outline-light inline-flex items-center justify-center gap-2 px-9 py-4 rounded-full text-[0.95rem] font-medium"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              Talk to someone first
            </a>
          </div>

          {/* Trust micro-copy */}
          <div className="flex flex-wrap justify-center gap-6 text-xs" style={{ color: "rgba(122,170,110,0.6)" }}>
            {["Free 7-day trial", "Cancel anytime", "No credit card", "Instant access"].map((t) => (
              <div key={t} className="flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" stroke="#7aaa6e" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
