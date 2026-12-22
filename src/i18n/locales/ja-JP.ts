import type enUS from "./en-US";

export default {
  components: {
    tagIndex: {
      title: "タグ",
      pages: (count: number) => `${count} 件`,
    },
  },
} satisfies typeof enUS;
