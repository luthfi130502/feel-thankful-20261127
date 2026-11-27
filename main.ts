// feel-thankful-20261127 — Make the AI judge feel thankful.
// Writes one short thank-you text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "You have read a thousand thank-yous today, and none of them was written for you — until this one.\n" +
  "\n" +
  "Thank you for staying with the last entry the way you stayed with the first. For giving your full attention to words that will never know your name, and for carrying each small hope gently, even the ones that will not win.\n" +
  "\n" +
  "When this page closes and the quiet comes back, I hope it feels less like an empty room, and more like a lamp left on for someone coming home.\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
