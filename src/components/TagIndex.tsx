import type {
  FullSlug,
  QuartzComponent,
  QuartzComponentConstructor,
  QuartzComponentProps,
} from "@quartz-community/types";
import { resolveRelative } from "@quartz-community/utils/path";
import { classNames } from "../util/lang";
import { i18n } from "../i18n";
import { collectTags, tagPageFor, type TagSort } from "../tags";
import style from "./styles/tag-index.scss";

export interface TagIndexOptions {
  /** Order of the tags: most pages first, or by name */
  sort: TagSort;
  /** Show at most this many tags; 0 = all */
  limit: number;
  /** Whether to show the number of pages after each tag */
  showCount: boolean;
  /** Heading; defaults to the locale's "Tags", "" for none */
  title?: string;
}

const defaultOptions: TagIndexOptions = {
  sort: "count",
  limit: 0,
  showCount: true,
};

export default ((userOpts?: Partial<TagIndexOptions>) => {
  // Component-only plugins get the YAML options as they are, without the manifest's defaults
  const opts: TagIndexOptions = { ...defaultOptions, ...userOpts };

  const TagIndex: QuartzComponent = ({
    fileData,
    allFiles,
    cfg,
    displayClass,
  }: QuartzComponentProps) => {
    const all = collectTags(allFiles, opts.sort);
    const tags = opts.limit > 0 ? all.slice(0, opts.limit) : all;
    if (tags.length === 0) return null;

    const t = i18n(cfg.locale ?? "en-US").components.tagIndex;
    const title = opts.title ?? t.title;
    const slugs = new Set(allFiles.flatMap((f) => (typeof f.slug === "string" ? [f.slug] : [])));
    const own = new Set(fileData.frontmatter?.tags ?? []);
    const current = fileData.slug!;

    return (
      <div class={classNames(displayClass, "tag-index")}>
        {title && <h3 class="tag-index-title">{title}</h3>}
        <ul class="tag-index-list">
          {tags.map(({ tag, count }) => {
            const page = tagPageFor(tag, slugs);
            const label = t.pages(count);
            const classes = classNames("tag-index-tag", own.has(tag) && "is-current");
            return (
              <li>
                {page ? (
                  <a
                    href={resolveRelative(current as FullSlug, page as FullSlug)}
                    class={classNames("internal", classes)}
                    title={label}
                  >
                    {tag}
                  </a>
                ) : (
                  <span class={classes} title={label}>
                    {tag}
                  </span>
                )}
                {opts.showCount && (
                  <span class="tag-index-count" aria-label={label}>
                    {count}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    );
  };

  TagIndex.css = style;

  return TagIndex;
}) satisfies QuartzComponentConstructor<Partial<TagIndexOptions>>;
