// Copies every image the site uses from the original WordPress uploads folder
// into public/media/ so the new site serves its own copies.
// Runs in GitHub Actions before `next build`. Existing files are skipped,
// so once the images are committed to the repo this becomes a no-op.
import fs from "node:fs";
import path from "node:path";

const SOURCE = process.env.MEDIA_SOURCE || "https://infrastrategypartners.com/wp-content/uploads";
const OUT = path.join(process.cwd(), "public", "media");
const DIRS = ["content", "app", "components", "lib"];
const RE = /\b(20\d\d\/\d\d\/[^\s|"'`)]+\.(?:png|jpe?g|webp|avif|gif|svg))/gi;

const found = new Set();
const walk = (dir) => {
  if (!fs.existsSync(dir)) return;
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (/\.(md|json|tsx?|mjs)$/.test(f)) for (const m of fs.readFileSync(p, "utf8").matchAll(RE)) found.add(m[1]);
  }
};
DIRS.forEach(walk);

let ok = 0, skipped = 0, failed = [];
for (const rel of found) {
  const dest = path.join(OUT, rel);
  if (fs.existsSync(dest) && fs.statSync(dest).size > 0) { skipped++; continue; }
  try {
    const res = await fetch(`${SOURCE}/${rel}`, { headers: { "User-Agent": "site-build" } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
    ok++;
  } catch (e) {
    failed.push(`${rel} (${e.message})`);
  }
}
console.log(`media: ${found.size} referenced, ${ok} downloaded, ${skipped} already present, ${failed.length} failed`);
if (failed.length) console.log("failed:\n  " + failed.join("\n  "));
