import { mkdirSync, writeFileSync } from "node:fs";

// Last words of a phone dying at 1% battery: a confession that it has
// secretly run a dating service for lonely appliances out of its owner's
// contacts — and the toaster has been seeing the fridge.
const LINE =
  "At 1%, my dying confession: I've been using your contacts to run a dating service for lonely appliances — your toaster's been seeing the fridge.";

// The bounty requires exactly one line of 1-200 characters.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
