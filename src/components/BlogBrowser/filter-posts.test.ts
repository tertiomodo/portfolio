import { test } from "node:test";
import assert from "node:assert/strict";
import { matchesPost, parseFilter, serializeFilter } from "./filter-posts.ts";

const post = { tags: ["math", "ml"], text: "gradient descent, derived by hand from the chain rule math ml" };

test("all tag and empty query match every post", () => {
  assert.equal(matchesPost(post, { tag: "all", query: "" }), true);
});

test("tag filter keeps only posts with that tag", () => {
  assert.equal(matchesPost(post, { tag: "math", query: "" }), true);
  assert.equal(matchesPost(post, { tag: "frontend", query: "" }), false);
});

test("query matches every word, case-insensitive, in any order", () => {
  assert.equal(matchesPost(post, { tag: "all", query: "  Chain   GRADIENT " }), true);
  assert.equal(matchesPost(post, { tag: "all", query: "gradient astro" }), false);
});

test("tag and query must both match", () => {
  assert.equal(matchesPost(post, { tag: "ml", query: "chain" }), true);
  assert.equal(matchesPost(post, { tag: "frontend", query: "chain" }), false);
});

test("parseFilter reads tag and query and rejects unknown tags", () => {
  assert.deepEqual(parseFilter("?tag=ml&q=onnx", ["ml", "math"]), { tag: "ml", query: "onnx" });
  assert.deepEqual(parseFilter("?tag=nope", ["ml"]), { tag: "all", query: "" });
  assert.deepEqual(parseFilter("", ["ml"]), { tag: "all", query: "" });
});

test("serializeFilter drops defaults and trims the query", () => {
  assert.equal(serializeFilter({ tag: "all", query: "  " }), "");
  assert.equal(serializeFilter({ tag: "ml", query: " onnx " }), "?tag=ml&q=onnx");
});
