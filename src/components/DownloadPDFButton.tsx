"use client";

import { PDFDownloadLink } from "@react-pdf/renderer";
import { ResumePDF } from "./ResumePDF";
import { ResumeData } from "@/types/resume";

export default function DownloadPDFButton({ data }: { data: ResumeData }) {
  const filename = `${(data.personalInfo.name || "Resume").replace(/\s+/g, "_")}_Resume.pdf`;

  return (
    <PDFDownloadLink document={<ResumePDF data={data} />} fileName={filename}>
      {({ loading, error }) => (
        <button
          className="btn-primary py-1.5 text-xs"
          disabled={loading}
          title={error ? String(error) : undefined}
        >
          {loading ? (
            <>
              <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Building PDF...
            </>
          ) : (
            <>
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download PDF
            </>
          )}
        </button>
      )}
    </PDFDownloadLink>
  );
}
