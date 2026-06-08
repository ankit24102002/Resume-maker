"use client";

import BoldTextarea from "@/components/ui/BoldTextarea";

interface Props {
  summary: string;
  onChange: (value: string) => void;
}

export default function SummarySection({ summary, onChange }: Props) {
  return (
    <div className="section-card">
      <div className="section-header">
        <h2 className="section-title">Professional Summary</h2>
        <span className="text-xs text-gray-400">{summary.length} chars</span>
      </div>
      <div className="p-5">
        <BoldTextarea
          value={summary}
          onChange={onChange}
          placeholder="Results-driven Full-Stack Developer with..."
          rows={5}
          className="min-h-[120px]"
        />
      </div>
    </div>
  );
}
