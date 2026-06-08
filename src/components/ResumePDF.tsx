"use client";

import {
  Document, Page, Text, View, StyleSheet, Link,
  Svg, Path,
} from "@react-pdf/renderer";
import type { Style } from "@react-pdf/types";
import { ResumeData, SectionKey, DEFAULT_SECTION_ORDER, TextAlign } from "@/types/resume";
import { parseSegments } from "@/lib/richText";

// ── Fonts ──────────────────────────────────────────────────────────────────
// Times-Roman is the built-in PDF equivalent of Times New Roman
const F = {
  normal: "Times-Roman",
  bold:   "Times-Bold",
  italic: "Times-Italic",
  boldItalic: "Times-BoldItalic",
} as const;

const BASE = 11;

// ── Styles ─────────────────────────────────────────────────────────────────
const s = StyleSheet.create({
  page: {
    fontFamily: F.normal,
    fontSize: BASE,
    paddingTop: 36,
    paddingBottom: 36,
    paddingHorizontal: 50,
    color: "#000",
    lineHeight: 1.25,
  },

  /* Header */
  name: {
    fontFamily: F.bold,
    fontSize: 20.5,
    textAlign: "center",
    letterSpacing: 2,
    marginBottom: 18,
  },
  contactRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    marginBottom: 2,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    marginHorizontal: 8,
  },
  contactText: { fontSize: 10, color: "#000" },

  /* Section */
  section: { marginBottom: 5 },
  sectionTitle: {
    fontFamily: F.bold,
    fontSize: BASE,
    borderBottomWidth: 0.6,
    borderBottomColor: "#000",
    paddingBottom: 1,
    marginBottom: 3,
  },

  /* Work Experience */
  expBlock: { marginBottom: 5 },
  expTopRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "baseline" },
  expCompany: { fontFamily: F.bold, fontSize: BASE },
  expDate: { fontFamily: F.italic, fontSize: 10, color: "#222" },
  expPosition: { fontFamily: F.italic, fontSize: 10, marginBottom: 2 },

  /* Bullets */
  bulletRow: { flexDirection: "row", paddingLeft: 4, marginBottom: 1.5 },
  bulletDot: { width: 9, fontSize: BASE },
  bulletText: { flex: 1, fontSize: BASE, lineHeight: 1.3 },

  /* Tools & Tech — 2-column table matching the PDF */
  techTable: { flexDirection: "row", gap: 10 },
  techCol: { flex: 1 },
  techRow: { flexDirection: "row", marginBottom: 1.5 },
  techCat: { fontFamily: F.bold, fontSize: BASE, width: 76 },
  techVals: { flex: 1, fontSize: BASE },

  /* Projects */
  projBlock: { marginBottom: 4 },
  projHeaderRow: { flexDirection: "row", flexWrap: "wrap", alignItems: "baseline", gap: 3, marginBottom: 1 },
  projName: { fontFamily: F.bold, fontSize: BASE, textDecoration: "underline" },
  projTech: { fontFamily: F.italic, fontSize: 10, color: "#333" },

  /* Education */
  eduBlock: { marginBottom: 3 },
  eduTopRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "baseline" },
  eduInst: { fontFamily: F.bold, fontSize: BASE },
  eduDate: { fontFamily: F.italic, fontSize: 10, color: "#222" },
  eduDegreeRow: { flexDirection: "row", justifyContent: "space-between" },
  eduDegree: { fontFamily: F.italic, fontSize: 10 },
  eduGpa: { fontFamily: F.normal, fontSize: 10 },
});

// ── SVG icons ──────────────────────────────────────────────────────────────
const SZ = 10;

function GithubIcon() {
  return (
    <Svg width={SZ} height={SZ} viewBox="0 0 24 24">
      <Path fill="#24292e" d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </Svg>
  );
}

function LinkedInIcon() {
  return (
    <Svg width={SZ} height={SZ} viewBox="0 0 24 24">
      <Path fill="#0077B5" d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </Svg>
  );
}

function EmailIcon() {
  return (
    <Svg width={SZ} height={SZ} viewBox="0 0 24 24">
      <Path fill="#444" d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
    </Svg>
  );
}

function LocationIcon() {
  return (
    <Svg width={8} height={SZ} viewBox="0 0 24 24">
      <Path fill="#444" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
    </Svg>
  );
}

function PhoneIcon() {
  return (
    <Svg width={SZ} height={SZ} viewBox="0 0 24 24">
      <Path fill="#444" d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
    </Svg>
  );
}

// ── Rich text: parse **bold** markers ──────────────────────────────────────
function RichText({ text, style }: { text: string; style: Style }) {
  const segs = parseSegments(text);
  if (segs.length === 1 && !segs[0].bold) return <Text style={style}>{text}</Text>;
  return (
    <Text style={style}>
      {segs.map((seg, i) =>
        seg.bold
          ? <Text key={i} style={{ fontFamily: F.bold }}>{seg.text}</Text>
          : <Text key={i}>{seg.text}</Text>
      )}
    </Text>
  );
}

// ── Bullet row ─────────────────────────────────────────────────────────────
function Bullet({ text, align = "left" }: { text: string; align?: TextAlign }) {
  return (
    <View style={s.bulletRow}>
      <Text style={s.bulletDot}>•</Text>
      <RichText text={text} style={{ ...s.bulletText, textAlign: align } as Style} />
    </View>
  );
}

function SectionTitle({ children }: { children: string }) {
  return <Text style={s.sectionTitle}>{children}</Text>;
}

// ── Build LinkedIn URL from field value ────────────────────────────────────
function linkedinUrl(val: string) {
  if (!val) return "#";
  if (val.startsWith("http")) return val;
  const clean = val.replace(/^linkedin\.com\/in\//i, "");
  return `https://www.linkedin.com/in/${clean}`;
}

function githubUrl(val: string) {
  if (!val) return "#";
  if (val.startsWith("http")) return val;
  return `https://github.com/${val}`;
}

// ── Section renderer (PDF) ─────────────────────────────────────────────────
// Strategy: embed SectionTitle inside the first item's wrap={false} block.
// This guarantees the heading and the first content block are always on the same page.
// minPresenceAhead on single-block sections (summary, tools, certificates) prevents
// a lonely section heading at the very bottom of a page.
const SECTION_STYLE = { ...s.section, minPresenceAhead: 60 } as Style;

function renderSection(key: SectionKey, data: ResumeData): React.ReactNode {
  const { summary, workExperience, toolsAndTechnologies, projects, education, certificates } = data;
  const align: TextAlign = data.sectionAlignments?.[key] ?? "left";
  const ta = { textAlign: align } as Style;

  switch (key) {
    case "summary":
      return summary.trim() ? (
        <View key="summary" style={SECTION_STYLE}>
          <SectionTitle>PROFESSIONAL SUMMARY</SectionTitle>
          <RichText text={summary} style={{ fontSize: BASE, lineHeight: 1.35, ...ta }} />
        </View>
      ) : null;

    case "workExperience":
      return workExperience.length > 0 ? (
        <View key="workExperience" style={s.section}>
          {workExperience.map((exp, idx) => (
            <View key={exp.id} style={s.expBlock}>
              {/* SectionTitle lives inside the first entry so it can never be orphaned above it */}
              <View wrap={false}>
                {idx === 0 && <SectionTitle>WORK EXPERIENCE</SectionTitle>}
                <View style={s.expTopRow}>
                  <Text style={s.expCompany}>{exp.company}</Text>
                  <Text style={s.expDate}>{exp.startDate} – {exp.endDate}</Text>
                </View>
                <Text style={s.expPosition}>{exp.position}</Text>
                {exp.bullets.filter(Boolean).slice(0, 1).map((b, i) => (
                  <Bullet key={i} text={b} align={align} />
                ))}
              </View>
              {exp.bullets.filter(Boolean).slice(1).map((b, i) => (
                <Bullet key={i + 1} text={b} align={align} />
              ))}
            </View>
          ))}
        </View>
      ) : null;

    case "toolsAndTechnologies": {
      const entries = Object.entries(toolsAndTechnologies).filter(([, v]) => v.length > 0);
      return entries.length > 0 ? (
        <View key="toolsAndTechnologies" style={SECTION_STYLE}>
          <SectionTitle>TOOLS & TECHNOLOGIES</SectionTitle>
          {entries.map(([cat, skills]) => (
            <View key={cat} style={s.techRow}>
              <Text style={s.techCat}>{cat}:</Text>
              <Text style={{ ...s.techVals, ...ta }}>{skills.join(", ")}</Text>
            </View>
          ))}
        </View>
      ) : null;
    }

    case "projects":
      return projects.length > 0 ? (
        <View key="projects" style={s.section}>
          {projects.map((proj, idx) => (
            // Each project stays together (wrap=false). The first project also carries
            // the SectionTitle inside its block, so the heading + first project are atomic.
            <View key={proj.id} style={s.projBlock} wrap={false}>
              {idx === 0 && <SectionTitle>PROJECTS</SectionTitle>}
              <View style={s.projHeaderRow}>
                <Text style={s.projName}>{proj.name}</Text>
                {proj.technologies.length > 0 && (
                  <Text style={s.projTech}>({proj.technologies.join(", ")})</Text>
                )}
              </View>
              {proj.bullets.filter(Boolean).map((b, i) => (
                <Bullet key={i} text={b} align={align} />
              ))}
            </View>
          ))}
        </View>
      ) : null;

    case "education":
      return education.length > 0 ? (
        <View key="education" style={s.section}>
          {education.map((edu, idx) => (
            <View key={edu.id} style={s.eduBlock} wrap={false}>
              {idx === 0 && <SectionTitle>EDUCATION</SectionTitle>}
              <View style={s.eduTopRow}>
                <Text style={s.eduInst}>{edu.institution}</Text>
                <Text style={s.eduDate}>{edu.startDate} – {edu.endDate}</Text>
              </View>
              <View style={s.eduDegreeRow}>
                <Text style={s.eduDegree}>{edu.degree}{edu.field ? `, ${edu.field}` : ""}</Text>
                {edu.gpa ? <Text style={s.eduGpa}>CGPA: {edu.gpa}</Text> : null}
              </View>
            </View>
          ))}
        </View>
      ) : null;

    case "certificates":
      return certificates.filter(Boolean).length > 0 ? (
        <View key="certificates" style={SECTION_STYLE}>
          <SectionTitle>Certificate</SectionTitle>
          {certificates.filter(Boolean).map((cert, i) => (
            <Bullet key={i} text={cert} align={align} />
          ))}
        </View>
      ) : null;

    default:
      return null;
  }
}

// ── Main component ─────────────────────────────────────────────────────────
export function ResumePDF({ data }: { data: ResumeData }) {
  const { personalInfo: p } = data;
  const order = data.sectionOrder ?? DEFAULT_SECTION_ORDER;

  return (
    <Document>
      <Page size="A4" style={s.page}>

        <Text style={s.name}>{p.name}</Text>

        {/* Contact row 1 */}
        <View style={s.contactRow}>
          {p.github ? (
            <Link src={githubUrl(p.github)} style={{ textDecoration: "none" }}>
              <View style={s.contactItem}><GithubIcon /><Text style={s.contactText}>{p.github}</Text></View>
            </Link>
          ) : null}
          {p.linkedin ? (
            <Link src={linkedinUrl(p.linkedin)} style={{ textDecoration: "none" }}>
              <View style={s.contactItem}><LinkedInIcon /><Text style={s.contactText}>LinkedIn</Text></View>
            </Link>
          ) : null}
          {p.email ? (
            <Link src={`mailto:${p.email}`} style={{ textDecoration: "none" }}>
              <View style={s.contactItem}><EmailIcon /><Text style={s.contactText}>{p.email}</Text></View>
            </Link>
          ) : null}
        </View>

        {/* Contact row 2 */}
        <View style={s.contactRow}>
          {p.location ? <View style={s.contactItem}><LocationIcon /><Text style={s.contactText}>{p.location}</Text></View> : null}
          {p.phone ? <View style={s.contactItem}><PhoneIcon /><Text style={s.contactText}>{p.phone}</Text></View> : null}
        </View>

        {/* Dynamic section order */}
        {order.map((key) => renderSection(key, data))}

      </Page>
    </Document>
  );
}
