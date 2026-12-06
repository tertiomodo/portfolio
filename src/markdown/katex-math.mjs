// @ts-check
import katex from "katex";

/**
 * Renders a formula into an mdast `html` node. Not `{ raw }`: raw content is
 * re-parsed as Markdown, which turns `a*b*c` into emphasis and `f[x](y)` into a link.
 * @param {string} value
 * @param {boolean} displayMode
 */
const render = (value, displayMode) => ({
  type: /** @type {const} */ ("html"),
  value: katex.renderToString(value, { displayMode, throwOnError: false }),
});

/** Sätteri mdast plugin: renders `$…$` and `$$…$$` with KaTeX at build time. */
export const katexMath = {
  name: "katex-math",
  /** @param {{ value: string }} node */
  math: (node) => render(node.value, true),
  /** @param {{ value: string }} node */
  inlineMath: (node) => render(node.value, false),
};
