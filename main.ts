import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "At 1%, my dying confession: I've been using your contacts to run a dating service for lonely appliances — your toaster's been seeing the fridge.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
