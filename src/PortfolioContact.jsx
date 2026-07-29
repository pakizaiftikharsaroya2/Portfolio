import { useState } from "react";

const ACCENT = "#2dd4bf"; 

/**
 * ─────────────────────────────────────────────────────────────
 *  CONTACT SECTION
 * ─────────────────────────────────────────────────────────────
 */

function MailIcon(props) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" />
    </svg>
  );
}
function PinIcon(props) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}
function ClockIcon(props) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" />
    </svg>
  );
}
function SendIcon(props) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M22 2L11 13" /><path d="M22 2l-7 20-4-9-9-4 20-7z" />
    </svg>
  );
}
function GithubIcon(props) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.46-1.19-1.11-1.51-1.11-1.51-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05a9.3 9.3 0 015 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.26 10.26 0 0022 12.25C22 6.58 17.52 2 12 2z" />
    </svg>
  );
}
function LinkedinIcon(props) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M6.94 5a2 2 0 11-4-.002 2 2 0 014 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-3.96 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.68-2.91V8.48z" />
    </svg>
  );
}

function InfoCard({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.02] p-3">
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ background: `${ACCENT}18`, color: ACCENT, border: `1px solid ${ACCENT}40` }}
      >
        {icon}
      </div>
      <div>
        <div className="text-[12px] font-mono font-semibold text-white">{label}</div>
        <div className="text-[12px] text-zinc-400">{value}</div>
      </div>
    </div>
  );
}

function FormField({ label, children }) {
  return (
    <div className="mb-4">
      <label className="block text-[11px] font-mono text-zinc-400 mb-1.5">{label}</label>
      {children}
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    const res = await fetch("https://formspree.io/f/mojgrgdk", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setStatus(res.ok ? "sent" : "idle");
  };

  const inputClass =
    "w-full rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-white placeholder-zinc-600 font-mono focus:outline-none focus:border-[color:var(--accent)] transition-colors";

  return (
    <section id="contact" className="relative bg-[#050607] overflow-x-hidden flex items-center justify-center min-h-screen" style={{ "--accent": ACCENT }}>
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
              Contact
            </span>
          </div>

          <h2
            className="text-center md:text-left font-extrabold tracking-tight text-white font-mono max-w-3xl mx-auto md:mx-0"
            style={{ fontSize: "clamp(1.25rem, 2.2vw, 1.85rem)" }}
          >
            Let's work <span style={{ color: ACCENT }}>together</span>
          </h2>
          <p className="mt-3 max-w-xl text-[13px] text-zinc-400 mx-auto md:mx-0 text-center md:text-left">
            Have an internship, project, or just want to talk tech? I'm always
            open to new opportunities and conversations.
          </p>

          <div className="mt-8 grid md:grid-cols-2 gap-8 items-start">
            {/* left: info cards + socials */}
            <div className="space-y-3">
              <InfoCard icon={<MailIcon />} label="Email" value="pakizaiftikharsaroya2@gmail.com" />
              <InfoCard icon={<PinIcon />} label="Location" value="Lahore, Pakistan" />
              <InfoCard icon={<ClockIcon />} label="Availability" value="Open to work" />

              <div>
                <div className="text-[10px] font-mono text-zinc-500 mb-2 mt-4">Connect_With_Me</div>
                <div className="flex gap-3">
                  <a
                    href="https://github.com/pakizaiftikharsaroya2"
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.02] py-2 text-xs text-white hover:border-white/25 transition-colors"
                  >
                    <GithubIcon /> GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/pakiza-iftikhar-7a5901378?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.02] py-2 text-xs text-white hover:border-white/25 transition-colors"
                  >
                    <LinkedinIcon /> LinkedIn
                  </a>
                </div>
              </div>
            </div>

            {/* right: form */}
            <form
              onSubmit={handleSubmit}
              className="rounded-xl border border-white/10 bg-white/[0.02] p-6"
            >
              <FormField label="Name">
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className={inputClass}
                />
              </FormField>

              <FormField label="Email">
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className={inputClass}
                />
              </FormField>

              <FormField label="Message">
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  className={inputClass + " resize-none"}
                />
              </FormField>

              <button
                type="submit"
                disabled={status !== "idle"}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-mono font-semibold text-black transition-opacity hover:opacity-90 disabled:opacity-60"
                style={{ background: ACCENT }}
              >
                {status === "idle" && (<><SendIcon /> Send_Message</>)}
                {status === "sending" && "sending..."}
                {status === "sent" && "message sent ✓"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
