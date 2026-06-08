// Shared utility — parses **bold** markers into segments used by both
// the HTML preview and the @react-pdf/renderer PDF component.

export type Segment = { text: string; bold: boolean };

export function parseSegments(raw: string): Segment[] {
  const parts = raw.split(/(\*\*[^*]+\*\*)/g);
  return parts
    .filter((p) => p.length > 0)
    .map((p) =>
      p.startsWith("**") && p.endsWith("**")
        ? { text: p.slice(2, -2), bold: true }
        : { text: p, bold: false }
    );
}

// Returns true if the string contains any **bold** markers
export function hasMarkup(text: string) {
  return /\*\*[^*]+\*\*/.test(text);
}
