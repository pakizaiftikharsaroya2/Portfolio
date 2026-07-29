import { useState } from "react";

const ACCENT = "#2dd4bf"; // same teal accent used site-wide

/**
 * ─────────────────────────────────────────────────────────────
 *  SKILLS SECTION
 * ─────────────────────────────────────────────────────────────
 */

const CATEGORIES = ["All Skills", "Programming", "Fundamentals", "Database", "Tools"];

const SKILLS = [
  { name: "C++", short: "C+", category: "Programming", percent: 85, tags: "Pointers, STL, OOP" },
  { name: "OOP", short: "OO", category: "Programming", percent: 80, tags: "Classes, Inheritance, Polymorphism" },
  { name: "Assembly Language", short: "ASM", category: "Programming", percent: 80, tags: "x86 basics, Registers" },
  { name: "Data Structures & Algorithms", short: "DSA", category: "Fundamentals", percent: 80, tags: "Trees, Graphs, Sorting, DP" },
  { name: "Operating Systems", short: "OS", category: "Fundamentals", percent: 80, tags: "Processes, Memory, Scheduling" },
  { name: "Computer Networks", short: "NET", category: "Fundamentals", percent: 60, tags: "TCP/IP, OSI Model" },
  { name: "Machine Learning", short: "ML", category: "Fundamentals", percent: 70, tags: "Regression, Classification basics" },
  { name: "Database Management", short: "DB", category: "Database", percent: 85, tags: "SQL, Normalization, ERD" },
  { name: "VS Code", short: "VS", category: "Tools", percent: 90, tags: "Debugging, Extensions, Git" },
];

function SkillIcon({ short }) {
  return (
    <div
      className="w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-mono font-bold flex-shrink-0"
      style={{ background: `${ACCENT}18`, color: ACCENT, border: `1px solid ${ACCENT}40` }}
    >
      {short}
    </div>
  );
}

function SkillCard({ skill }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.02] p-3 hover:border-white/20 transition-colors">
      <SkillIcon short={skill.short} />
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[12px] font-mono font-semibold text-white truncate">{skill.name}</span>
          <span className="text-[10px] font-mono" style={{ color: ACCENT }}>{skill.percent}%</span>
        </div>
        <div className="h-1 w-full rounded-full bg-white/[0.06] overflow-hidden mb-1">
          <div
            className="h-full rounded-full"
            style={{ width: `${skill.percent}%`, background: ACCENT }}
          />
        </div>
        <p className="text-[9px] font-mono text-zinc-500 truncate">{skill.tags}</p>
      </div>
    </div>
  );
}

function StatBlock({ value, label }) {
  return (
    <div className="text-center">
      <div className="text-lg font-bold font-mono" style={{ color: ACCENT }}>{value}</div>
      <div className="mt-0.5 text-[9px] font-mono text-zinc-500">{label}</div>
    </div>
  );
}

export default function Skills() {
  const [active, setActive] = useState("All Skills");
  const filtered = active === "All Skills" ? SKILLS : SKILLS.filter((s) => s.category === active);

  return (
    <section id="skills" className="relative bg-[#050607] overflow-x-hidden flex items-center justify-center min-h-screen">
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
          {/* eyebrow */}
          <div className="flex justify-center md:justify-start">
            <span
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-mono mb-3"
              style={{ borderColor: `${ACCENT}40`, background: `${ACCENT}14`, color: ACCENT }}
            >
              My_Skills
            </span>
          </div>

          {/* heading */}
          <h2
            className="text-center md:text-left font-extrabold tracking-tight text-white font-mono max-w-3xl mx-auto md:mx-0"
            style={{ fontSize: "clamp(1.25rem, 2.2vw, 1.85rem)" }}
          >
            An honest look at where I currently stand — what I'm confident in,<span style={{ color: ACCENT }}> and what I'm still actively building.</span>
          </h2>

          {/* filter tabs */}
          <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className="px-3 py-1 rounded-full text-[11px] font-mono border transition-colors"
                style={
                  active === cat
                    ? { background: ACCENT, color: "#000", borderColor: ACCENT }
                    : { background: "transparent", color: "#a1a1aa", borderColor: "rgba(255,255,255,0.12)" }
                }
              >
                {cat}
              </button>
            ))}
          </div>

          {/* skill cards */}
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((skill) => (
              <SkillCard key={skill.name} skill={skill} />
            ))}
          </div>

          {/* stats row */}
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 rounded-xl border border-white/10 bg-white/[0.02] p-6">
            <StatBlock value={SKILLS.length} label="skills tracked" />
            <StatBlock value="3rd Yr" label="of study" />
            <StatBlock value="5+" label="projects built" />
            <StatBlock value="∞" label="always learning" />
          </div>
        </div>
      </div>
    </section>
  );
}
