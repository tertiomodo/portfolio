import { test } from "node:test";
import assert from "node:assert/strict";
import katex from "katex";
import { markdownToHtml } from "satteri";
import { katexMath } from "./katex-math.mjs";

const toHtml = (markdown: string): string =>
  markdownToHtml(markdown, { features: { math: true }, mdastPlugins: [katexMath] }).html;

const inline = ["a*b*c", "\\{x_1, x_2\\}", "f[x](y)", "x < y", "a_1 + b_2"];

for (const formula of inline) {
  test(`inline formula ${formula} renders exactly as KaTeX does`, () => {
    const html = toHtml(`Text $${formula}$ text`);
    assert.ok(html.includes(katex.renderToString(formula)), html);
    assert.doesNotMatch(html, /<em>|<a /);
  });
}

test("display formula with aligned environment renders in display mode", () => {
  const formula = "\\begin{aligned} a &= b_1 \\\\ c &= d_2 \\end{aligned}";
  const html = toHtml(`$$\n${formula}\n$$`);
  assert.ok(html.includes(katex.renderToString(formula, { displayMode: true })), html);
});

test("invalid formula does not break the build", () => {
  const html = toHtml("$\\frac{1$");
  assert.match(html, /katex-error/);
});
