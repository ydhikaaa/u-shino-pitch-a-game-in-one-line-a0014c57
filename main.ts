// Pitch a Game in One Line — entry program.
//
// Writes exactly one line, the pitch, to entry.txt inside the output
// directory (MAKEFUN_OUTPUT_DIR, default "/output"). The pitch is a
// fixed constant, so the program is fully deterministic: no clock, no
// randomness, no input of any kind.

const fs = require("fs");
const path = require("path");

// The pitch. One line, 1-140 characters: GRAVITY DEBT — you are a moon
// repossessed to pay Earth's debts; slingshot stolen asteroids past the
// collectors to buy back your orbit.
const PITCH =
  "GRAVITY DEBT: You are a moon repossessed to pay Earth's debts — slingshot stolen asteroids past the collectors to buy back your orbit.";

function pitchLength(text) {
  // Count characters (Unicode code points), not bytes.
  return [...text].length;
}

function assertValidPitch(text) {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("pitch must be a non-empty, non-whitespace string");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("pitch must be a single line");
  }
  const len = pitchLength(text);
  if (len < 1 || len > 140) {
    throw new Error("pitch length " + len + " is outside the 1-140 gate");
  }
}

function main() {
  assertValidPitch(PITCH);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outDir, { recursive: true });

  const outFile = path.join(outDir, "entry.txt");
  fs.writeFileSync(outFile, PITCH, "utf8");

  // Read the file back and verify it byte-for-byte: what is on disk
  // must be exactly the pitch, valid UTF-8, nothing added or lost.
  const written = fs.readFileSync(outFile);
  const expected = Buffer.from(PITCH, "utf8");
  if (!written.equals(expected)) {
    throw new Error("written entry.txt does not match the pitch byte-for-byte");
  }
}

main();
