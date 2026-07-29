import { useState } from "react";

const ACCENT = "#2dd4bf"; // same teal accent used site-wide

/**
 * ─────────────────────────────────────────────────────────────
 *  PROJECTS SECTION
 * ─────────────────────────────────────────────────────────────
 */

const CATEGORIES = ["All Projects", "C++ / Systems", "Database", "AI/ML"];

const PROJECTS = [
  {
    title: "Mini C++ Interpreter",
    category: "C++ / Systems",
    description:
      "A tree-walking interpreter for a subset of C++ — handles a custom lexer, recursive-descent parser, and evaluator supporting variables, control flow, and functions.",
    tags: ["C++", "Lexer/Parser", "Interpreters"],
    glyph: "{ }",
  },
  {
    title: "SQL Database Engine",
    category: "Database",
    description:
      "A relational database engine built from scratch — implements a storage layer, B-tree indexing, and a query parser/executor for a working SQL subset.",
    tags: ["C++", "B-Trees", "Query Execution"],
    glyph: "▤",
  },
  {
    title: "AI PDF Q&A Tool",
    category: "AI/ML",
    description:
      "A retrieval-augmented Q&A tool — extracts and chunks text from PDFs, embeds it, and answers natural-language questions grounded in the document.",
    tags: ["Python", "RAG", "LLM"],
    glyph: "⬡",
  },
  {
    title: "Ledger Database Engine",
    category: "Database",
    description:
      "A bank-style ledger system in MySQL — double-entry transactions, stored procedures with row locking for safe transfers, and trigger-based fraud detection.",
    tags: ["MySQL", "Triggers", "ACID Transactions"],
    glyph: "$",
  },
];

function ProjectCard({ project }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.02] overflow-hidden hover:border-white/20 transition-colors group">
      {/* thumbnail */}
      <div
        className="h-28 flex items-center justify-center text-2xl font-mono"
        style={{
          background: `linear-gradient(135deg, ${ACCENT}22, transparent 70%)`,
          color: ACCENT,
        }}
      >
        {project.glyph}
      </div>

      <div className="p-4">
        <h3 className="text-white font-mono font-semibold mb-1 text-[13px] md:text-sm">{project.title}</h3>
        <p className="text-[12px] text-zinc-400 leading-relaxed mb-3">{project.description}</p>

        <div className="flex flex-wrap gap-1.5 mb-3">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[9px] font-mono px-2 py-0.5 rounded-full border border-white/10 bg-white/[0.03] text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>

        <a target="_blank" rel="noopener noreferrer"
          href="https://github.com/pakizaiftikharsaroya2?tab=repositories"
          className="inline-flex items-center gap-1 text-[12px] font-mono group-hover:gap-1.5 transition-all"
          style={{ color: ACCENT }}
        >
          View_Project →
        </a>
      </div>
    </div>
  );
}

export default function Projects() {
  const [active, setActive] = useState("All Projects");
  const filtered =
    active === "All Projects" ? PROJECTS : PROJECTS.filter((p) => p.category === active);

  return (
    <section id="projects" className="relative bg-[#050607] overflow-x-hidden flex items-center justify-center min-h-screen">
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
              Projects
            </span>
          </div>

          {/* heading */}
          <h2
            className="text-center md:text-left font-extrabold tracking-tight text-white font-mono max-w-3xl mx-auto md:mx-0"
            style={{ fontSize: "clamp(1.25rem, 2.2vw, 1.85rem)" }}
          >
            A few things I've built while learning — each one taught me something <span style={{ color: ACCENT }}>I didn't know going in.</span>
          </h2>

          {/* filter tabs */}
          <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className="px-3 py-1.5 rounded-full text-[11px] font-mono border transition-colors"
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

          {/* project cards */}
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
