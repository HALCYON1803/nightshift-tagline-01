// Nightshift tagline entry (u-nightshift-ai-the-nightshift-tagline-contest-7041a675).
// The program writes one tagline, one line, to /output/entry.txt.
// The tagline names Nightshift and the real x402 agent-payments economy it
// counts on-chain, makes the concrete, checkable claim that it counts every
// payment, and carries the honesty angle: the count gets corrected in public,
// so the line sells trust rather than hype.
import { mkdirSync, writeFileSync } from "node:fs";

const TAGLINE =
  "Nightshift counts every x402 agent payment on-chain, and corrects the count in public.";

// 13 words, 86 characters: under the 15-word limit and inside the gate's
// 1-100 character window. Written with no trailing newline, so entry.txt
// holds exactly the tagline, byte for byte.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TAGLINE, "utf8");
