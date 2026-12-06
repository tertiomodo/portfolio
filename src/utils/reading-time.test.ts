import { test } from "node:test";
import assert from "node:assert/strict";
import { readingTime } from "./reading-time.ts";

test("empty text still takes a minute", () => {
  assert.equal(readingTime("   "), 1);
});

test("rounds up to whole minutes at 220 words per minute", () => {
  assert.equal(readingTime(Array(220).fill("word").join(" ")), 1);
  assert.equal(readingTime(Array(221).fill("word").join(" ")), 2);
});

test("counts words across newlines and repeated spaces", () => {
  assert.equal(readingTime("one\n\ntwo   three"), 1);
});
