"use client";

import { useState } from "react";

interface Props {
  data: string[];
  onChange: (data: string[]) => void;
}

export default function CertificatesSection({ data, onChange }: Props) {
  const [input, setInput] = useState("");

  const add = () => {
    const trimmed = input.trim();
    if (trimmed && !data.includes(trimmed)) {
      onChange([...data, trimmed]);
    }
    setInput("");
  };

  const remove = (i: number) => onChange(data.filter((_, idx) => idx !== i));

  const update = (i: number, val: string) => {
    const next = [...data];
    next[i] = val;
    onChange(next);
  };

  return (
    <div className="section-card">
      <div className="section-header">
        <h2 className="section-title">Certificates</h2>
      </div>
      <div className="p-5 space-y-3">
        {data.map((cert, i) => (
          <div key={i} className="flex gap-2 items-center">
            <span className="text-yellow-500">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </span>
            <input
              className="input-field flex-1"
              value={cert}
              onChange={(e) => update(i, e.target.value)}
              placeholder="Certificate name..."
            />
            <button onClick={() => remove(i)} className="btn-danger py-2">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        ))}
        {data.length === 0 && (
          <p className="text-sm text-gray-400 text-center py-2">No certificates added yet.</p>
        )}
        <div className="flex gap-2 pt-1">
          <input
            type="text"
            className="input-field flex-1"
            placeholder="e.g. AWS Certified Cloud Practitioner"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && add()}
          />
          <button onClick={add} className="btn-primary px-4">+ Add</button>
        </div>
      </div>
    </div>
  );
}
