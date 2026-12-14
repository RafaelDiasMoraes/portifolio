import { readFile, access, stat } from "node:fs/promises";
const root = new URL("../", import.meta.url);
const app = await readFile(new URL("app.js", root), "utf8");
const ids = [...app.matchAll(/id: ["']([^"']+)["']/g)].map((match) => match[1]);
for (const id of ids) {
  for (const asset of [`assets/videos/${id}.mp4`, `assets/posters/${id}.jpg`]) {
    await access(new URL(asset, root));
    if ((await stat(new URL(asset, root))).size === 0)
      throw new Error(`Empty asset: ${asset}`);
  }
}
if (ids.length !== 8 || new Set(ids).size !== ids.length)
  throw new Error("Expected eight distinct projects");
for (const page of ["index.html", "resume.html"]) {
  const html = await readFile(new URL(page, root), "utf8");
  for (const [, target] of html.matchAll(/(?:href|src)="([^"#]+)"/g)) {
    if (!/^(https?:|mailto:)/.test(target)) await access(new URL(target, root));
  }
}
console.log(
  "Verified eight project video/poster pairs, and links on both pages.",
);
