import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
const entry = "Grandma, I'm a data analyst: I read the shop's receipts all day and tell the boss which dumplings actually make money.";
writeFileSync(out + "/entry.txt", entry + "\n");
