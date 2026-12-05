import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = {
  text: string;
  vividness: number;
  pull: number;
  economy: number;
  freshness: number;
};

const candidates: Candidate[] = [
  {
    text: "One dawn in Flores, Indonesia, a fisherman's daughter handed me hot palm-sugar coffee with both hands; behind her, a volcano stood black against a copper sea.",
    vividness: 10,
    pull: 9,
    economy: 9,
    freshness: 10,
  },
  {
    text: "In Indonesia, rain rattled the night market's tin roof as a vendor sliced green mango, dipped it in chili salt, and handed me the first piece before asking my name.",
    vividness: 10,
    pull: 8,
    economy: 8,
    freshness: 10,
  },
  {
    text: "Off Komodo, Indonesia, our boatman cut the engine, and in the sudden silence a manta ray unfolded beneath us like a black sail.",
    vividness: 10,
    pull: 9,
    economy: 9,
    freshness: 8,
  },
  {
    text: "At dawn on Mount Bromo, Indonesia, I wrapped frozen fingers around hot coffee as sulfur smoke below caught the first gold light.",
    vividness: 9,
    pull: 9,
    economy: 10,
    freshness: 8,
  },
  {
    text: "I flew to Flores, Indonesia, for the dragons; I remember a fisherman's daughter handing me hot palm-sugar coffee with both hands as the sea turned copper.",
    vividness: 8,
    pull: 10,
    economy: 9,
    freshness: 10,
  },
  {
    text: "On Indonesia's Banda Islands, a nutmeg farmer opened a sun-warm pod in my palm; beyond his trees, a volcano rose straight out of the sea.",
    vividness: 9,
    pull: 7,
    economy: 8,
    freshness: 10,
  },
  {
    text: "In Kalimantan, Indonesia, our boatman cut the engine when a hornbill crossed the river; for one second, all we heard was air dragging through its wings.",
    vividness: 9,
    pull: 7,
    economy: 8,
    freshness: 9,
  },
  {
    text: "In Indonesia, you can swim above coral in the morning, eat chili-salt mango at noon, and watch a volcano glow after dinner.",
    vividness: 7,
    pull: 8,
    economy: 7,
    freshness: 5,
  },
];

function characterCount(text: string): number {
  return Array.from(text).length;
}

function compareCandidates(left: Candidate, right: Candidate): number {
  const rubricOrder = ["vividness", "pull", "economy", "freshness"] as const;

  for (const measure of rubricOrder) {
    if (left[measure] !== right[measure]) {
      return right[measure] - left[measure];
    }
  }

  return characterCount(left.text) - characterCount(right.text);
}

const eligible = candidates.filter((candidate) => /\bIndonesia\b/.test(candidate.text));

if (eligible.length === 0) {
  throw new Error("entry must plainly name Indonesia");
}

const selected = [...eligible].sort(compareCandidates)[0];

if (characterCount(selected.text) < 1 || characterCount(selected.text) > 280) {
  throw new Error("entry must be 1 to 280 characters");
}

if (!selected.text.trim() || selected.text.includes("\n")) {
  throw new Error("entry must be one non-empty line");
}

const outputDirectory = "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), selected.text, "utf8");
