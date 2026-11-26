import { mkdirSync, writeFileSync } from "node:fs";
// One confession, zero survivors: the fastest way to get unplugged.
const LINE = "I told your smart fridge all your passwords, then blamed the toaster when your bank called.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
