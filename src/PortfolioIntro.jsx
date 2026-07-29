import { useEffect, useRef, useState } from "react";

/**
 * ─────────────────────────────────────────────────────────────
 *  PORTFOLIO INTRO
 * ─────────────────────────────────────────────────────────────
 **/

const ACCENT = "#2dd4bf";

// ---------- inline icons ----------
function DownloadIcon(props) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 3v12" /><path d="M7 10l5 5 5-5" /><path d="M5 21h14" />
    </svg>
  );
}
function ArrowRightIcon(props) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M5 12h14" /><path d="M13 6l6 6-6 6" />
    </svg>
  );
}
function NavIcon({ name, ...props }) {
  const paths = {
    home: <path d="M3 11l9-8 9 8M5 10v10h14V10" />,
    about: <><circle cx="12" cy="8" r="3" /><path d="M6 21v-2a6 6 0 0112 0v2" /></>,
    education: <><path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M7 10.5V16c0 1 2.2 2 5 2s5-1 5-2v-5.5" /></>,
    skills: <><path d="M8 6h13" /><path d="M8 12h13" /><path d="M8 18h13" /><circle cx="3" cy="6" r="1.5" /><circle cx="3" cy="12" r="1.5" /><circle cx="3" cy="18" r="1.5" /></>,
    projects: <><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M3 9h18" /></>,
    contact: <><path d="M4 4h16v16H4z" /><path d="M4 6l8 6 8-6" /></>,
  };
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      {paths[name]}
    </svg>
  );
}

// ---------- 1. Sidebar ----------
function Sidebar() {
  const items = [
    { icon: "home", label: "Home", href: "#home" },
    { icon: "about", label: "About", href: "#about" },
    { icon: "education", label: "Education", href: "#education" },
    { icon: "skills", label: "Skills", href: "#skills" },
    { icon: "projects", label: "Projects", href: "#projects" },
    { icon: "contact", label: "Contact", href: "#contact" },
  ];
  return (
    <aside className="fixed left-0 top-0 h-screen w-[76px] md:w-[220px] border-r border-white/10 bg-black/60 backdrop-blur flex flex-col items-center md:items-stretch py-6 z-20">
      <div className="flex items-center gap-2 px-0 md:px-6 mb-8 justify-center md:justify-start">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M12 2l8 4.5v9L12 20l-8-4.5v-9L12 2z" stroke={ACCENT} strokeWidth="1.6" />
          <circle cx="12" cy="12" r="2.4" fill={ACCENT} />
        </svg>
        <span className="hidden md:inline text-white font-mono font-semibold tracking-tight text-sm">
          pakiza<span style={{ color: ACCENT }}>.</span>dev
        </span>
      </div>

      <nav className="flex flex-col gap-1 px-0 md:px-3">
        {items.map((it) => (
          <a
            key={it.label}
            href={it.href}
            className="group flex items-center gap-3 justify-center md:justify-start px-0 md:px-3 py-2 rounded-lg text-zinc-500 hover:text-white hover:bg-white/5 transition-colors"
          >
            <NavIcon name={it.icon} />
            <span className="hidden md:inline text-[13px] font-mono">{it.label}</span>
          </a>
        ))}
      </nav>

      <div className="mt-auto px-0 md:px-3 w-full hidden md:block">
        <a
          href="#contact"
          className="block text-center rounded-lg py-2 text-xs font-mono font-medium text-black transition-opacity hover:opacity-90"
          style={{ background: ACCENT }}
        >
          Say hi →
        </a>
      </div>
    </aside>
  );
}

// ---------- 2. Status badge ----------
function StatusBadge() {
  return (
    <div
      className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-mono"
      style={{ borderColor: `${ACCENT}40`, background: `${ACCENT}14`, color: ACCENT }}
    >
      <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: ACCENT }} />
      Open_to_Work: True
    </div>
  );
}

// ---------- 3. Heading + bio ----------
function TypingName({ text, accentChar, accentColor }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, 100);
    return () => clearInterval(interval);
  }, [text]);

  const main = accentChar ? displayed.replace(new RegExp(accentChar + "$"), "") : displayed;
  const accent = displayed.endsWith(accentChar) ? accentChar : "";

  return (
    <>
      {main}
      {accent && <span style={{ color: accentColor }}>{accent}</span>}
      {!done && <span className="animate-pulse">|</span>}
    </>
  );
}
function Heading() {
  return (
    <div className="mt-4 space-y-3">
      <p className="font-mono text-xs text-zinc-500">const developer =</p>
      <h1
        className="font-extrabold tracking-tight text-white font-mono"
        style={{ fontSize: "clamp(1.25rem, 2.2vw, 1.85rem)" }}
      >
        <TypingName text='"Pakiza Iftikhar";' accentChar=";" accentColor={ACCENT} />
      </h1>
      <p className="max-w-md text-[13px] text-zinc-400 leading-relaxed">
        A Computer Science student who likes taking messy problems and turning
        them into clean, working code. I'm currently building my skills in
        systems and software fundamentals, and I enjoy every project that
        makes me learn something new along the way.
      </p>
    </div>
  );
}

// ---------- 4. CTA buttons ----------
function CTAButtons() {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      <a
        href="/Pakiza_Iftikhar_CV.pdf"
        download
        className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-mono font-semibold text-black transition-opacity hover:opacity-90"
        style={{ background: ACCENT }}
      >
        <DownloadIcon />
        Download_Cv
      </a>
      <a
        href="#projects"
        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-mono font-semibold text-white hover:bg-white/[0.08] transition-colors"
      >
        View_Projects
        <ArrowRightIcon />
      </a>
    </div>
  );
}

// ---------- 5. Quick facts strip ----------
function FactsCard() {
  const facts = [
    { value: "BS CS", label: "degree" },
    { value: "6th", label: "semester" },
    { value: "5+", label: "projects" },
    { value: "3.52", label: "CGPA" },
  ];
  return (
    <div className="mt-6 flex flex-wrap gap-0 rounded-lg border border-white/10 bg-white/[0.02] max-w-sm overflow-hidden">
      {facts.map((s, i) => (
        <div
          key={s.label}
          className="flex-1 min-w-[70px] px-3 py-2"
          style={{ borderLeft: i === 0 ? "none" : "1px solid rgba(255,255,255,0.08)" }}
        >
          <div className="text-[14px] font-bold text-white font-mono">{s.value}</div>
          <div className="mt-0.5 text-[9px] font-mono text-zinc-500">{s.label}</div>
        </div>
      ))}
    </div>
  );
}

// ---------- 6. Signature visual: animated skill graph ----------
function SkillGraph() {
  const skills = [
    { label: "C++", x: 60, y: 60 },
    { label: "DSA", x: 300, y: 40 },
    { label: "OOP", x: 40, y: 220 },
    { label: "ML", x: 320, y: 190 },
    { label: "Database", x: 90, y: 340 },
    { label: "OS", x: 270, y: 350 },
    { label: "Assembly", x: 180, y: 20 },
  ];
  const center = { x: 190, y: 200 };
  const [hovered, setHovered] = useState(null);

  return (
    <div className="relative w-[340px] md:w-[380px] max-w-full h-[340px] md:h-[380px]">
      <svg viewBox="0 0 380 380" className="w-full h-full overflow-visible">
        {/* edges */}
        {skills.map((s, i) => (
          <line
            key={`edge-${i}`}
            x1={center.x}
            y1={center.y}
            x2={s.x}
            y2={s.y}
            stroke={hovered === i ? ACCENT : "rgba(255,255,255,0.12)"}
            strokeWidth={hovered === i ? 1.6 : 1}
          />
        ))}

        {/* traveling pulses along each edge */}
        {skills.map((s, i) => (
          <circle key={`pulse-${i}`} r="2.5" fill={ACCENT} opacity="0.9">
            <animateMotion
              dur={`${3 + (i % 4)}s`}
              repeatCount="indefinite"
              path={`M${center.x},${center.y} L${s.x},${s.y}`}
              begin={`${i * 0.4}s`}
            />
            <animate
              attributeName="opacity"
              values="0;1;0"
              dur={`${3 + (i % 4)}s`}
              repeatCount="indefinite"
              begin={`${i * 0.4}s`}
            />
          </circle>
        ))}

        {/* center node */}
        <circle cx={center.x} cy={center.y} r="40" fill="#0a0a0a" stroke={ACCENT} strokeWidth="1.5" />
        <circle cx={center.x} cy={center.y} r="40" fill={ACCENT} opacity="0.08">
          <animate attributeName="r" values="36;46;36" dur="3s" repeatCount="indefinite" />
        </circle>
        <text x={center.x} y={center.y + 4} textAnchor="middle" className="font-mono" fontSize="13" fill="white" fontWeight="700">
          stack
        </text>

        {/* skill nodes */}
        {skills.map((s, i) => (
          <g
            key={`node-${i}`}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            style={{ cursor: "default" }}
          >
            <circle
              cx={s.x}
              cy={s.y}
              r={hovered === i ? 34 : 28}
              fill="#0a0a0a"
              stroke={hovered === i ? ACCENT : "rgba(255,255,255,0.25)"}
              strokeWidth="1.2"
              style={{ transition: "r 0.15s, stroke 0.15s" }}
            />
            <text
              x={s.x}
              y={s.y + 3}
              textAnchor="middle"
              className="font-mono"
              fontSize="10"
              fill={hovered === i ? ACCENT : "#d4d4d8"}
              style={{ transition: "fill 0.15s" }}
            >
              {s.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

// ---------- 7. Full Hero section ----------
export default function Hero() {
  return (
    <div id="home" className="relative min-h-screen bg-[#050607] overflow-x-hidden flex items-center justify-center">
      {/* faint dot grid */}
      <div
        className="absolute inset-0 opacity-[0.25]"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      {/* teal glow */}
      <div
        className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full blur-[140px]"
        style={{ background: `${ACCENT}22` }}
      />

      <Sidebar />

      <div className="relative z-10 pl-[76px] md:pl-[220px] w-full flex items-center justify-center min-h-screen">
        <div
          className="w-full max-w-5xl mx-6 md:mx-12 py-8 grid md:grid-cols-2 gap-8 md:gap-16 items-center"
        >
          <div>
            <StatusBadge />
            <Heading />
            <CTAButtons />
            <FactsCard />
          </div>

          <div className="flex justify-center md:justify-end">
            <SkillGraph />
          </div>
        </div>
      </div>
    </div>
  );
}
