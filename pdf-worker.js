"use strict";
// Pure CommonJS file — never imported by TypeScript, never touched by webpack.
// Called as a child process by the API route; reads PDF bytes from stdin, writes
// extracted text to stdout.
const pdfParse = require("pdf-parse");
const chunks = [];
process.stdin.on("data", (c) => chunks.push(c));
process.stdin.on("end", () => {
  pdfParse(Buffer.concat(chunks))
    .then((d) => {
      process.stdout.write(d.text);
      process.exit(0);
    })
    .catch((e) => {
      process.stderr.write(String(e && e.message ? e.message : e));
      process.exit(1);
    });
});
