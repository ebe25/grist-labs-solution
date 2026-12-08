import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { PNG } from "pngjs";

const dir = process.argv[2] ?? "/frames";
const files = readdirSync(dir)
  .filter((name) => name.endsWith(".png"))
  .sort(); // Alphabetical order, so you compare the same pair each run.

function loadFrame(name) {
  return PNG.sync.read(readFileSync(join(dir, name)));
}

function meanAbsoluteDifference(a, b) {
  let total = 0;

  // Each pixel occupies four bytes: red, green, blue, alpha.
  for (let i = 0; i < a.data.length; i += 4) {
    total += Math.abs(a.data[i] - b.data[i]); // red
    total += Math.abs(a.data[i + 1] - b.data[i + 1]); // green
    total += Math.abs(a.data[i + 2] - b.data[i + 2]); // blue
  }

  return total / (a.width * a.height * 3);
}

function compareFrames(baseName, unusedNames) {
  const baseFrame = loadFrame(baseName);
  let diffs = new Map();
  for (const name of unusedNames) {
    const frame = loadFrame(name);
    const difference = meanAbsoluteDifference(baseFrame, frame);
    diffs.set(name, difference);
  }
  const sortedDiffs = Array.from(
    [...diffs.entries()].sort((a, b) => a[1] - b[1]),
  );
  return sortedDiffs;
}

function getSequence(files, startingFrame = [files[0]]) {
  let order = [startingFrame];
  let unusedNames = files.filter((name) => name !== startingFrame);
  let totalDiff = 0;
  while (unusedNames.length > 0) {
    const baseName = order.at(-1);
    const ranked = compareFrames(baseName, unusedNames);
    totalDiff += ranked[0][1];
    const next = ranked[0][0];
    order.push(next);
    unusedNames = unusedNames.filter((name) => name !== next);
  }
  return { order, totalDiff };
}

function getBestSequence(files) {
  let bestSequence = null;
  let minDiff = Infinity;
  for (const startingFrame of files) {
    const { order, totalDiff } = getSequence(files, startingFrame);
    if (totalDiff < minDiff) {
      minDiff = totalDiff;
      bestSequence = order;
    }
  }
  return bestSequence?.filter(Boolean) ?? [];
}

function main() {
  const order = getBestSequence(files);
  for (const name of order) {
    console.log(name);
  }
}

main();
