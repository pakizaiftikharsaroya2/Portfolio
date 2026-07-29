import { useEffect, useRef, useState } from "react";

const ACCENT = "#2dd4bf"; // same teal accent used site-wide

/**
 * ─────────────────────────────────────────────────────────────
 *  EDUCATION & EXPERIENCE SECTION
 * ─────────────────────────────────────────────────────────────
  */

const TIMELINE = [
  {
    type: "Degree",
    title: "BS Computer Science",
    place: "Government College University",
    range: "2024 — 2028",
  },
  {
    type: "Internship",
    title: "Software Engineer — Summer Intern",
    place: "DIT, Government College University (GCU)",
    range: "Jul 2026 — Aug 2026 · 6 weeks",
  },
  {
    type: "Internship",
    title: "Machine Learning Engineer",
    place: "FlyRank",
    range: "Jul 2026 — Aug 2026 · 8 weeks",
  },
  {
    type: "Certificate",
    title: "Amazon Virtual Assistant (Amazon VA)",
    place: "Alkhidmat Foundation",
    range: "",
  },
  {
    type: "Certificate",
    title: "Graphic Designing",
    place: "DigiSkills",
    range: "",
  },
];

const TYPE_COLOR = {
  Degree: ACCENT,
  Internship: "#facc15",
  Certificate: "#a78bfa", 
};

function TimelineItem({ item, isLast }) {
  const dotColor = TYPE_COLOR[item.type] || ACCENT;
  return (
    <div className="relative pl-8 pb-6 last:pb-0">
      {/* vertical connecting line */}
      {!isLast && (
        <span className="absolute left-[7px] top-4 bottom-0 w-px bg-white/10" />
      )}
      {/* dot */}
      <span
        className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2"
        style={{ borderColor: dotColor, background: "#050607" }}
      />

      <div className="flex flex-wrap items-center gap-2 mb-1">
        <span
          className="text-[9px] font-mono px-2 py-0.5 rounded-full border"
          style={{ borderColor: `${dotColor}50`, background: `${dotColor}15`, color: dotColor }}
        >
          {item.type}
        </span>
        {item.range && (
          <span className="text-[10px] font-mono text-zinc-500">{item.range}</span>
        )}
      </div>

      <h3 className="text-white font-mono font-semibold text-[13px] md:text-sm">{item.title}</h3>
      <p className="text-xs text-zinc-400">{item.place}</p>
    </div>
  );
}

export default function Education() {
  return (
    <section id="education" className="relative bg-[#050607] overflow-x-hidden flex items-center justify-center min-h-screen">
      {/* faint dot grid */}
      <div
        className="absolute inset-0 opacity-[0.2] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 pl-[76px] md:pl-[220px] w-full flex items-center justify-center">
        <div className="w-full max-w-5xl mx-6 md:mx-12 py-8">
          <div className="flex justify-center md:justify-start">
            <span
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-mono mb-3"
              style={{ borderColor: `${ACCENT}40`, background: `${ACCENT}14`, color: ACCENT }}
            >
              Education
            </span>
          </div>

          <h2
            className="text-center md:text-left font-extrabold tracking-tight text-white font-mono max-w-3xl mx-auto md:mx-0"
            style={{ fontSize: "clamp(1.25rem, 2.2vw, 1.85rem)" }}
          >
            Where I've studied, trained,<span style={{ color: ACCENT }}> and worked so far.</span>
          </h2>

          <div className="mt-8 max-w-2xl mx-auto md:mx-0">
            {TIMELINE.map((item, i) => (
              <TimelineItem key={item.title} item={item} isLast={i === TIMELINE.length - 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
