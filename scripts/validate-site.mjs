import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const dist = "dist";
const problems = [];

const REQUIRED = [
  "index.html",
  "en/index.html",
  "ja/index.html",
  "assets/media/relay-vanguard/relay-vanguard-wordmark.webp",
  "assets/media/relay-vanguard/hero-ring.webp",
  "assets/media/relay-vanguard/emblem.webp",
  "assets/media/relay-vanguard/poster-2026-12-24-sat15.webp",
  "assets/media/relay-vanguard/practice-20261226-group1.webp",
  "assets/media/relay-vanguard/practice-20261226-group2.webp",
  "assets/media/relay-vanguard/practice-20261226-glove.webp",
  "assets/media/relay-vanguard/practice-20261226-seated.webp",
  "assets/media/relay-vanguard/logo-2026-12-06.webp",
  "assets/media/relay-vanguard/yt-rbc3-long.webp",
  "assets/media/relay-vanguard/yt-rbc3-final.webp",
  "assets/media/relay-vanguard/yt-rbc3-interview.webp",
  "assets/media/relay-vanguard/yt-rbc3-semi.webp",
  "assets/media/relay-vanguard/yt-rbc3-qualifier.webp",
  "favicon.png"
];

for (const file of REQUIRED) {
  if (!existsSync(join(dist, file))) problems.push(`missing: dist/${file}`);
}

if (existsSync(join(dist, "index.html"))) {
  const html = readFileSync(join(dist, "index.html"), "utf8");
  const expectations = [
    ["wordmark image", /relay-vanguard-wordmark\.webp/],
    ["hero heading", /class="rv-hero-title"/],
    ["roster", /rv-member/],
    ["staff strip", /rv-staff-people|rv-staff-list/],
    ["saturday 15:00 schedule", /매주 토 15:00 \(KST\)/],
    ["session window", /15:00 – 17:00/],
    ["latest poster", /poster-2026-12-24-sat15\.webp/],
    ["dec 26 practice photos", /practice-20261226-group1\.webp/],
    ["new official logo", /logo-2026-12-06\.webp/],
    ["RBC 3rd longform highlight", /cZ6hrw6kKjA/],
    ["RBC 3rd story order", /z76LHXLCxws[\s\S]*yF_YwcE91ug[\s\S]*Ziw6_sMxKs8[\s\S]*p0Jt6b8iynI/],
    ["RBC 3rd notice", /RBC 3rd: 2 vs 2 Tag Match/]
  ];
  const videoIds = [...html.matchAll(/(?:data-yt-video|data-video-id)="([^"]+)"/g)].map(match => match[1]);
  if (videoIds[0] !== "cZ6hrw6kKjA") problems.push("RBC champion summary not featured");
  if (videoIds.length !== new Set(videoIds).size || videoIds.length < 13) problems.push("duplicate or missing highlight video IDs");
  for (const [label, pattern] of expectations) {
    if (!pattern.test(html)) problems.push(`index.html is missing ${label}`);
  }
}

const localeChecks = [
  ["en/index.html", /Nine people who make the ring|<html lang="en"/],
  ["ja/index.html", /リングと配信を一緒につくる9人|<html lang="ja"/]
];
for (const [file, pattern] of localeChecks) {
  if (!existsSync(join(dist, file))) continue;
  const html = readFileSync(join(dist, file), "utf8");
  if (!pattern.test(html)) problems.push(`${file} is missing localized copy`);
  if (html.includes("공식 페이지 오픈")) problems.push(`${file} still carries Korean-only notice copy`);
}

if (problems.length) {
  console.error("Validation failed:\n- " + problems.join("\n- "));
  process.exit(1);
}

console.log("Validation passed.");
