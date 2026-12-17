// Two Hours Late, One Perfect Excuse — a text to the boss, under 25 words.
const line =
  "Boss, my alarm clock unionised overnight and negotiated a two-hour lie-in; I'm en route, still in yesterday's shirt.";

// Self-check: one line, under 25 words (this line: 18).
const words = line.trim().split(/\s+/).length;
if (line.includes("\n")) throw new Error("must be one line");
if (words >= 25) throw new Error(`too long: ${words} words`);

console.log(line);
