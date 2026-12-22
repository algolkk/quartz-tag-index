# quartz-tag-index

A [Quartz](https://quartz.jzhao.xyz) v5 component that lists every tag of the site with the number of pages under it, as chips linking to the tag pages. Made for the sidebar, as a list of categories is on a blog.

- Counts match the tag pages of [tag-page](https://github.com/quartz-community/tag-page): pages hidden with `unlisted` are left out, and a nested tag (`game/ffxiv`) counts for its parents (`game`) too.
- Tags are ordered by page count (then by name), or by name.
- The tags of the page being read are marked (`is-current`).
- A tag without a page (tag-page disabled) is shown without a link. On a site without tags the component renders nothing.
- The chips are styled by this component, so they look the same whether or not [tag-list](https://github.com/quartz-community/tag-list) is enabled.
- UI strings: `en-US`, `ja-JP`.

## Installation

```shell
npx quartz plugin add github:algolkk/quartz-tag-index
```

During development, add the local checkout instead (`npx quartz plugin add ../quartz-tag-index`); it is symlinked, so run `npm run build` here and restart `quartz build --serve` to see changes.

## Configuration

```yaml title="quartz.config.yaml"
plugins:
  - source: github:algolkk/quartz-tag-index
    enabled: true
    layout:
      position: right
      priority: 60 # after a component at 50, such as a calendar
```

| Option      | Type                  | Default        | Description                                              |
| ----------- | --------------------- | -------------- | -------------------------------------------------------- |
| `sort`      | `"count"` \| `"name"` | `"count"`      | Most pages first (ties by name), or by name.             |
| `limit`     | `number`              | `0`            | Show at most this many tags; `0` shows all.              |
| `showCount` | `boolean`             | `true`         | Whether to show the number of pages after each tag.      |
| `title`     | `string`              | locale default | Heading above the tags ("Tags" / "タグ"); `""` for none. |

## Styling

The component's root is `.tag-index`; each tag is a `.tag-index-tag` (with `is-current` on the tags of the page being read) followed by a `.tag-index-count`, e.g. in `custom.scss`:

```scss
.tag-index .tag-index-tag.is-current {
  font-weight: bold;
}
```

## Development

```shell
npm install
npm run check   # typecheck, lint, format, tests
npm run build   # dist/ is committed: rebuild before every commit
```

## License

MIT
