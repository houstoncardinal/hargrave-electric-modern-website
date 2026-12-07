/** Page <head> in the original site's format: "<Page title> | Hargrave Electric". */
export const pageHead = (title: string, description: string) => ({
  meta: [
    { title: `${title} | Hargrave Electric` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} | Hargrave Electric` },
    { property: "og:description", content: description },
  ],
});
