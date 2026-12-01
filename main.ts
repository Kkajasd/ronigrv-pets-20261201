// Pets Complain: One Line, One Laugh — a cat complains about its human.
// The entry is a single line, written to /output/entry.txt and printed to stdout.
// Contract: the sealed gate scorer reads /output/entry.txt (UTF-8, 1-140 chars);
// stdout alone is not graded, so the file write is what makes the entry valid.
const fs = require("fs");
const line = "I sat on your laptop during your big meeting because someone in this house has to set boundaries, and it clearly isn't you.";
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
