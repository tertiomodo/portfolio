import { matchesPost, parseFilter, serializeFilter, type PostFilter } from "./filter-posts.ts";

/**
 * Filters the server-rendered post list by tag and search query and keeps the
 * filter in the URL (`?tag=ml&q=onnx`). Markup: `[data-tag]` buttons,
 * a `[data-search]` input, `[data-post]` items and a `[data-empty]` message.
 */
export class BlogBrowser extends HTMLElement {
  connectedCallback(): void {
    const buttons = [...this.querySelectorAll<HTMLButtonElement>("[data-tag]")];
    const search = this.querySelector<HTMLInputElement>("[data-search]");
    const posts = [...this.querySelectorAll<HTMLElement>("[data-post]")].map((element) => ({
      element,
      tags: (element.dataset.tags ?? "").split(" ").filter(Boolean),
      text: element.dataset.text ?? "",
    }));
    const empty = this.querySelector<HTMLElement>("[data-empty]");
    const knownTags = buttons.map((button) => button.dataset.tag ?? "all");

    const filter: PostFilter = parseFilter(window.location.search, knownTags);

    const apply = (): void => {
      let visible = 0;
      for (const post of posts) {
        const match = matchesPost(post, filter);
        post.element.hidden = !match;
        if (match) visible += 1;
      }
      for (const button of buttons) {
        button.setAttribute("aria-pressed", String(button.dataset.tag === filter.tag));
      }
      if (empty) empty.hidden = visible > 0;
      const url = `${window.location.pathname}${serializeFilter(filter)}`;
      window.history.replaceState(null, "", url);
    };

    for (const button of buttons) {
      button.addEventListener("click", () => {
        filter.tag = button.dataset.tag ?? "all";
        apply();
      });
    }

    if (search) {
      search.value = filter.query;
      search.addEventListener("input", () => {
        filter.query = search.value;
        apply();
      });
    }

    apply();
  }
}
