// Fastest Top-10 Word Frequency Sprint (Node.js 22, standard library only).
//
// Grading mode: read the single /input/<id>.in file, write /output/<id>.out.
// Local fallback (no /input file): read stdin, write stdout, so the public
// sample can be checked with `node main.ts < sample.txt`.
//
// Input is ASCII: lowercase a-z words separated by whitespace (spaces, tabs,
// LFs, CRs). Output is up to ten lines "<word> <count>", highest count
// first, ties in ascending lexicographic (byte) order. Fewer than ten
// distinct words writes all of them; no words writes an empty answer.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

let buf;
let outPath = null;
try {
  const names = readdirSync('/input');
  for (let i = 0; i < names.length; i++) {
    if (names[i].endsWith('.in')) {
      buf = readFileSync('/input/' + names[i]);
      outPath = '/output/' + names[i].slice(0, -3) + '.out';
      break;
    }
  }
} catch {
  // No /input directory: fall through to the stdin fallback.
}
if (buf === undefined) buf = readFileSync(0);

// Count words. A Map (not a plain object) so "constructor" counts normally,
// and real string keys so hash-colliding distinct words never merge.
// Short words (<= 6 letters, the bulk of prose-like tests) take a fast path:
// they are encoded losslessly as one base-27 integer (leading 1, then each
// letter as 1..26), so the hot loop allocates no string per occurrence.
// Longer words use the string Map; both are merged before ranking.
const counts = new Map();
const shortCounts = new Map();
const n = buf.length;
let i = 0;
while (i < n) {
  let c = buf[i];
  while (i < n && (c < 97 || c > 122)) {
    i++;
    if (i < n) c = buf[i];
  }
  if (i >= n) break;
  const start = i;
  do {
    i++;
  } while (i < n && buf[i] >= 97 && buf[i] <= 122);
  if (i - start <= 6) {
    let key = 1;
    for (let j = start; j < i; j++) key = key * 27 + (buf[j] - 96);
    const prev = shortCounts.get(key);
    shortCounts.set(key, prev === undefined ? 1 : prev + 1);
  } else {
    const word = buf.toString('latin1', start, i);
    const prev = counts.get(word);
    counts.set(word, prev === undefined ? 1 : prev + 1);
  }
}

// Merge into [word, count] entries, decoding short-word integer keys.
const entries = [...counts.entries()];
for (const [key, count] of shortCounts) {
  let k = key;
  let word = '';
  while (k > 1) {
    word = String.fromCharCode(96 + (k % 27)) + word;
    k = (k / 27) | 0;
  }
  entries.push([word, count]);
}

// Pick the top ten without sorting every distinct word: find the 10th
// highest count, then sort only the words at or above that threshold.
let picked;
if (entries.length <= 10) {
  picked = entries;
  picked.sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
} else {
  const all = new Int32Array(entries.length);
  for (let k = 0; k < entries.length; k++) all[k] = entries[k][1];
  all.sort(); // ascending numeric
  const threshold = all[all.length - 10];
  const above = [];
  const equal = [];
  for (const entry of entries) {
    if (entry[1] > threshold) above.push(entry);
    else if (entry[1] === threshold) equal.push(entry);
  }
  above.sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
  equal.sort((a, b) => (a[0] < b[0] ? -1 : 1));
  picked = above.concat(equal.slice(0, 10 - above.length));
}

let out = '';
for (let j = 0; j < picked.length; j++) {
  out += picked[j][0] + ' ' + picked[j][1] + '\n';
}

if (outPath !== null) {
  mkdirSync('/output', { recursive: true });
  writeFileSync(outPath, out);
} else {
  process.stdout.write(out);
}
