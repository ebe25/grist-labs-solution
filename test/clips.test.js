// Runs the built frame-order image on every examples/<clip>/ that has an
// examples/<clip>.expected.txt answer key. Build the image first.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const examples = resolve("examples");
const lines = (text) => text.split("\n").filter(Boolean);

for (const key of readdirSync(examples).filter((f) => f.endsWith(".expected.txt"))) {
  const clip = key.replace(".expected.txt", "");

  test(clip, () => {
    const expected = lines(readFileSync(join(examples, key), "utf8"));
    const actual = lines(
      execFileSync("docker", [
        "run", "--rm", "--network", "none",
        "-v", `${join(examples, clip)}:/frames:ro`,
        "frame-order",
      ], { encoding: "utf8" }),
    );

    assert.deepEqual([...actual].sort(), [...expected].sort(), "every frame exactly once");

    // Direction can't be told from pixels alone, so a fully reversed order also passes.
    const pairs = new Set(expected.slice(1).map((f, i) => [expected[i], f].sort().join()));
    const found = actual.slice(1).filter((f, i) => pairs.has([actual[i], f].sort().join())).length;
    const reversed = actual.toReversed();
    assert.ok(
      actual.join() === expected.join() || reversed.join() === expected.join(),
      `order wrong: ${found}/${pairs.size} neighbouring pairs recovered`,
    );
  });
}
