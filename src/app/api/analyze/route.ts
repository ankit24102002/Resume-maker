export const dynamic = "force-dynamic";
export const maxDuration = 600; // allow up to 10 min for slow local Ollama on CPU

import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { spawnSync } from "child_process";
import path from "path";

const OLLAMA_HOST = process.env.OLLAMA_HOST ?? "http://localhost:11434";
const OLLAMA_MODEL = process.env.OLLAMA_MODEL ?? "llama3.2";

const EXTRACTION_PROMPT = `Extract all information from this resume and return ONLY valid JSON (no markdown, no explanation) with exactly this structure:

{
  "personalInfo": {
    "name": "",
    "email": "",
    "phone": "",
    "location": "",
    "linkedin": "",
    "github": ""
  },
  "summary": "",
  "workExperience": [
    {
      "id": "exp-1",
      "company": "",
      "position": "",
      "startDate": "",
      "endDate": "",
      "bullets": ["bullet 1", "bullet 2"]
    }
  ],
  "toolsAndTechnologies": {
    "Languages": [],
    "Backend": [],
    "Frontend": [],
    "Databases": [],
    "Cloud & DevOps": [],
    "Core": [],
    "Tools": [],
    "AI & ML": []
  },
  "projects": [
    {
      "id": "proj-1",
      "name": "",
      "technologies": [],
      "bullets": ["bullet 1"]
    }
  ],
  "education": [
    {
      "id": "edu-1",
      "institution": "",
      "degree": "",
      "field": "",
      "startDate": "",
      "endDate": "",
      "gpa": ""
    }
  ],
  "certificates": ["cert 1"]
}

Rules:
- Split comma-separated skills into individual array items
- Keep bullet points as complete sentences
- Extract ALL content faithfully
- If a field is missing use empty string or empty array
- Add extra keys to toolsAndTechnologies for any other categories found
- Return ONLY the JSON`;

function extractPDFText(buffer: Buffer): string {
  // Spawn a separate Node.js process running pdf-worker.js (pure CommonJS, outside webpack).
  // PDF bytes go in via stdin; extracted plain text comes back via stdout.
  // This is the only reliable escape hatch — webpack can't intercept a child process.
  const worker = path.join(process.cwd(), "pdf-worker.js");
  const result = spawnSync(process.execPath, [worker], {
    input: buffer,
    timeout: 30_000,
    maxBuffer: 10 * 1024 * 1024,
  });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(`PDF extraction failed: ${result.stderr?.toString() || "unknown error"}`);
  }
  return result.stdout
    .toString("utf8")
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function parseJSON(raw: string): unknown {
  const match = raw.match(/\{[\s\S]*\}/);
  return JSON.parse(match ? match[0] : raw);
}

function getAnthropicClient(): Anthropic | null {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey || apiKey === "your_anthropic_api_key_here") return null;
  return new Anthropic({ apiKey });
}

async function analyzeWithAnthropic(base64: string, client: Anthropic): Promise<unknown> {
  const message = await client.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 4096,
    messages: [
      {
        role: "user",
        content: [
          {
            type: "document",
            source: { type: "base64", media_type: "application/pdf", data: base64 },
          } as never,
          { type: "text", text: EXTRACTION_PROMPT },
        ],
      },
    ],
  });
  const raw = message.content[0].type === "text" ? message.content[0].text : "";
  return parseJSON(raw);
}

async function analyzeWithOllama(pdfText: string): Promise<unknown> {
  const res = await fetch(`${OLLAMA_HOST}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: OLLAMA_MODEL,
      messages: [
        {
          role: "user",
          // Trim to ~5 000 chars so the prompt fits comfortably in the context window
          content: `${EXTRACTION_PROMPT}\n\nResume text:\n${pdfText.slice(0, 5000)}`,
        },
      ],
      stream: false,
      format: "json",
      options: {
        temperature: 0,      // greedy decoding — faster and more deterministic
        num_predict: 4096,   // cap output tokens so it doesn't run forever
        num_ctx: 8192,       // context window large enough for the full resume
      },
    }),
    signal: AbortSignal.timeout(600_000), // 10 minutes — llama3.2 on CPU can be slow
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Ollama responded ${res.status}: ${body}`);
  }

  const json = await res.json();
  const content: string = json.message?.content ?? "";
  return parseJSON(content);
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    if (file.type !== "application/pdf")
      return NextResponse.json({ error: "Only PDF files are supported" }, { status: 400 });

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const base64 = buffer.toString("base64");

    // 1 — Try Anthropic
    const anthropic = getAnthropicClient();
    if (anthropic) {
      try {
        const data = await analyzeWithAnthropic(base64, anthropic);
        return NextResponse.json({ data, source: "anthropic" });
      } catch (err) {
        console.warn("[analyze] Anthropic failed, falling back to Ollama:", err);
      }
    }

    // 2 — Fallback: Ollama (extract PDF text first)
    try {
      const pdfText = extractPDFText(buffer);
      const data = await analyzeWithOllama(pdfText);
      return NextResponse.json({ data, source: "ollama" });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      return NextResponse.json(
        {
          error: `Resume analysis failed.\n\n• Anthropic: no credits (add at console.anthropic.com/settings/billing)\n• Ollama: ${msg}\n\nTo use Ollama locally: install it from ollama.com, then run: ollama pull ${OLLAMA_MODEL}`,
        },
        { status: 503 }
      );
    }
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Unknown error" },
      { status: 500 }
    );
  }
}
