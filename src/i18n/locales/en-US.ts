export default {
  components: {
    tagIndex: {
      title: "Tags",
      pages: (count: number) => (count === 1 ? "1 page" : `${count} pages`),
    },
  },
};
