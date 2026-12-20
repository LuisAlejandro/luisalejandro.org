export type LegacyBlogRedirect = {
  source: string;
  destination: string;
  permanent: boolean;
};

/** Preserve old topic links, including the Markdown alias. */
export const legacyBlogRedirects: LegacyBlogRedirect[] = [
  {
    source: "/blog/category/ciberseguridad-y-desarrollo-de-ia",
    destination: "/blog/category/ciberseguridad-e-inteligencia-artificial",
    permanent: true,
  },
  {
    source: "/blog/category/ciberseguridad-y-desarrollo-de-ia.md",
    destination: "/blog/category/ciberseguridad-e-inteligencia-artificial.md",
    permanent: true,
  },
  {
    source: "/blog/category/arquitectura-de-inteligencia-artificial",
    destination: "/blog/category",
    permanent: true,
  },
  {
    source:
      "/blog/category/arquitectura-de-software-ia-d08534d0-90e4-11f1-a0fd-53332a76a106",
    destination: "/blog/category/arquitectura-de-software-ia",
    permanent: true,
  },
  {
    source:
      "/blog/category/arquitectura-de-software-ia-d08534d0-90e4-11f1-a0fd-53332a76a106.md",
    destination: "/blog/category/arquitectura-de-software-ia.md",
    permanent: true,
  },
];
