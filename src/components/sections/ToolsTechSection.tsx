"use client";

import { useState } from "react";
import { ToolsAndTechnologies } from "@/types/resume";

interface Props {
  data: ToolsAndTechnologies;
  onChange: (data: ToolsAndTechnologies) => void;
}

const CATEGORY_COLORS: Record<string, string> = {
  Languages: "bg-purple-50 text-purple-700 border-purple-100",
  Backend: "bg-blue-50 text-blue-700 border-blue-100",
  Frontend: "bg-cyan-50 text-cyan-700 border-cyan-100",
  Databases: "bg-green-50 text-green-700 border-green-100",
  "Cloud & DevOps": "bg-orange-50 text-orange-700 border-orange-100",
  Core: "bg-gray-100 text-gray-700 border-gray-200",
  Tools: "bg-yellow-50 text-yellow-700 border-yellow-100",
  "AI & ML": "bg-pink-50 text-pink-700 border-pink-100",
};

function CategoryBlock({
  category,
  skills,
  color,
  onUpdate,
  onDeleteCategory,
}: {
  category: string;
  skills: string[];
  color: string;
  onUpdate: (skills: string[]) => void;
  onDeleteCategory: () => void;
}) {
  const [inputVal, setInputVal] = useState("");

  const addSkill = () => {
    const trimmed = inputVal.trim();
    if (trimmed && !skills.includes(trimmed)) {
      onUpdate([...skills, trimmed]);
    }
    setInputVal("");
  };

  const removeSkill = (skill: string) => onUpdate(skills.filter((s) => s !== skill));

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">{category}</span>
        <button onClick={onDeleteCategory} className="text-xs text-red-400 hover:text-red-600">Remove category</button>
      </div>
      <div className="flex flex-wrap gap-2 mb-3 min-h-[28px]">
        {skills.map((skill) => (
          <span key={skill} className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium border ${color}`}>
            {skill}
            <button
              onClick={() => removeSkill(skill)}
              className="ml-0.5 hover:opacity-70 transition-opacity"
              title="Remove skill"
            >
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </span>
        ))}
        {skills.length === 0 && <p className="text-xs text-gray-400">No skills added</p>}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          className="input-field flex-1 text-xs py-1.5"
          placeholder="Add skill..."
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addSkill()}
        />
        <button onClick={addSkill} className="btn-secondary text-xs py-1.5 px-3">Add</button>
      </div>
    </div>
  );
}

export default function ToolsTechSection({ data, onChange }: Props) {
  const [newCategory, setNewCategory] = useState("");

  const updateCategory = (cat: string, skills: string[]) =>
    onChange({ ...data, [cat]: skills });

  const deleteCategory = (cat: string) => {
    const next = { ...data };
    delete next[cat];
    onChange(next);
  };

  const addCategory = () => {
    const trimmed = newCategory.trim();
    if (trimmed && !(trimmed in data)) {
      onChange({ ...data, [trimmed]: [] });
    }
    setNewCategory("");
  };

  return (
    <div className="section-card">
      <div className="section-header">
        <h2 className="section-title">Tools &amp; Technologies</h2>
      </div>
      <div className="p-5 space-y-3">
        {Object.entries(data).map(([cat, skills]) => (
          <CategoryBlock
            key={cat}
            category={cat}
            skills={skills}
            color={CATEGORY_COLORS[cat] ?? "bg-gray-50 text-gray-700 border-gray-200"}
            onUpdate={(s) => updateCategory(cat, s)}
            onDeleteCategory={() => deleteCategory(cat)}
          />
        ))}
        <div className="flex gap-2 pt-1">
          <input
            type="text"
            className="input-field flex-1 text-sm"
            placeholder="New category name (e.g. Testing)..."
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addCategory()}
          />
          <button onClick={addCategory} className="btn-primary text-xs px-4">
            + Category
          </button>
        </div>
      </div>
    </div>
  );
}
