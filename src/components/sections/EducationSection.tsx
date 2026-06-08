"use client";

import { Education } from "@/types/resume";
import { v4 as uuid } from "uuid";

interface Props {
  data: Education[];
  onChange: (data: Education[]) => void;
}

export default function EducationSection({ data, onChange }: Props) {
  const addNew = () =>
    onChange([
      ...data,
      { id: uuid(), institution: "", degree: "", field: "", startDate: "", endDate: "", gpa: "" },
    ]);

  const update = (id: string, key: keyof Education, val: string) =>
    onChange(data.map((e) => (e.id === id ? { ...e, [key]: val } : e)));

  const remove = (id: string) => onChange(data.filter((e) => e.id !== id));

  return (
    <div className="section-card">
      <div className="section-header">
        <h2 className="section-title">Education</h2>
        <button onClick={addNew} className="btn-primary py-1.5 text-xs">+ Add Education</button>
      </div>
      <div className="p-5 space-y-4">
        {data.length === 0 && <p className="text-sm text-gray-400 text-center py-4">No education added yet.</p>}
        {data.map((edu) => (
          <div key={edu.id} className="rounded-xl border border-gray-200 bg-gray-50 p-4 space-y-3">
            <div className="flex justify-between items-center">
              <p className="text-sm font-semibold text-gray-900">{edu.institution || "Institution"}</p>
              <button onClick={() => remove(edu.id)} className="btn-danger">Remove</button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Institution</label>
                <input className="input-field" value={edu.institution} onChange={(e) => update(edu.id, "institution", e.target.value)} placeholder="KR Mangalam University" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Degree</label>
                <input className="input-field" value={edu.degree} onChange={(e) => update(edu.id, "degree", e.target.value)} placeholder="B.Tech" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Field of Study</label>
                <input className="input-field" value={edu.field} onChange={(e) => update(edu.id, "field", e.target.value)} placeholder="Computer Science & Engineering" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">GPA / CGPA</label>
                <input className="input-field" value={edu.gpa} onChange={(e) => update(edu.id, "gpa", e.target.value)} placeholder="7.82" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Start Date</label>
                <input className="input-field" value={edu.startDate} onChange={(e) => update(edu.id, "startDate", e.target.value)} placeholder="Oct 2020" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">End Date</label>
                <input className="input-field" value={edu.endDate} onChange={(e) => update(edu.id, "endDate", e.target.value)} placeholder="Jul 2024" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
