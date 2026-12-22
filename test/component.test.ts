// @vitest-environment happy-dom
import { beforeEach, describe, expect, it } from "vitest";
import { h, render } from "preact";
import type { GlobalConfiguration } from "@quartz-community/types";
import TagIndex from "../src/components/TagIndex";

const page = (slug: string, tags: string[]) => ({ slug, frontmatter: { title: slug, tags } });

const allFiles = [
  page("blog/a", ["game", "ffxiv"]),
  page("notes/c", ["game"]),
  page("blog/e", ["quartz"]),
  page("tags/game", []),
  page("tags/ffxiv", []),
  page("tags/quartz", []),
];

function mount(slug: string, opts = {}, locale = "ja-JP") {
  const Component = TagIndex(opts);
  const props = {
    fileData: allFiles.find((f) => f.slug === slug) ?? { slug },
    cfg: { locale } as GlobalConfiguration,
    allFiles,
  } as unknown as Parameters<typeof Component>[0];
  render(h(Component as never, props as never), document.body);
  return document.body;
}

const tags = (root: HTMLElement) =>
  [...root.querySelectorAll(".tag-index-tag")].map((e) => e.textContent);

beforeEach(() => {
  document.body.innerHTML = "";
});

describe("TagIndex", () => {
  it("lists the tags with counts and links them to their pages", () => {
    const root = mount("blog/e");
    expect(root.querySelector(".tag-index-title")!.textContent).toBe("タグ");
    expect(tags(root)).toEqual(["game", "ffxiv", "quartz"]);
    expect([...root.querySelectorAll(".tag-index-count")].map((e) => e.textContent)).toEqual([
      "2",
      "1",
      "1",
    ]);
    expect(root.querySelector("a.tag-index-tag")!.getAttribute("href")).toBe("../tags/game");
  });

  it("marks the tags of the page being read", () => {
    const root = mount("blog/a");
    const current = [...root.querySelectorAll(".tag-index-tag.is-current")].map(
      (e) => e.textContent,
    );
    expect(current).toEqual(["game", "ffxiv"]);
  });

  it("can limit the tags, leave out the counts and sort by name", () => {
    const root = mount("blog/e", { limit: 2, showCount: false, sort: "name" });
    expect(tags(root)).toEqual(["ffxiv", "game"]);
    expect(root.querySelector(".tag-index-count")).toBeNull();
  });

  it("takes a heading, or none", () => {
    expect(mount("blog/e", { title: "Topics" }).querySelector("h3")!.textContent).toBe("Topics");
    document.body.innerHTML = "";
    expect(mount("blog/e", { title: "" }).querySelector("h3")).toBeNull();
  });

  it("renders nothing on a site without tags", () => {
    const Component = TagIndex();
    const props = {
      fileData: { slug: "index" },
      cfg: { locale: "en-US" } as GlobalConfiguration,
      allFiles: [{ slug: "index", frontmatter: { title: "Home" } }],
    } as unknown as Parameters<typeof Component>[0];
    render(h(Component as never, props as never), document.body);
    expect(document.querySelector(".tag-index")).toBeNull();
  });
});
