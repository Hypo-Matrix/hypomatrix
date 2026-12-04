const paths = {
  root: "/",
  about: "/about",
  contact: "/contact",
  faq: "/faq",
  process: "/process",
  pricing: {
    root: "/pricing",
    estimator: "/pricing/cost-estimator",
  },
  guides: {
    root: "/guides",
    details: (slug: string) => `/guides/${slug}`,
  },
  works: {
    root: "/works",
    details: (slug: string) => `/works/${slug}`,
  },
  services: {
    root: "/services",
    details: (slug: string) => `/services/${slug}`,
  },
  careers: {
    root: "/careers",
    details: (slug: string) => `/careers/${slug}`,
  },
  team: {
    root: "/team",
    details: (slug: string) => `/team/${slug}`,
  },
  blog: {
    root: "/blog",
    details: (slug: string) => `/blog/${slug}`,
    category: (slug: string) => `/blog/category/${slug}`,
  },
};

export default paths;
