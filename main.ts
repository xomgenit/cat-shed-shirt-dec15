import { mkdirSync, writeFileSync } from "node:fs";

// Running late today: no traffic, no alarm. The cat claims the clean
// shirt, holds eye contact, and sheds the whole outfit onto it —
// the delay is visible, deliberate, and impossible to argue with.
// "Slowly" is the joke's timing: the cat knew exactly what it did.
const excuse =
  "I'm late because my cat sat on my clean shirt, looked me in the eye, and slowly shed the entire outfit I was about to wear.";

// Gate guard: this competition caps the line at 200 characters.
if (excuse.length > 200) {
  throw new Error(`Entry is ${excuse.length} characters; limit is 200.`);
}

// One excuse, one line: no embedded line breaks.
if (/[\r\n]/.test(excuse)) {
  throw new Error("Entry must be a single line.");
}

// The grader reads /output/entry.txt exactly as judged.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(excuse);
console.log(`(${excuse.length} characters)`);
