"use client";

import { useRef } from "react";

interface Props {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
  className?: string;
}

export default function BoldTextarea({ value, onChange, placeholder, rows = 2, className }: Props) {
  const ref = useRef<HTMLTextAreaElement>(null);

  const applyBold = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = ref.current;
    if (!el) return;
    const { selectionStart: s, selectionEnd: e2 } = el;
    const selected = value.slice(s, e2);

    // Toggle: if already wrapped in **, unwrap; otherwise wrap
    if (selected.startsWith("**") && selected.endsWith("**") && selected.length > 4) {
      const inner = selected.slice(2, -2);
      const next = value.slice(0, s) + inner + value.slice(e2);
      onChange(next);
      requestAnimationFrame(() => { el.focus(); el.setSelectionRange(s, s + inner.length); });
    } else if (selected.length > 0) {
      const next = value.slice(0, s) + `**${selected}**` + value.slice(e2);
      onChange(next);
      requestAnimationFrame(() => { el.focus(); el.setSelectionRange(s + 2, e2 + 2); });
    } else {
      // Nothing selected — insert **|** and place cursor inside
      const next = value.slice(0, s) + "****" + value.slice(s);
      onChange(next);
      requestAnimationFrame(() => { el.focus(); el.setSelectionRange(s + 2, s + 2); });
    }
  };

  return (
    <div className="group relative">
      <div className="flex items-center gap-1 mb-1">
        <button
          onMouseDown={applyBold}
          title="Bold selected text (Ctrl+B shortcut: select text then click)"
          className="inline-flex items-center justify-center w-6 h-6 rounded text-xs font-bold border border-gray-200 bg-white text-gray-700 hover:bg-gray-100 hover:border-gray-300 transition-all"
        >
          B
        </button>
        <span className="text-[10px] text-gray-400">Select text then click B to bold</span>
      </div>
      <textarea
        ref={ref}
        className={`textarea-field ${className ?? ""}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        onKeyDown={(e) => {
          if ((e.ctrlKey || e.metaKey) && e.key === "b") {
            e.preventDefault();
            applyBold(e as unknown as React.MouseEvent);
          }
        }}
      />
    </div>
  );
}
