import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const dist = "dist";
const problems = [];

const REQUIRED = [
  "index.html",
  "assets/media/relay-vanguard/relay-vanguard-wordmark.webp",
  "assets/media/relay-vanguard/hero-ring.webp",
  "assets/media/relay-vanguard/emblem.webp",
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
    ["staff strip", /rv-staff-people|rv-staff-list/]
  ];
  for (const [label, pattern] of expectations) {
    if (!pattern.test(html)) problems.push(`index.html is missing ${label}`);
  }
}

if (problems.length) {
  console.error("Validation failed:\n- " + problems.join("\n- "));
  process.exit(1);
}

console.log("Validation passed.");
