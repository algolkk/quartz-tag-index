import { createRequire } from 'module';
import { jsxs, jsx } from 'preact/jsx-runtime';

createRequire(import.meta.url);
function simplifySlug(fp) {
  const res = stripSlashes(trimSuffix(fp, "index"), true);
  return res.length === 0 ? "/" : res;
}
function joinSegments(...args) {
  if (args.length === 0) {
    return "";
  }
  let joined = args.filter((segment) => segment !== "" && segment !== "/").map((segment) => stripSlashes(segment)).join("/");
  const first = args[0];
  const last = args[args.length - 1];
  if (first?.startsWith("/")) {
    joined = "/" + joined;
  }
  if (last?.endsWith("/")) {
    joined = joined + "/";
  }
  return joined;
}
function endsWith(s, suffix) {
  return s === suffix || s.endsWith("/" + suffix);
}
function trimSuffix(s, suffix) {
  if (endsWith(s, suffix)) {
    s = s.slice(0, -suffix.length);
  }
  return s;
}
function stripSlashes(s, onlyStripPrefix) {
  if (s.startsWith("/")) {
    s = s.substring(1);
  }
  if (!onlyStripPrefix && s.endsWith("/")) {
    s = s.slice(0, -1);
  }
  return s;
}
function pathToRoot(slug2) {
  let rootPath = slug2.split("/").filter((x) => x !== "").slice(0, -1).map((_) => "..").join("/");
  if (rootPath.length === 0) {
    rootPath = ".";
  }
  return rootPath;
}
function resolveRelative(current, target) {
  const res = joinSegments(pathToRoot(current), simplifySlug(target));
  return res;
}
var LATIN_FOLDS = {
  \u0142: "l",
  \u0141: "L",
  \u00F8: "o",
  \u00D8: "O",
  \u0111: "d",
  \u0110: "D",
  \u00F0: "d",
  \u00D0: "D",
  \u0127: "h",
  \u0126: "H",
  \u0167: "t",
  \u0166: "T",
  \u0140: "l",
  \u013F: "L",
  \u0131: "i",
  \u019A: "l",
  \u0180: "b",
  \u0268: "i",
  \u0289: "u",
  \u00DF: "ss",
  "\u1E9E": "SS",
  \u00E6: "ae",
  \u00C6: "AE",
  \u0153: "oe",
  \u0152: "OE",
  \u00FE: "th",
  \u00DE: "Th"
};
new RegExp(`[${Object.keys(LATIN_FOLDS).join("")}]`, "gu");

// node_modules/@quartz-community/utils/dist/lang.js
function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

// src/i18n/locales/en-US.ts
var en_US_default = {
  components: {
    tagIndex: {
      title: "Tags",
      pages: (count) => count === 1 ? "1 page" : `${count} pages`
    }
  }
};

// src/i18n/locales/ja-JP.ts
var ja_JP_default = {
  components: {
    tagIndex: {
      title: "\u30BF\u30B0",
      pages: (count) => `${count} \u4EF6`
    }
  }
};

// src/i18n/index.ts
var locales = {
  "en-US": en_US_default,
  "ja-JP": ja_JP_default
};
function i18n(locale) {
  return locales[locale] || en_US_default;
}

// src/tags.ts
function prefixes(tag) {
  const segments = tag.split("/");
  return segments.map((_, i) => segments.slice(0, i + 1).join("/"));
}
function collectTags(allFiles, sort = "count") {
  const counts = /* @__PURE__ */ new Map();
  for (const file of allFiles) {
    if (file.unlisted === true) continue;
    const tags = new Set((file.frontmatter?.tags ?? []).flatMap(prefixes));
    for (const tag of tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  const byName = (a, b) => a.tag.localeCompare(b.tag);
  return [...counts].map(([tag, count]) => ({ tag, count })).sort(sort === "name" ? byName : (a, b) => b.count - a.count || byName(a, b));
}
function tagPageFor(tag, slugs) {
  return [`tags/${tag}`, `tags/${tag}/index`].find((slug) => slugs.has(slug));
}

// src/components/styles/tag-index.scss
var tag_index_default = ".tag-index {\n  flex-shrink: 0;\n}\n.tag-index .tag-index-title {\n  margin: 0.5rem 0;\n}\n.tag-index .tag-index-list {\n  list-style: none;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.4rem 0.6rem;\n  padding-left: 0;\n  margin: 0;\n}\n.tag-index .tag-index-list li {\n  display: inline-flex;\n  align-items: baseline;\n  white-space: nowrap;\n  margin: 0;\n}\n.tag-index .tag-index-tag {\n  border-radius: 8px;\n  background-color: var(--highlight);\n  padding: 0.2rem 0.4rem;\n}\n.tag-index .tag-index-tag.is-current {\n  box-shadow: inset 0 0 0 1px var(--secondary);\n}\n.tag-index .tag-index-count {\n  margin-left: 0.25em;\n  font-size: 0.85em;\n  color: var(--darkgray);\n}\n\n@media all and (max-width: 1200px) {\n  .page > #quartz-body .sidebar.right > :is(.mobile-only, .desktop-only) > .tag-index {\n    flex: 1;\n    max-height: 24rem;\n  }\n}";
var defaultOptions = {
  sort: "count",
  limit: 0,
  showCount: true
};
var TagIndex_default = ((userOpts) => {
  const opts = { ...defaultOptions, ...userOpts };
  const TagIndex = ({
    fileData,
    allFiles,
    cfg,
    displayClass
  }) => {
    const all = collectTags(allFiles, opts.sort);
    const tags = opts.limit > 0 ? all.slice(0, opts.limit) : all;
    if (tags.length === 0) return null;
    const t = i18n(cfg.locale ?? "en-US").components.tagIndex;
    const title = opts.title ?? t.title;
    const slugs = new Set(allFiles.flatMap((f) => typeof f.slug === "string" ? [f.slug] : []));
    const own2 = new Set(fileData.frontmatter?.tags ?? []);
    const current = fileData.slug;
    return /* @__PURE__ */ jsxs("div", { class: classNames(displayClass, "tag-index"), children: [
      title && /* @__PURE__ */ jsx("h3", { class: "tag-index-title", children: title }),
      /* @__PURE__ */ jsx("ul", { class: "tag-index-list", children: tags.map(({ tag, count }) => {
        const page = tagPageFor(tag, slugs);
        const label = t.pages(count);
        const classes = classNames("tag-index-tag", own2.has(tag) && "is-current");
        return /* @__PURE__ */ jsxs("li", { children: [
          page ? /* @__PURE__ */ jsx(
            "a",
            {
              href: resolveRelative(current, page),
              class: classNames("internal", classes),
              title: label,
              children: tag
            }
          ) : /* @__PURE__ */ jsx("span", { class: classes, title: label, children: tag }),
          opts.showCount && /* @__PURE__ */ jsx("span", { class: "tag-index-count", "aria-label": label, children: count })
        ] });
      }) })
    ] });
  };
  TagIndex.css = tag_index_default;
  return TagIndex;
});

export { TagIndex_default as TagIndex };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map