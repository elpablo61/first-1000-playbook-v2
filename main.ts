import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Sell $40 AI listing rewrites to Etsy sellers. Your agent finds 200 shops with weak titles, rewrites 5 listings free as a sample, and DMs each owner. Cost: $0. Days 1-2: 100 DMs a day, no sales yet. Days 3-7: 1 in 8 replies buys a $40 pack of 10 rewrites. 30 sales x $40 = $1,200, minus $35 PayPal fees and 2 refunds ($80) = $1,085. Today: pick 20 Etsy shops and have your agent rewrite 5 listings.";

if (!entry) throw new Error("entry must not be empty");

const OUTPUT_FILE = "entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(`/output/${OUTPUT_FILE}`, entry, "utf8");
