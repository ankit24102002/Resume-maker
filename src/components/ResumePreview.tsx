"use client";

import { ResumeData, SectionKey, DEFAULT_SECTION_ORDER } from "@/types/resume";
import { parseSegments } from "@/lib/richText";

// ── Rich text ──────────────────────────────────────────────────────────────
function RT({ text }: { text: string }) {
  const segs = parseSegments(text);
  if (segs.length === 1 && !segs[0].bold) return <>{text}</>;
  return (
    <>
      {segs.map((seg, i) =>
        seg.bold ? <strong key={i}>{seg.text}</strong> : <span key={i}>{seg.text}</span>
      )}
    </>
  );
}

// ── Icons ──────────────────────────────────────────────────────────────────
function GithubIcon() {
  return (
    <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="#24292e">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}
function LinkedInIcon() {
  return (
    <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="#0077B5">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}
function EmailIcon() {
  return (
    <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="#555">
      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  );
}
function LocationIcon() {
  return (
    <svg className="w-2.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="#555">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="#555">
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
    </svg>
  );
}

function linkedinUrl(val: string) {
  if (!val) return "#";
  if (val.startsWith("http")) return val;
  return `https://www.linkedin.com/in/${val.replace(/^linkedin\.com\/in\//i, "")}`;
}
function githubUrl(val: string) {
  if (!val) return "#";
  if (val.startsWith("http")) return val;
  return `https://github.com/${val}`;
}

// ── Section renderers ──────────────────────────────────────────────────────
function SectionHeading({ children }: { children: string }) {
  return (
    <h2 className="font-bold border-b border-gray-900 mb-1" style={{ fontSize: "11px" }}>
      {children}
    </h2>
  );
}

function BulletRow({ text, align = "left" }: { text: string; align?: string }) {
  return (
    <div className="flex gap-1 mb-0.5 pl-1">
      <span className="shrink-0">•</span>
      <span style={{ textAlign: align as React.CSSProperties["textAlign"], flex: 1 }}>
        <RT text={text} />
      </span>
    </div>
  );
}

function renderSection(key: SectionKey, data: ResumeData): React.ReactNode {
  const { summary, workExperience, toolsAndTechnologies, projects, education, certificates } = data;
  const align = data.sectionAlignments?.[key] ?? "left";
  const taStyle = { textAlign: align as React.CSSProperties["textAlign"] };

  switch (key) {
    case "summary":
      return summary ? (
        <section key="summary" className="mb-2">
          <SectionHeading>PROFESSIONAL SUMMARY</SectionHeading>
          <p style={{ lineHeight: 1.35, ...taStyle }}><RT text={summary} /></p>
        </section>
      ) : null;

    case "workExperience":
      return workExperience.length > 0 ? (
        <section key="workExperience" className="mb-2">
          <SectionHeading>WORK EXPERIENCE</SectionHeading>
          {workExperience.map((exp) => (
            <div key={exp.id} className="mb-2">
              <div className="flex justify-between items-baseline">
                <span className="font-bold">{exp.company}</span>
                <span className="italic" style={{ fontSize: "10px", color: "#222" }}>{exp.startDate} – {exp.endDate}</span>
              </div>
              <div className="italic mb-1" style={{ fontSize: "10px" }}>{exp.position}</div>
              {exp.bullets.filter(Boolean).map((b, i) => <BulletRow key={i} text={b} align={align} />)}
            </div>
          ))}
        </section>
      ) : null;

    case "toolsAndTechnologies": {
      const entries = Object.entries(toolsAndTechnologies).filter(([, v]) => v.length > 0);
      return entries.length > 0 ? (
        <section key="toolsAndTechnologies" className="mb-2">
          <SectionHeading>TOOLS & TECHNOLOGIES</SectionHeading>
          {entries.map(([cat, skills]) => (
            <div key={cat} className="flex mb-0.5">
              <span className="font-bold shrink-0" style={{ width: 90 }}>{cat}:</span>
              <span className="flex-1" style={taStyle}>{skills.join(", ")}</span>
            </div>
          ))}
        </section>
      ) : null;
    }

    case "projects":
      return projects.length > 0 ? (
        <section key="projects" className="mb-2">
          <SectionHeading>PROJECTS</SectionHeading>
          {projects.map((proj) => (
            <div key={proj.id} className="mb-2">
              <div className="flex items-baseline gap-1 flex-wrap mb-0.5">
                <span className="font-bold underline">{proj.name}</span>
                {proj.technologies.length > 0 && (
                  <span className="italic" style={{ fontSize: "10px", color: "#444" }}>
                    ({proj.technologies.join(", ")})
                  </span>
                )}
              </div>
              {proj.bullets.filter(Boolean).map((b, i) => <BulletRow key={i} text={b} align={align} />)}
            </div>
          ))}
        </section>
      ) : null;

    case "education":
      return education.length > 0 ? (
        <section key="education" className="mb-2">
          <SectionHeading>EDUCATION</SectionHeading>
          {education.map((edu) => (
            <div key={edu.id} className="mb-1">
              <div className="flex justify-between items-baseline">
                <span className="font-bold">{edu.institution}</span>
                <span className="italic" style={{ fontSize: "10px", color: "#222" }}>{edu.startDate} – {edu.endDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="italic" style={{ fontSize: "10px" }}>
                  {edu.degree}{edu.field ? `, ${edu.field}` : ""}
                </span>
                {edu.gpa && <span style={{ fontSize: "10px" }}>CGPA: {edu.gpa}</span>}
              </div>
            </div>
          ))}
        </section>
      ) : null;

    case "certificates":
      return certificates.filter(Boolean).length > 0 ? (
        <section key="certificates" className="mb-2">
          <SectionHeading>Certificate</SectionHeading>
          {certificates.filter(Boolean).map((cert, i) => <BulletRow key={i} text={cert} align={align} />)}
        </section>
      ) : null;

    default:
      return null;
  }
}

// ── A4 page break indicator ────────────────────────────────────────────────
// PDF: paddingTop 36pt + 770pt content = 806pt to end of page 1.
// Preview: browser renders the large ANKIT heading ~14px taller than the PDF renderer
// (browser default line-height > PDF's compact 1.25), and p-8 gives 32px top padding
// vs 36pt in the PDF (-4px). Net shift: +14 - 4 = +10px → indicator at 806 + ~14 = 820px.
const PAGE_BREAK_PX = 820;

// ── Main component ─────────────────────────────────────────────────────────
export default function ResumePreview({ data }: { data: ResumeData }) {
  const { personalInfo: p } = data;
  const order = data.sectionOrder ?? DEFAULT_SECTION_ORDER;

  return (
    <div
      className="relative bg-white text-gray-900 shadow-xl rounded-xl"
      style={{ fontFamily: "'Times New Roman', Times, serif", fontSize: "11px", lineHeight: 1.3 }}
    >
      {/* ── Page break indicator ── */}
      <div
        className="absolute left-0 right-0 pointer-events-none z-10"
        style={{ top: PAGE_BREAK_PX }}
      >
        <div className="relative border-t-2 border-dashed border-red-400">
          <span className="absolute right-2 -top-4 text-[9px] font-semibold text-red-500 bg-white px-1 rounded">
            ≈ Page 1 ends (approx)
          </span>
          <span className="absolute right-2 top-1 text-[9px] font-semibold text-red-400 bg-white px-1 rounded">
            Page 2 ↓
          </span>
        </div>
      </div>

      {/* ── Resume content ── */}
      <div className="p-8">
        {/* Name — 3× bottom gap (18px ≈ 18pt to match PDF marginBottom: 18) */}
        <h1
          className="text-center font-bold tracking-widest"
          style={{ fontSize: "20.5px", letterSpacing: "2px", marginBottom: "18px" }}
        >
          {p.name || "YOUR NAME"}
        </h1>

        {/* Contact row 1: GitHub | LinkedIn | Email */}
        <div className="flex justify-center items-center gap-4 flex-wrap mb-1" style={{ fontSize: "10px" }}>
          {p.github && (
            <a href={githubUrl(p.github)} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-gray-900 no-underline hover:underline">
              <GithubIcon /><span>{p.github}</span>
            </a>
          )}
          {p.linkedin && (
            <a href={linkedinUrl(p.linkedin)} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-gray-900 no-underline hover:underline">
              <LinkedInIcon /><span>LinkedIn</span>
            </a>
          )}
          {p.email && (
            <a href={`mailto:${p.email}`} className="flex items-center gap-1 text-gray-900 no-underline hover:underline">
              <EmailIcon /><span>{p.email}</span>
            </a>
          )}
        </div>

        {/* Contact row 2: Location | Phone */}
        <div className="flex justify-center items-center gap-4 flex-wrap mb-3" style={{ fontSize: "10px" }}>
          {p.location && <span className="flex items-center gap-1"><LocationIcon />{p.location}</span>}
          {p.phone && <span className="flex items-center gap-1"><PhoneIcon />{p.phone}</span>}
        </div>

        {/* Sections in user-defined order */}
        {order.map((key) => renderSection(key, data))}
      </div>
    </div>
  );
}
