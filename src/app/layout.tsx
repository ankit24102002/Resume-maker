import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Resume Maker — AI Powered",
  description: "Upload your resume, edit sections, and export a polished template",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
