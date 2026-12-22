import { mkdirSync, writeFileSync } from "node:fs";
const line = "At 3 a.m. it found my left ear through the fan, dodged two pillows, then died on my phone screen, its blood dot exactly covering the snooze button I'd hit at 2:59.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
