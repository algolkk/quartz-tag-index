import { QuartzComponent } from '@quartz-community/types';

interface TagCount {
    tag: string;
    count: number;
}
type TagSort = "count" | "name";

interface TagIndexOptions {
    /** Order of the tags: most pages first, or by name */
    sort: TagSort;
    /** Show at most this many tags; 0 = all */
    limit: number;
    /** Whether to show the number of pages after each tag */
    showCount: boolean;
    /** Heading; defaults to the locale's "Tags", "" for none */
    title?: string;
}
declare const _default: (userOpts?: Partial<TagIndexOptions>) => QuartzComponent;

export { type TagCount as T, _default as TagIndex, type TagIndexOptions, type TagSort as a };
