"use client";

import { PersonalInfo } from "@/types/resume";

interface Props {
  data: PersonalInfo;
  onChange: (data: PersonalInfo) => void;
}

const fields: { key: keyof PersonalInfo; label: string; placeholder: string }[] = [
  { key: "name", label: "Full Name", placeholder: "Ankit Singla" },
  { key: "email", label: "Email", placeholder: "you@example.com" },
  { key: "phone", label: "Phone", placeholder: "+91 XXXXX XXXXX" },
  { key: "location", label: "Location", placeholder: "Gurgaon, India" },
  { key: "linkedin", label: "LinkedIn Username", placeholder: "ankitsingla (username only)" },
  { key: "github", label: "GitHub Username", placeholder: "ankit24102002 (username only)" },
];

export default function PersonalInfoSection({ data, onChange }: Props) {
  const set = (key: keyof PersonalInfo, value: string) =>
    onChange({ ...data, [key]: value });

  return (
    <div className="section-card">
      <div className="section-header">
        <h2 className="section-title">Personal Information</h2>
      </div>
      <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {fields.map(({ key, label, placeholder }) => (
          <div key={key}>
            <label className="block text-xs font-medium text-gray-500 mb-1">{label}</label>
            <input
              type="text"
              className="input-field"
              placeholder={placeholder}
              value={data[key] ?? ""}
              onChange={(e) => set(key, e.target.value)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
