"use client";

import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { ResumeData } from "@/types/resume";
import { DEMO_RESUME } from "@/lib/demoData";

export default function HomePage() {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState("Analyzing your resume...");
  const [error, setError] = useState("");

  const handleFile = (f: File) => {
    if (f.type !== "application/pdf") {
      setError("Please upload a PDF file.");
      return;
    }
    setFile(f);
    setError("");
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  }, []);

  const analyze = async () => {
    if (!file) return;
    setLoading(true);
    setLoadingMsg("Extracting text from PDF...");
    setError("");

    // After 4 s with no response, switch message to warn about Ollama being slow
    const slowTimer = setTimeout(() => {
      setLoadingMsg("Running Ollama locally — this can take 3–5 min on CPU. Please wait...");
    }, 4000);

    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/analyze", { method: "POST", body: form });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Analysis failed");
      sessionStorage.setItem("resumeData", JSON.stringify(json.data as ResumeData));
      router.push("/editor");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      clearTimeout(slowTimer);
      setLoading(false);
    }
  };

  const loadDemo = () => {
    sessionStorage.setItem("resumeData", JSON.stringify(DEMO_RESUME));
    router.push("/editor");
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-16">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-600 shadow-lg mb-4">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Resume Maker</h1>
          <p className="mt-2 text-gray-500 text-sm">Upload your resume PDF — AI will extract every section so you can edit and enhance it</p>
        </div>

        {/* Quick load banner */}
        <div className="mb-5 rounded-xl border border-brand-100 bg-brand-50 px-4 py-3 flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-brand-800">Ankit&apos;s Resume ready to edit</p>
            <p className="text-xs text-brand-600 mt-0.5">Skip the upload — jump straight into your pre-loaded resume</p>
          </div>
          <button
            onClick={loadDemo}
            className="btn-primary py-2 text-xs whitespace-nowrap shrink-0"
          >
            Load My Resume
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 mb-5">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-xs text-gray-400">or analyze a different PDF</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* Drop zone */}
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          onClick={() => fileRef.current?.click()}
          className={`relative flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed p-10 cursor-pointer transition-all
            ${dragging ? "border-brand-500 bg-brand-50" : "border-gray-300 bg-white hover:border-brand-400 hover:bg-gray-50"}
            ${file ? "border-green-400 bg-green-50" : ""}`}
        >
          <input
            ref={fileRef}
            type="file"
            accept="application/pdf"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
          />

          {file ? (
            <>
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="text-center">
                <p className="font-semibold text-gray-900">{file.name}</p>
                <p className="text-sm text-gray-400">{(file.size / 1024).toFixed(1)} KB — click to change</p>
              </div>
            </>
          ) : (
            <>
              <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <div className="text-center">
                <p className="font-medium text-gray-700">Drop your resume PDF here</p>
                <p className="text-sm text-gray-400">or click to browse</p>
              </div>
            </>
          )}
        </div>

        {error && (
          <div className="mt-4 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <button
          onClick={analyze}
          disabled={!file || loading}
          className="btn-primary w-full justify-center mt-4 py-3 text-base"
        >
          {loading ? (
            <>
              <svg className="w-4 h-4 animate-spin shrink-0" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              {loadingMsg}
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Analyze & Edit Resume
            </>
          )}
        </button>

        <p className="text-center text-xs text-gray-400 mt-4">
          Requires Anthropic API credits · <a href="https://console.anthropic.com/settings/billing" target="_blank" rel="noreferrer" className="underline hover:text-gray-600">Add credits</a>
        </p>
      </div>
    </main>
  );
}
