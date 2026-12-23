#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const SITE_SRC = path.join(ROOT, "site");
const OUT = path.join(ROOT, "_site");

const META = {
  "title": "Art of Persuasion",
  "kicker": "A research reading",
  "subtitle": "Classical definitions and measured persuasion effects, from Aristotle to modern meta-analyses.",
  "description": "A primary-source research reading on the history and science of persuasion: classical rhetoric from Aristotle, Plato, Cicero, and Quintilian alongside measured experimental effects from Hovland, Freedman & Fraser, Cialdini, Petty & Cacioppo, and modern meta-analyses.",
  "entitiesLabel": "Thinkers"
};

const ALLOWLIST = [
  "research/wiki/concepts/allowed-forbidden-wording.md",
  "research/wiki/concepts/audience-evaluation.md",
  "research/wiki/concepts/audience-participation.md",
  "research/wiki/concepts/battle-of-britain.md",
  "research/wiki/concepts/before-after-versus-after-only.md",
  "research/wiki/concepts/commentator-versus-documentary.md",
  "research/wiki/concepts/door-in-the-face.md",
  "research/wiki/concepts/effectiveness-index.md",
  "research/wiki/concepts/elaboration-likelihood.md",
  "research/wiki/concepts/enthymeme.md",
  "research/wiki/concepts/fear-appeals.md",
  "research/wiki/concepts/film-strip-versus-movie.md",
  "research/wiki/concepts/foot-in-the-door.md",
  "research/wiki/concepts/informed-opinion.md",
  "research/wiki/concepts/intellectual-ability.md",
  "research/wiki/concepts/introduction-versus-review.md",
  "research/wiki/concepts/marginal-versus-internal.md",
  "research/wiki/concepts/matched-group-precision.md",
  "research/wiki/concepts/message-framing.md",
  "research/wiki/concepts/one-sided-versus-two-sided.md",
  "research/wiki/concepts/orator.md",
  "research/wiki/concepts/orientation-objectives.md",
  "research/wiki/concepts/rhetoric-definition.md",
  "research/wiki/concepts/source-credibility.md",
  "research/wiki/concepts/technical-proofs.md",
  "research/wiki/concepts/wording-and-delivery.md",
  "research/wiki/entities/aristotle.md",
  "research/wiki/entities/beaman-arthur.md",
  "research/wiki/entities/burger-jerry.md",
  "research/wiki/entities/cialdini-robert.md",
  "research/wiki/entities/cicero.md",
  "research/wiki/entities/dillard-james.md",
  "research/wiki/entities/feeley-thomas.md",
  "research/wiki/entities/fern-edward.md",
  "research/wiki/entities/freedman-fraser.md",
  "research/wiki/entities/hovland-carl.md",
  "research/wiki/entities/klein-richard.md",
  "research/wiki/entities/grice-paul.md",
  "research/wiki/entities/loftus-elizabeth.md",
  "research/wiki/entities/marcus-cato.md",
  "research/wiki/entities/mehrabian-albert.md",
  "research/wiki/entities/miller-norman.md",
  "research/wiki/entities/okeefe-daniel.md",
  "research/wiki/entities/petty-richard.md",
  "research/wiki/entities/price-paul.md",
  "research/wiki/entities/plato.md",
  "research/wiki/entities/quintilian.md",
  "research/wiki/entities/rogers-todd.md",
  "research/wiki/entities/socrates.md",
  "research/wiki/entities/tannenbaum-melanie.md",
  "research/wiki/sources/aristotle-rhetoric.md",
  "research/wiki/sources/beaman-1983-fitd.md",
  "research/wiki/sources/burger-1999-fitd.md",
  "research/wiki/sources/cialdini-et-al-1975.md",
  "research/wiki/sources/cicero-de-oratore.md",
  "research/wiki/sources/dillard-hunter-burgoon-1984.md",
  "research/wiki/sources/feeley-anker-aloe-2012.md",
  "research/wiki/sources/fern-monroe-avila-1986.md",
  "research/wiki/sources/freedman-fraser-1966.md",
  "research/wiki/sources/hovland-lumsdaine-sheffield-1949.md",
  "research/wiki/sources/grice-logic-conversation-1975.md",
  "research/wiki/sources/hovland-weiss-1951.md",
  "research/wiki/sources/loftus-palmer-1974.md",
  "research/wiki/sources/mehrabian-silent-messages.md",
  "research/wiki/sources/miller-speech-rate-1976.md",
  "research/wiki/sources/klein-many-labs-1-2014.md",
  "research/wiki/sources/okeefe-jensen-2006.md",
  "research/wiki/sources/petty-cacioppo-1986.md",
  "research/wiki/sources/petty-cacioppo-goldman-1981.md",
  "research/wiki/sources/price-stone-confidence-2004.md",
  "research/wiki/sources/plato-gorgias.md",
  "research/wiki/sources/plato-phaedrus.md",
  "research/wiki/sources/quintilian-institutio.md",
  "research/wiki/sources/rogers-paltering-2017.md",
  "research/wiki/sources/tannenbaum-fear-appeals-2015.md",
  "research/wiki/syntheses/legacy-claim-inventory.md",
  "research/wiki/syntheses/measured-persuasion-effects.md",
  "research/wiki/syntheses/rhetoric-definitions.md"
];

function rmrf(dir) { fs.rmSync(dir, { recursive: true, force: true }); }
function mkdirp(dir) { fs.mkdirSync(dir, { recursive: true }); }

function extractTitle(md, slug) {
  const m = md.match(/^#\s+(.+)$/m);
  if (m) return m[1].trim();
  return slug.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());
}

function extractExcerpt(md) {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  for (const line of lines) {
    const t = line.trim();
    if (!t || t.startsWith("#") || t.startsWith("|") || t.startsWith("- **") || t.startsWith(">")) continue;
    const cleaned = t
      .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, s, l) => l || s.replace(/-/g, " "))
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[*_`]/g, "");
    if (cleaned.length > 25) {
      return cleaned.length > 180 ? cleaned.slice(0, 177).trimEnd() + "..." : cleaned;
    }
  }
  return "";
}

function extractLinks(md) {
  const links = new Set();
  const re = /\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g;
  let m;
  while ((m = re.exec(md)) !== null) links.add(m[1].trim());
  return Array.from(links);
}

const entries = [];
for (const rel of ALLOWLIST) {
  const abs = path.join(ROOT, rel);
  const body = fs.readFileSync(abs, "utf8");
  const parts = rel.split("/");
  const category = parts[2]; // syntheses, concepts, sources, entities
  const slug = path.basename(rel, ".md");
  entries.push({
    slug,
    category,
    title: extractTitle(body, slug),
    excerpt: extractExcerpt(body),
    links: extractLinks(body),
    body,
  });
}

entries.sort((a, b) => a.title.localeCompare(b.title));

rmrf(OUT);
mkdirp(path.join(OUT, "css"));
mkdirp(path.join(OUT, "js"));

fs.copyFileSync(path.join(SITE_SRC, "index.html"), path.join(OUT, "index.html"));
fs.copyFileSync(path.join(SITE_SRC, "favicon.svg"), path.join(OUT, "favicon.svg"));
fs.copyFileSync(path.join(SITE_SRC, "css", "site.css"), path.join(OUT, "css", "site.css"));
fs.copyFileSync(path.join(SITE_SRC, "js", "app.js"), path.join(OUT, "js", "app.js"));
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
fs.writeFileSync(
  path.join(OUT, "data.js"),
  "window.SITE_DATA = " + JSON.stringify({ meta: META, entries }) + ";\n"
);

console.log("Built " + META.title + " (" + entries.length + " entries) into _site/");
