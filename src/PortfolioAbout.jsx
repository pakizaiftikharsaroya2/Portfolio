import { useEffect, useRef, useState } from "react";

const ACCENT = "#2dd4bf";

/**
 * ─────────────────────────────────────────────────────────────
 *  ABOUT SECTION
 * ─────────────────────────────────────────────────────────────
 */

function useInView(ref) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setInView(true),
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref]);
  return inView;
}

function SkillBar({ label, percent, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  return (
    <div ref={ref} className="mb-4 last:mb-0">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-mono text-white">{label}</span>
        <span className="text-[10px] font-mono text-zinc-500">{percent}%</span>
      </div>
      <div className="h-1 w-full rounded-full bg-white/[0.06] overflow-hidden">
        <div
          className="h-full rounded-full transition-all ease-out"
          style={{
            width: inView ? `${percent}%` : "0%",
            background: ACCENT,
            transitionDuration: "1100ms",
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  );
}

function StatBlock({ value, label }) {
  return (
    <div>
      <div className="text-[16px] font-bold text-white font-mono">{value}</div>
      <div className="mt-0.5 text-[9px] font-mono text-zinc-500">{label}</div>
    </div>
  );
}

export default function About() {
  const skills = [
    { label: "C++", percent: 85 },
    { label: "Data Structures & Algorithms", percent: 80 },
    { label: "OOP", percent: 80 },
    { label: "Database Management", percent: 85 },
    { label: "Operating Systems", percent: 85 },
    { label: "Machine Learning", percent: 70 },
  ];

  return (
    <section id="about" className="relative bg-[#050607] overflow-x-hidden flex items-center justify-center min-h-screen">
      {/* faint dot grid, consistent with hero */}
      <div
        className="absolute inset-0 opacity-[0.2] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div
        className="absolute top-0 left-1/3 w-[500px] h-[500px] rounded-full blur-[140px] pointer-events-none"
        style={{ background: `${ACCENT}14` }}
      />

      <div className="relative z-10 pl-[76px] md:pl-[220px] w-full flex items-center justify-center">
        <div className="w-full max-w-5xl mx-6 md:mx-12 py-8">
          {/* eyebrow */}
          <div className="flex justify-center md:justify-start">
            <span
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-mono mb-3"
              style={{ borderColor: `${ACCENT}40`, background: `${ACCENT}14`, color: ACCENT }}
            >
              About_Me
            </span>
          </div>

          {/* heading */}
          <h2
            className="text-center md:text-left font-extrabold tracking-tight text-white font-mono max-w-3xl mx-auto md:mx-0"
            style={{ fontSize: "clamp(1.25rem, 2.2vw, 1.85rem)" }}
          >
            Still learning, always{" "}
            <span style={{ color: ACCENT }}>building something</span>
          </h2>

          <div className="mt-6 grid md:grid-cols-2 gap-8 md:gap-12 items-start">
            {/* left: bio + stats */}
            <div>
              <p className="text-[13px] text-zinc-400 leading-relaxed mb-3">
                I'm a Computer Science student who enjoys the process of
                breaking a hard problem down until it clicks. Most of my time
                goes into strengthening my fundamentals — data structures,
                algorithms, databases, and operating systems — because I'd
                rather understand how things work than just make them work.
              </p>
              <p className="text-[13px] text-zinc-400 leading-relaxed">
                Outside of coursework, I build small projects to test what I've
                learned and figure out what I still don't understand. I'm
                currently looking for opportunities where I can keep learning
                alongside people more experienced than me.
              </p>

              <div className="mt-6 flex gap-8">
                <StatBlock value="3rd Yr" label="of study" />
                <StatBlock value="5+" label="projects" />
                <StatBlock value="7" label="tech stack" />
              </div>
            </div>

            {/* right: skill bars */}
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6">
              {skills.map((s, i) => (
                <SkillBar key={s.label} label={s.label} percent={s.percent} delay={i * 100} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
