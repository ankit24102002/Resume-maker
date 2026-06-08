# AI Resume Maker

An AI-powered resume builder that parses your existing PDF resume, lets you edit every section in a clean UI, and exports a polished PDF — all in the browser.

## Features

- **AI parsing** — upload a PDF and Claude (or Ollama locally) extracts your resume data into structured JSON
- **Live preview** — every edit is reflected instantly in the HTML preview panel
- **Section editor** — edit Personal Info, Summary, Work Experience, Projects, Education, Certificates, and Tools & Technologies
- **Drag-to-reorder sections** — arrange sections in any order
- **Per-section text alignment** — left / center / right / justify per section
- **Rich-text bold** — wrap text in `**double asterisks**` to render bold in both preview and PDF
- **One-click PDF download** — generates a real PDF entirely in the browser via `@react-pdf/renderer`
- **Demo mode** — load a hardcoded sample resume without uploading anything

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| AI (cloud) | Anthropic Claude (`claude-haiku`) |
| AI (local) | Ollama (`llama3.2`) |
| PDF export | `@react-pdf/renderer` |
| PDF parsing | `pdf-parse` (via child process) |

## Getting Started

### Prerequisites

- Node.js 18+
- An [Anthropic API key](https://console.anthropic.com/) **or** [Ollama](https://ollama.com/) running locally with `llama3.2` pulled

### Installation

```bash
git clone https://github.com/ankit24102002/Resume-maker.git
cd Resume-maker
npm install
```

### Environment setup

```bash
cp .env.local.example .env.local
# Edit .env.local and add your Anthropic API key
```

```env
ANTHROPIC_API_KEY=your_anthropic_api_key_here
```

> If `ANTHROPIC_API_KEY` is not set the API route falls back to Ollama at `localhost:11434`. The first local run can take 3–5 minutes on CPU.

### Run

```bash
npm run dev      # Development server
npm run build    # Production build
npm run start    # Serve production build
```

Open [http://localhost:3000](http://localhost:3000).

## Usage

1. **Upload** your existing resume PDF (or click **Load Demo**).
2. Wait for AI analysis (~5 seconds with Claude, longer with Ollama).
3. **Edit** any section in the left panel — changes appear live in the preview.
4. Drag sections to reorder them; use the alignment buttons per section.
5. Click **Download PDF** to get a polished PDF.

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Upload / landing page
│   ├── editor/page.tsx       # Editor + preview page
│   ├── api/analyze/route.ts  # AI analysis endpoint
│   └── globals.css           # Tailwind base styles & component classes
├── components/
│   ├── ResumePreview.tsx     # Live HTML preview
│   ├── ResumePDF.tsx         # @react-pdf PDF renderer
│   ├── DownloadPDFButton.tsx # PDF download trigger
│   └── sections/             # Per-section editor components
├── lib/
│   ├── richText.ts           # **bold** marker parser (shared by both renderers)
│   └── demoData.ts           # Hardcoded demo resume
├── types/
│   └── resume.ts             # ResumeData type definitions
pdf-worker.js                 # CJS child-process script for pdf-parse
```

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `ANTHROPIC_API_KEY` | Optional* | Anthropic API key for Claude-based parsing |

*If omitted, the app falls back to a local Ollama instance.

## License

MIT
