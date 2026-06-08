"use client";

import { useState } from "react";
import { Project } from "@/types/resume";
import { v4 as uuid } from "uuid";
import BoldTextarea from "@/components/ui/BoldTextarea";

interface Props {
  data: Project[];
  onChange: (data: Project[]) => void;
}

function ProjectCard({
  proj,
  index,
  total,
  onUpdate,
  onRemove,
  onMove,
}: {
  proj: Project;
  index: number;
  total: number;
  onUpdate: (p: Project) => void;
  onRemove: () => void;
  onMove: (dir: -1 | 1) => void;
}) {
  const [open, setOpen] = useState(true);
  const [techInput, setTechInput] = useState("");

  const addTech = () => {
    const t = techInput.trim();
    if (t && !proj.technologies.includes(t)) {
      onUpdate({ ...proj, technologies: [...proj.technologies, t] });
    }
    setTechInput("");
  };

  const removeTech = (t: string) =>
    onUpdate({ ...proj, technologies: proj.technologies.filter((x) => x !== t) });

  const updateBullet = (i: number, val: string) => {
    const b = [...proj.bullets];
    b[i] = val;
    onUpdate({ ...proj, bullets: b });
  };

  const removeBullet = (i: number) =>
    onUpdate({ ...proj, bullets: proj.bullets.filter((_, idx) => idx !== i) });

  const addBullet = () => onUpdate({ ...proj, bullets: [...proj.bullets, ""] });

  return (
    <div className="rounded-xl border border-gray-200 bg-gray-50">
      <div className="flex items-center gap-3 px-4 py-3 cursor-pointer" onClick={() => setOpen((o) => !o)}>
        <div className="flex-1">
          <p className="font-semibold text-sm text-gray-900">{proj.name || "Project Name"}</p>
          <p className="text-xs text-gray-500 truncate">{proj.technologies.join(", ") || "No technologies"}</p>
        </div>
        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
          <button disabled={index === 0} onClick={() => onMove(-1)} className="btn-secondary py-1 px-2 disabled:opacity-30">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
            </svg>
          </button>
          <button disabled={index === total - 1} onClick={() => onMove(1)} className="btn-secondary py-1 px-2 disabled:opacity-30">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <button onClick={onRemove} className="btn-danger">Remove</button>
          <svg className={`w-4 h-4 text-gray-400 transition-transform ${open ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {open && (
        <div className="px-4 pb-4 space-y-4 border-t border-gray-200 pt-3">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Project Name</label>
            <input
              className="input-field"
              value={proj.name}
              onChange={(e) => onUpdate({ ...proj, name: e.target.value })}
              placeholder="SmartDocs AI"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-500 mb-2">Technologies</label>
            <div className="flex flex-wrap gap-2 mb-2">
              {proj.technologies.map((t) => (
                <span key={t} className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 border border-brand-100">
                  {t}
                  <button onClick={() => removeTech(t)} className="hover:opacity-70">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                className="input-field flex-1 text-xs py-1.5"
                placeholder="Add technology..."
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addTech()}
              />
              <button onClick={addTech} className="btn-secondary text-xs py-1.5 px-3">Add</button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-500 mb-2">Bullet Points</label>
            <div className="space-y-3">
              {proj.bullets.map((b, i) => (
                <div key={i} className="flex gap-2 items-start">
                  <span className="mt-8 text-brand-400 font-bold text-xs">•</span>
                  <div className="flex-1">
                    <BoldTextarea
                      value={b}
                      onChange={(val) => updateBullet(i, val)}
                      placeholder="Describe what you built..."
                      rows={2}
                    />
                  </div>
                  <button onClick={() => removeBullet(i)} className="btn-danger mt-8">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
              <button onClick={addBullet} className="btn-secondary text-xs py-1.5 px-3">+ Add bullet</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProjectsSection({ data, onChange }: Props) {
  const addNew = () =>
    onChange([
      { id: uuid(), name: "", technologies: [], bullets: [""] },
      ...data,
    ]);

  const update = (id: string, p: Project) =>
    onChange(data.map((x) => (x.id === id ? p : x)));

  const remove = (id: string) => onChange(data.filter((x) => x.id !== id));

  const move = (i: number, dir: -1 | 1) => {
    const next = [...data];
    const tmp = next[i];
    next[i] = next[i + dir];
    next[i + dir] = tmp;
    onChange(next);
  };

  return (
    <div className="section-card">
      <div className="section-header">
        <h2 className="section-title">Projects</h2>
        <button onClick={addNew} className="btn-primary py-1.5 text-xs">+ Add Project</button>
      </div>
      <div className="p-5 space-y-3">
        {data.length === 0 && <p className="text-sm text-gray-400 text-center py-4">No projects added yet.</p>}
        {data.map((p, i) => (
          <ProjectCard
            key={p.id}
            proj={p}
            index={i}
            total={data.length}
            onUpdate={(updated) => update(p.id, updated)}
            onRemove={() => remove(p.id)}
            onMove={(dir) => move(i, dir)}
          />
        ))}
      </div>
    </div>
  );
}
