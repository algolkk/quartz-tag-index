import { describe, expect, it } from "vitest";
import type { QuartzPluginData } from "@quartz-community/types";
import { collectTags, tagPageFor } from "../src/tags";

const page = (slug: string, tags: string[], extra: Record<string, unknown> = {}) =>
  ({ slug, frontmatter: { title: slug, tags }, ...extra }) as unknown as QuartzPluginData;

const files = [
  page("blog/a", ["game", "ffxiv"]),
  page("blog/b", ["game", "ffxiv"]),
  page("notes/c", ["game"]),
  page("notes/d", ["dev", "misskey"]),
  page("blog/e", ["quartz"]),
];

describe("collectTags", () => {
  it("counts the pages of each tag, most first, then by name", () => {
    expect(collectTags(files)).toEqual([
      { tag: "game", count: 3 },
      { tag: "ffxiv", count: 2 },
      { tag: "dev", count: 1 },
      { tag: "misskey", count: 1 },
      { tag: "quartz", count: 1 },
    ]);
  });

  it("sorts by name when asked", () => {
    expect(collectTags(files, "name").map((t) => t.tag)).toEqual([
      "dev",
      "ffxiv",
      "game",
      "misskey",
      "quartz",
    ]);
  });

  it("counts a nested tag for its parents, as the tag pages list it", () => {
    const nested = [page("a", ["game/ffxiv"]), page("b", ["game/other"]), page("c", ["game"])];
    expect(collectTags(nested)).toEqual([
      { tag: "game", count: 3 },
      { tag: "game/ffxiv", count: 1 },
      { tag: "game/other", count: 1 },
    ]);
  });

  it("counts a page once even when it has a tag and its child", () => {
    expect(collectTags([page("a", ["game", "game/ffxiv"])])[0]).toEqual({ tag: "game", count: 1 });
  });

  it("leaves out unlisted pages and pages without tags", () => {
    const more = [page("x", ["secret"], { unlisted: true }), page("tags/game", [])];
    expect(collectTags(more)).toEqual([]);
  });
});

describe("tagPageFor", () => {
  it("finds the tag's page, at tags/<tag>/index when it has child tags", () => {
    expect(tagPageFor("game", new Set(["tags/game"]))).toBe("tags/game");
    expect(tagPageFor("game", new Set(["tags/game/index"]))).toBe("tags/game/index");
    expect(tagPageFor("game", new Set())).toBeUndefined();
  });
});
