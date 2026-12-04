import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const files = readdirSync(ROOT).filter((f) => f.endsWith(".html") && f !== "mobile-test.html" && f !== "contact-sheet.html");
let problems = 0;

for (const file of files) {
  const html = readFileSync(join(ROOT, file), "utf8");
  const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (!ref || ref.startsWith("#") || ref.startsWith("http") || ref.startsWith("mailto:") || ref.startsWith("tel:") || ref.startsWith("data:")) continue;
    const clean = ref.split("#")[0].split("?")[0];
    if (!clean) continue;
    if (!existsSync(join(ROOT, clean))) {
      console.log("MISSING", file, "->", ref);
      problems++;
    }
  }
  const ids = [...html.matchAll(/id="([^"]+)"/g)].map((m) => m[1]);
  const anchors = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
  for (const a of anchors) {
    if (!ids.includes(a)) {
      console.log("BAD ANCHOR", file, "->", a);
      problems++;
    }
  }
  if (!/<html lang="ru"/.test(html)) { console.log("NO LANG", file); problems++; }
  if (!/<meta name="description"/.test(html)) { console.log("NO DESC", file); problems++; }
}
console.log("checked", files.length, "pages; problems:", problems);
