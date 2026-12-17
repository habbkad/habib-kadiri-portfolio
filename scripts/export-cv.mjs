// Exports resume/cv.html to public/cv.pdf with headless Chrome.
// Set CHROME_PATH if Chrome is installed somewhere else.
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const source = path.join(root, "resume", "cv.html");
const target = path.join(root, "public", "cv.pdf");
const candidates = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);
const chrome = candidates.find((candidate) => existsSync(candidate));
if (!chrome) throw new Error("Chrome not found. Set CHROME_PATH to a Chrome or Chromium binary.");

execFileSync(chrome, ["--headless=new", "--disable-gpu", "--no-pdf-header-footer", `--print-to-pdf=${target}`, `file://${source}`], { stdio: "inherit" });
console.log(`Exported ${path.relative(root, target)}`);
