import { cp, mkdir, rm } from "node:fs/promises";
const output = new URL("../dist/", import.meta.url);
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const file of ["index.html", "styles.css", "app.js", ".nojekyll"]) {
  await cp(new URL(`../${file}`, import.meta.url), new URL(file, output));
}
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
