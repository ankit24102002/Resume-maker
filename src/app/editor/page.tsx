"use client";

import { useEffect, useState, useCallback } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { ResumeData, SectionKey, DEFAULT_SECTION_ORDER, TextAlign } from "@/types/resume";
import PersonalInfoSection from "@/components/sections/PersonalInfoSection";
import SummarySection from "@/components/sections/SummarySection";
import WorkExperienceSection from "@/components/sections/WorkExperienceSection";
import ToolsTechSection from "@/components/sections/ToolsTechSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import EducationSection from "@/components/sections/EducationSection";
import CertificatesSection from "@/components/sections/CertificatesSection";
import ResumePreview from "@/components/ResumePreview";

const DownloadPDFButton = dynamic(() => import("@/components/DownloadPDFButton"), {
  ssr: false,
  loading: () => <button className="btn-primary py-1.5 text-xs opacity-60" disabled>Download PDF</button>,
});

const EDIT_TABS = [
  "Personal Info", "Summary", "Work Experience",
  "Tools & Tech", "Projects", "Education", "Certificates", "Reorder",
] as const;

type EditTab = (typeof EDIT_TABS)[number];

function AlignIcon({ type }: { type: TextAlign }) {
  const base = "w-3.5 h-3.5";
  switch (type) {
    case "left":
      return (
        <svg className={base} viewBox="0 0 16 16" fill="currentColor">
          <rect x="1" y="2" width="14" height="1.5" rx="0.75" />
          <rect x="1" y="5.5" width="9" height="1.5" rx="0.75" />
          <rect x="1" y="9" width="14" height="1.5" rx="0.75" />
          <rect x="1" y="12.5" width="9" height="1.5" rx="0.75" />
        </svg>
      );
    case "center":
      return (
        <svg className={base} viewBox="0 0 16 16" fill="currentColor">
          <rect x="1" y="2" width="14" height="1.5" rx="0.75" />
          <rect x="3.5" y="5.5" width="9" height="1.5" rx="0.75" />
          <rect x="1" y="9" width="14" height="1.5" rx="0.75" />
          <rect x="3.5" y="12.5" width="9" height="1.5" rx="0.75" />
        </svg>
      );
    case "right":
      return (
        <svg className={base} viewBox="0 0 16 16" fill="currentColor">
          <rect x="1" y="2" width="14" height="1.5" rx="0.75" />
          <rect x="6" y="5.5" width="9" height="1.5" rx="0.75" />
          <rect x="1" y="9" width="14" height="1.5" rx="0.75" />
          <rect x="6" y="12.5" width="9" height="1.5" rx="0.75" />
        </svg>
      );
    case "justify":
      return (
        <svg className={base} viewBox="0 0 16 16" fill="currentColor">
          <rect x="1" y="2" width="14" height="1.5" rx="0.75" />
          <rect x="1" y="5.5" width="14" height="1.5" rx="0.75" />
          <rect x="1" y="9" width="14" height="1.5" rx="0.75" />
          <rect x="1" y="12.5" width="14" height="1.5" rx="0.75" />
        </svg>
      );
  }
}

const SECTION_LABELS: Record<SectionKey, string> = {
  summary: "Professional Summary",
  workExperience: "Work Experience",
  toolsAndTechnologies: "Tools & Technologies",
  projects: "Projects",
  education: "Education",
  certificates: "Certificates",
};

// Which editor tabs map to a SectionKey for per-section alignment
const TAB_TO_SECTION: Partial<Record<EditTab, SectionKey>> = {
  "Summary": "summary",
  "Work Experience": "workExperience",
  "Tools & Tech": "toolsAndTechnologies",
  "Projects": "projects",
  "Education": "education",
  "Certificates": "certificates",
};

export default function EditorPage() {
  const router = useRouter();
  const [data, setData] = useState<ResumeData | null>(null);
  const [activeTab, setActiveTab] = useState<EditTab>("Personal Info");
  const [showPreview, setShowPreview] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const raw = sessionStorage.getItem("resumeData");
    if (!raw) { router.push("/"); return; }
    const parsed = JSON.parse(raw) as ResumeData;
    if (!parsed.sectionOrder) parsed.sectionOrder = DEFAULT_SECTION_ORDER;
    setData(parsed);
  }, [router]);

  const update = useCallback((patch: Partial<ResumeData>) => {
    setData((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...patch };
      sessionStorage.setItem("resumeData", JSON.stringify(next));
      return next;
    });
    setSaved(false);
  }, []);

  const moveSection = (index: number, dir: -1 | 1) => {
    if (!data) return;
    const order = [...data.sectionOrder];
    const tmp = order[index];
    order[index] = order[index + dir];
    order[index + dir] = tmp;
    update({ sectionOrder: order });
  };

  const saveToFile = () => {
    if (!data) return;
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "resume-data.json"; a.click();
    URL.revokeObjectURL(url);
    setSaved(true);
  };

  const loadFromFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target?.result as string);
        if (!parsed.sectionOrder) parsed.sectionOrder = DEFAULT_SECTION_ORDER;
        sessionStorage.setItem("resumeData", JSON.stringify(parsed));
        setData(parsed);
      } catch { alert("Invalid JSON file"); }
    };
    reader.readAsText(file);
  };

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center gap-3 text-gray-500">
          <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          Loading your resume...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top bar */}
      <header className="sticky top-0 z-20 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-screen-xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => router.push("/")} className="btn-secondary py-1.5 text-xs">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Upload New
            </button>
            <div className="h-4 w-px bg-gray-200" />
            <span className="text-sm font-semibold text-gray-900">Resume Editor</span>
            {saved && <span className="text-xs text-green-600 font-medium">Saved!</span>}
          </div>
          <div className="flex items-center gap-2">
            {/* Per-section alignment buttons — only shown when on a content section tab */}
            {TAB_TO_SECTION[activeTab] && (() => {
              const sectionKey = TAB_TO_SECTION[activeTab]!;
              const currentAlign = data.sectionAlignments?.[sectionKey] ?? "left";
              return (
                <div className="flex items-center bg-gray-100 rounded-lg p-0.5 gap-0.5" title={`Align ${SECTION_LABELS[sectionKey]}`}>
                  {(["left", "center", "right", "justify"] as TextAlign[]).map((a) => (
                    <button
                      key={a}
                      title={`${a.charAt(0).toUpperCase() + a.slice(1)} align`}
                      onClick={() => update({
                        sectionAlignments: { ...(data.sectionAlignments ?? {}), [sectionKey]: a },
                      })}
                      className={`p-1.5 rounded transition-all ${
                        currentAlign === a
                          ? "bg-white shadow-sm text-brand-600"
                          : "text-gray-500 hover:text-gray-700"
                      }`}
                    >
                      <AlignIcon type={a} />
                    </button>
                  ))}
                </div>
              );
            })()}
            <div className="h-4 w-px bg-gray-200" />
            <label className="btn-secondary py-1.5 text-xs cursor-pointer">
              Load JSON
              <input type="file" accept=".json" className="hidden" onChange={loadFromFile} />
            </label>
            <button onClick={saveToFile} className="btn-secondary py-1.5 text-xs">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Export JSON
            </button>
            <DownloadPDFButton data={data} />
            <button
              onClick={() => setShowPreview((p) => !p)}
              className={`btn-primary py-1.5 text-xs ${showPreview ? "bg-gray-700 hover:bg-gray-800" : ""}`}
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              {showPreview ? "Hide Preview" : "Preview Resume"}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-screen-xl mx-auto px-4 py-6">
        <div className={`flex gap-6 ${showPreview ? "flex-col lg:flex-row" : ""}`}>
          {/* Left panel */}
          <div className={showPreview ? "lg:w-1/2" : "w-full"}>
            {/* Tabs */}
            <div className="flex gap-1 flex-wrap mb-5 bg-white border border-gray-200 rounded-xl p-1.5 shadow-sm">
              {EDIT_TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all
                    ${activeTab === tab
                      ? tab === "Reorder"
                        ? "bg-amber-500 text-white shadow-sm"
                        : "bg-brand-600 text-white shadow-sm"
                      : "text-gray-600 hover:bg-gray-100"
                    }`}
                >
                  {tab === "Reorder" ? "⇅ Reorder" : tab}
                </button>
              ))}
            </div>

            {/* Active panel */}
            <div>
              {activeTab === "Personal Info" && (
                <PersonalInfoSection data={data.personalInfo} onChange={(personalInfo) => update({ personalInfo })} />
              )}
              {activeTab === "Summary" && (
                <SummarySection summary={data.summary} onChange={(summary) => update({ summary })} />
              )}
              {activeTab === "Work Experience" && (
                <WorkExperienceSection data={data.workExperience} onChange={(workExperience) => update({ workExperience })} />
              )}
              {activeTab === "Tools & Tech" && (
                <ToolsTechSection data={data.toolsAndTechnologies} onChange={(toolsAndTechnologies) => update({ toolsAndTechnologies })} />
              )}
              {activeTab === "Projects" && (
                <ProjectsSection data={data.projects} onChange={(projects) => update({ projects })} />
              )}
              {activeTab === "Education" && (
                <EducationSection data={data.education} onChange={(education) => update({ education })} />
              )}
              {activeTab === "Certificates" && (
                <CertificatesSection data={data.certificates} onChange={(certificates) => update({ certificates })} />
              )}

              {/* ── Reorder panel ── */}
              {activeTab === "Reorder" && (
                <div className="section-card">
                  <div className="section-header">
                    <h2 className="section-title">Reorder Sections</h2>
                    <span className="text-xs text-gray-400">Changes apply to both preview and downloaded PDF</span>
                  </div>
                  <div className="p-5 space-y-2">
                    {data.sectionOrder.map((key, i) => (
                      <div
                        key={key}
                        className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3"
                      >
                        <span className="w-6 h-6 rounded-full bg-brand-600 text-white text-xs flex items-center justify-center font-bold shrink-0">
                          {i + 1}
                        </span>
                        <span className="flex-1 text-sm font-medium text-gray-800">
                          {SECTION_LABELS[key]}
                        </span>
                        <div className="flex gap-1">
                          <button
                            disabled={i === 0}
                            onClick={() => moveSection(i, -1)}
                            className="btn-secondary py-1 px-2 disabled:opacity-30"
                            title="Move up"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                            </svg>
                          </button>
                          <button
                            disabled={i === data.sectionOrder.length - 1}
                            onClick={() => moveSection(i, 1)}
                            className="btn-secondary py-1 px-2 disabled:opacity-30"
                            title="Move down"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    ))}
                    <p className="text-xs text-gray-400 pt-1">
                      Use ↑ ↓ to move sections. The preview and PDF update instantly.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right panel — preview */}
          {showPreview && (
            <div className="lg:w-1/2">
              <div className="sticky top-20">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-gray-700">Live Preview</h3>
                  <span className="text-xs text-gray-400">
                    Red dashed line = approximate page 1 end
                  </span>
                </div>
                <div className="overflow-y-auto max-h-[calc(100vh-120px)] rounded-xl ring-1 ring-gray-200">
                  <ResumePreview data={data} />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
