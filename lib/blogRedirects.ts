export type LegacyBlogRedirect = {
  source: string;
  destination: string;
  permanent: boolean;
};

/**
 * Published posts still link to a retired article and topic slug. Send those
 * URLs to the stable blog indexes instead of leaving them as 404s.
 */
export const legacyBlogRedirects: LegacyBlogRedirect[] = [
  {
    source:
      "/blog/posts/la-falacia-de-la-seguridad-humano-en-el-bucle-cuando-el-humano-es-el-eslabon-mas-debil",
    destination: "/blog",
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
];
