import { cp, mkdir, rm, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
const output = new URL("../dist/", import.meta.url);
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const file of ["index.html", "styles.css", "app.js", ".nojekyll"]) {
  await cp(new URL(`../${file}`, import.meta.url), new URL(file, output));
}
// Refresh script and stylesheet caches whenever their contents change.
const htmlPath = new URL("index.html", output);
let html = await readFile(htmlPath, "utf8");
for (const file of ["styles.css", "app.js"]) {
  const contents = await readFile(new URL(file, output));
  const version = createHash("sha256").update(contents).digest("hex").slice(0, 12);
  html = html.replace(`"${file}"`, `"${file}?v=${version}"`);
}
await writeFile(htmlPath, html);
for (const directory of ["posters", "videos"]) {
  await cp(
    new URL(`../assets/${directory}`, import.meta.url),
    new URL(`assets/${directory}`, output),
    { recursive: true },
  );
}
for (const file of ["favicon.svg", "Rafael-Moraes-Resume.pdf"]) {
  await cp(
    new URL(`../assets/${file}`, import.meta.url),
    new URL(`assets/${file}`, output),
  );
}
console.log("Static GitHub Pages site built in dist/");
