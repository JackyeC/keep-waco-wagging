export type SiteRedirect = {
  source: string;
  destination: string;
  permanent: true;
};

/**
 * Permanent redirects. Wag Club aliases stay on /wagclub.
 * Old Shopify storefront paths send people to the KWW merch shop.
 * Camp Clayton name variants send people to the public camp page.
 */
export const permanentRedirects: SiteRedirect[] = [
  {
    source: "/cool-dog-owner",
    destination: "/wagclub",
    permanent: true,
  },
  {
    source: "/cool-dog-owner-club",
    destination: "/wagclub",
    permanent: true,
  },
  {
    source: "/the-cool-dog-owner-club",
    destination: "/wagclub",
    permanent: true,
  },
  {
    source: "/waco-wag-club",
    destination: "/wagclub",
    permanent: true,
  },
  {
    source: "/store",
    destination: "/shop",
    permanent: true,
  },
  {
    source: "/store/:path*",
    destination: "/shop",
    permanent: true,
  },
  {
    source: "/collections",
    destination: "/shop",
    permanent: true,
  },
  {
    source: "/collections/:path*",
    destination: "/shop",
    permanent: true,
  },
  {
    source: "/pages/shipping-and-production",
    destination: "/shop",
    permanent: true,
  },
  {
    source: "/camp-clayton",
    destination: "/camp-waco",
    permanent: true,
  },
  {
    source: "/camp-clayton/:path*",
    destination: "/camp-waco",
    permanent: true,
  },
  {
    source: "/campclayton",
    destination: "/camp-waco",
    permanent: true,
  },
  {
    source: "/campclayton/:path*",
    destination: "/camp-waco",
    permanent: true,
  },
  {
    source: "/camp_clayton",
    destination: "/camp-waco",
    permanent: true,
  },
  {
    source: "/camp_clayton/:path*",
    destination: "/camp-waco",
    permanent: true,
  },
];
