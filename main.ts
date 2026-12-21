/* Longest palindromic substring length, one answer per input line.
 * Technique: marker-free Manacher (odd/even radii) over raw bytes.
 *
 * Reads the single <id>.in file from MAKEFUN_INPUT_DIR (fallback
 * /input) and writes <id>.out to MAKEFUN_OUTPUT_DIR (fallback
 * /output). Characters are compared exactly as bytes: case, spaces
 * and punctuation all count, and nothing is trimmed or folded.
 *
 * Manacher's algorithm in its odd/even radii form, run directly on
 * the file's bytes. The classic single-array form pads the string
 * with marker characters such as ^, # and $, but input lines may
 * themselves contain those characters, so the marker-free odd/even
 * form is the safe one here. It is linear in the line length, so a
 * 5,000-character line of one repeated character costs the same
 * order of work as any other line.
 */

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR || "/input";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";

/* Radii scratch space, grown on demand and reused for every line so
 * a file of 20,000 short lines allocates almost nothing. */
let radii = new Int32Array(8192);

function longestPalindrome(buf, start, end) {
  const n = end - start;
  if (n <= 1) return n;
  if (radii.length < n) radii = new Int32Array(n * 2);
  const d = radii;
  let best = 1;

  /* Odd-length palindromes: d[i] is the radius count around centre
   * i, so the palindrome there has length 2 * d[i] - 1. The [l, r]
   * window is the rightmost-reaching palindrome seen so far; inside
   * it, the mirror centre gives a free starting radius. */
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d[l + r - i], r - i + 1);
    while (
      i - k >= 0 &&
      i + k < n &&
      buf[start + i - k] === buf[start + i + k]
    ) {
      k++;
    }
    d[i] = k;
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
    const len = 2 * k - 1;
    if (len > best) {
      best = len;
      if (best === n) return best;
    }
  }

  /* Even-length palindromes: d[i] is the radius around the gap
   * between i - 1 and i, so the palindrome there has length
   * 2 * d[i]. Same mirror trick, shifted by one. */
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d[l + r - i + 1], r - i + 1);
    while (
      i - k - 1 >= 0 &&
      i + k < n &&
      buf[start + i - k - 1] === buf[start + i + k]
    ) {
      k++;
    }
    d[i] = k;
    if (i + k - 1 > r) {
      l = i - k;
      r = i + k - 1;
    }
    const len = 2 * k;
    if (len > best) {
      best = len;
      if (best === n) return best;
    }
  }

  return best;
}

function solve(data) {
  const answers = [];
  let lineStart = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === 10) {
      answers.push(longestPalindrome(data, lineStart, i));
      lineStart = i + 1;
    }
  }
  /* The file ends with LF, so lineStart sits exactly at the end and
   * the empty piece after that last LF is not a line. Only a file
   * missing its final LF (outside the brief) leaves a tail here. */
  if (lineStart < data.length) {
    answers.push(longestPalindrome(data, lineStart, data.length));
  }
  return answers.length === 0 ? "" : answers.join("\n") + "\n";
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const names = readdirSync(INPUT_DIR)
  .filter((name) => name.endsWith(".in"))
  .sort();
for (const name of names) {
  const data = readFileSync(join(INPUT_DIR, name));
  writeFileSync(join(OUTPUT_DIR, name.slice(0, -3) + ".out"), solve(data));
}
