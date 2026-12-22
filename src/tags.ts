import type { QuartzPluginData } from "@quartz-community/types";

export interface TagCount {
  tag: string;
  count: number;
}

export type TagSort = "count" | "name";

/** `a/b/c` → `a`, `a/b`, `a/b/c`: a page with a nested tag is listed under each level */
function prefixes(tag: string): string[] {
  const segments = tag.split("/");
  return segments.map((_, i) => segments.slice(0, i + 1).join("/"));
}

/**
 * Tags of the site with the number of pages under each, counted as the tag pages
 * (`tag-page`) list them, so a count matches what its tag page shows: pages hidden with
 * `unlisted` are left out, and a nested tag counts for its parents too.
 */
export function collectTags(allFiles: QuartzPluginData[], sort: TagSort = "count"): TagCount[] {
  const counts = new Map<string, number>();
  for (const file of allFiles) {
    if ((file as Record<string, unknown>).unlisted === true) continue;
    const tags = new Set((file.frontmatter?.tags ?? []).flatMap(prefixes));
    for (const tag of tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  const byName = (a: TagCount, b: TagCount) => a.tag.localeCompare(b.tag);
  return [...counts]
    .map(([tag, count]) => ({ tag, count }))
    .sort(sort === "name" ? byName : (a, b) => b.count - a.count || byName(a, b));
}

/** The slug of the tag's page, or undefined when the site has none (tag-page disabled) */
export function tagPageFor(tag: string, slugs: ReadonlySet<string>): string | undefined {
  // A tag with child tags gets its page at tags/<tag>/index
  return [`tags/${tag}`, `tags/${tag}/index`].find((slug) => slugs.has(slug));
}
