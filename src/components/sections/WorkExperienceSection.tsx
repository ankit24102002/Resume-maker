"use client";

import { useState } from "react";
import { WorkExperience } from "@/types/resume";
import { v4 as uuid } from "uuid";
import BoldTextarea from "@/components/ui/BoldTextarea";

interface Props {
  data: WorkExperience[];
  onChange: (data: WorkExperience[]) => void;
}

function BulletEditor({
  bullets,
  onChange,
}: {
  bullets: string[];
  onChange: (b: string[]) => void;
}) {
  const update = (i: number, val: string) => {
    const next = [...bullets];
    next[i] = val;
    onChange(next);
  };
  const remove = (i: number) => onChange(bullets.filter((_, idx) => idx !== i));
  const add = () => onChange([...bullets, ""]);

  return (
    <div className="space-y-3">
      {bullets.map((b, i) => (
        <div key={i} className="flex gap-2 items-start">
          <span className="mt-8 text-brand-400 font-bold text-xs">•</span>
          <div className="flex-1">
            <BoldTextarea
              value={b}
              onChange={(val) => update(i, val)}
              placeholder="Describe your achievement..."
              rows={2}
            />
          </div>
          <button onClick={() => remove(i)} className="btn-danger mt-8">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      ))}
      <button onClick={add} className="btn-secondary text-xs py-1.5 px-3">
        + Add bullet
      </button>
    </div>
  );
}

function ExperienceCard({
  exp,
  index,
  total,
  onUpdate,
  onRemove,
  onMove,
}: {
  exp: WorkExperience;
  index: number;
  total: number;
  onUpdate: (e: WorkExperience) => void;
  onRemove: () => void;
  onMove: (dir: -1 | 1) => void;
}) {
  const [open, setOpen] = useState(true);
  const set = (key: keyof WorkExperience, val: string) => onUpdate({ ...exp, [key]: val });

  return (
    <div className="rounded-xl border border-gray-200 bg-gray-50">
      <div
        className="flex items-center gap-3 px-4 py-3 cursor-pointer"
        onClick={() => setOpen((o) => !o)}
      >
        <div className="flex-1">
          <p className="font-semibold text-sm text-gray-900">{exp.position || "Position"}</p>
          <p className="text-xs text-gray-500">{exp.company || "Company"} · {exp.startDate} – {exp.endDate}</p>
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
          <svg
            className={`w-4 h-4 text-gray-400 transition-transform ${open ? "rotate-180" : ""}`}
            fill="none" viewBox="0 0 24 24" stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {open && (
        <div className="px-4 pb-4 space-y-3 border-t border-gray-200 pt-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Company</label>
              <input className="input-field" value={exp.company} onChange={(e) => set("company", e.target.value)} placeholder="Company Name" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Position</label>
              <input className="input-field" value={exp.position} onChange={(e) => set("position", e.target.value)} placeholder="Job Title" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Start Date</label>
              <input className="input-field" value={exp.startDate} onChange={(e) => set("startDate", e.target.value)} placeholder="Jan 2024" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">End Date</label>
              <input className="input-field" value={exp.endDate} onChange={(e) => set("endDate", e.target.value)} placeholder="Present" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-2">Bullet Points</label>
            <BulletEditor
              bullets={exp.bullets}
              onChange={(b) => onUpdate({ ...exp, bullets: b })}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default function WorkExperienceSection({ data, onChange }: Props) {
  const addNew = () =>
    onChange([
      {
        id: uuid(),
        company: "",
        position: "",
        startDate: "",
        endDate: "Present",
        bullets: [""],
      },
      ...data,
    ]);

  const update = (id: string, exp: WorkExperience) =>
    onChange(data.map((e) => (e.id === id ? exp : e)));

  const remove = (id: string) => onChange(data.filter((e) => e.id !== id));

  const move = (index: number, dir: -1 | 1) => {
    const next = [...data];
    const tmp = next[index];
    next[index] = next[index + dir];
    next[index + dir] = tmp;
    onChange(next);
  };

  return (
    <div className="section-card">
      <div className="section-header">
        <h2 className="section-title">Work Experience</h2>
        <button onClick={addNew} className="btn-primary py-1.5 text-xs">+ Add Experience</button>
      </div>
      <div className="p-5 space-y-3">
        {data.length === 0 && (
          <p className="text-sm text-gray-400 text-center py-4">No work experience added yet.</p>
        )}
        {data.map((exp, i) => (
          <ExperienceCard
            key={exp.id}
            exp={exp}
            index={i}
            total={data.length}
            onUpdate={(e) => update(exp.id, e)}
            onRemove={() => remove(exp.id)}
            onMove={(dir) => move(i, dir)}
          />
        ))}
      </div>
    </div>
  );
}
