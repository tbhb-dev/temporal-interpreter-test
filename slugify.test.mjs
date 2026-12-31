import assert from "node:assert/strict";
import { slugify } from "./slugify.mjs";

const cases = [
  ["  Hello,   WORLD! ", "hello-world"],
  ["Crème brûlée", "creme-brulee"],
  ["RustFS__v2.0", "rustfs-v2-0"],
  ["---a---b---", "a-b"],
  ["東京 / 42", "42"],
  ["💥!!!", ""],
  ["", ""],
  ["already-a-slug", "already-a-slug"],
  ["ﬁle Ａe\u0301", "file-ae"],
  ["a\u1ab0b", "ab"],
];

for (const [input, expected] of cases) {
  assert.equal(slugify(input), expected, JSON.stringify(input));
}
console.log(`PASS ${cases.length} slugify checks`);
