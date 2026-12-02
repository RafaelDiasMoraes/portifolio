// Build an editable SVG from the portfolio's own design and gameplay stills.
// Rasterize the result to social-preview.png with an SVG renderer when updating it.
import { readFile, writeFile } from "node:fs/promises";
const assets = new URL("../assets/", import.meta.url);
const poster = async (name) =>
  `data:image/jpeg;base64,${(await readFile(new URL(`posters/${name}.jpg`, assets))).toString("base64")}`;
const [magic, farm, battle] = await Promise.all([
  poster("magic-puzzle-quest"),
  poster("cozy-farm"),
  poster("battle-game"),
]);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs>
  <radialGradient id="glow" cx="90%" cy="20%" r="80%"><stop stop-color="#26351b"/><stop offset="1" stop-color="#101310"/></radialGradient>
  <clipPath id="main"><rect x="626" y="96" width="518" height="292" rx="10"/></clipPath>
  <clipPath id="farm"><rect x="626" y="410" width="249" height="140" rx="8"/></clipPath>
  <clipPath id="battle"><rect x="895" y="410" width="249" height="140" rx="8"/></clipPath>
</defs>
<rect width="1200" height="630" fill="url(#glow)"/>
<g font-family="Arial, sans-serif">
  <text x="56" y="62" font-size="38" font-weight="700" letter-spacing="-3" fill="#f0f1e9">rm<tspan fill="#c5ef6a">·</tspan></text>
  <text x="1144" y="51" text-anchor="end" font-size="12" font-weight="700" letter-spacing="2.4" fill="#b4bca9">GAME DEVELOPMENT PORTFOLIO</text>
  <path d="M56 96H566" stroke="#384031"/>
  <text x="52" y="229" font-size="98" font-weight="600" letter-spacing="-5" fill="#f0f1e9">Rafael</text>
  <text x="52" y="330" font-family="Georgia, serif" font-size="106" font-style="italic" letter-spacing="-5" fill="#c5ef6a">Moraes.</text>
  <text x="56" y="388" font-size="28" fill="#f0f1e9">Unity Game Developer</text>
  <text x="56" y="427" font-size="18" fill="#acb39f">Gameplay · Multiplayer · Mobile</text>
  <rect x="56" y="461" width="72" height="32" rx="4" fill="#c5ef6a"/>
  <text x="92" y="482" text-anchor="middle" font-size="14" font-weight="700" fill="#17200d">Unity</text>
  <rect x="140" y="461" width="56" height="32" rx="4" fill="#20271b" stroke="#48513c"/>
  <text x="168" y="482" text-anchor="middle" font-size="14" fill="#e5eadb">C#</text>
  <text x="218" y="482" font-size="14" fill="#acb39f">7+ years of professional experience</text>
  <image href="${magic}" x="626" y="96" width="518" height="292" preserveAspectRatio="xMidYMid slice" clip-path="url(#main)"/>
  <rect x="626" y="96" width="518" height="292" rx="10" fill="none" stroke="#58634b"/>
  <image href="${farm}" x="626" y="410" width="249" height="140" preserveAspectRatio="xMidYMid slice" clip-path="url(#farm)"/>
  <rect x="626" y="410" width="249" height="140" rx="8" fill="none" stroke="#58634b"/>
  <image href="${battle}" x="895" y="410" width="249" height="140" preserveAspectRatio="xMidYMid slice" clip-path="url(#battle)"/>
  <rect x="895" y="410" width="249" height="140" rx="8" fill="none" stroke="#58634b"/>
  <path d="M56 568H1144" stroke="#384031"/>
  <text x="56" y="604" font-size="16" fill="#b4bca9">rafaeldiasmoraes.github.io/portifolio</text>
  <text x="1144" y="604" text-anchor="end" font-size="12" font-weight="700" letter-spacing="2" fill="#c5ef6a">SELECTED WORK &amp; EXPERIENCE</text>
</g>
</svg>`;
await writeFile(new URL("social-preview.svg", assets), svg);
console.log("Created assets/social-preview.svg (1200 × 630).");
