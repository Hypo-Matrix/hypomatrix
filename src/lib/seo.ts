import { site } from "@/content/site";
import type { Member } from "@/content/types";
import paths from "@/router/paths";
import type { Metadata } from "next";

type PageSeo = {
  /** Without the "| HypoMatrix" suffix; the layout adds it. */
  title?: string;
  description?: string;
  /** Path on this site, e.g. "/about". */
  path: string;
  /** Path or URL of the share image; the site default when left out. */
  image?: string;
  type?: "website" | "article" | "profile";
  noindex?: boolean;
};

export const absoluteUrl = (path = "/") =>
  path.startsWith("http") ? path : `${site.url}${path === "/" ? "" : path}`;

/** Title, description, canonical link, Open Graph and Twitter tags for a page. */
export const pageMetadata = (seo: PageSeo): Metadata => {
  const description = seo.description ?? site.description;
  const fullTitle = seo.title ? `${seo.title} | ${site.name}` : undefined;
  const image = absoluteUrl(seo.image ?? site.ogImage);

  return {
    ...(seo.title ? { title: seo.title } : {}),
    description,
    alternates: { canonical: absoluteUrl(seo.path) },
    robots: seo.noindex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type: seo.type ?? "website",
      siteName: site.name,
      title: fullTitle,
      description,
      url: absoluteUrl(seo.path),
      images: [{ url: image, alt: seo.title ?? site.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
};

/** Structured data for search engines: one <script type="application/ld+json">. */
export const organizationId = () => `${site.url}/#organization`;

export const organizationJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": organizationId(),
  name: site.name,
  url: site.url,
  logo: absoluteUrl("/web-app-manifest-512x512.png"),
  description: site.description,
  email: site.email,
  telephone: site.phone,
  founder: {
    "@type": "Person",
    "@id": `${absoluteUrl(paths.team.details("sagar-dey"))}#person`,
    name: "Sagar Dey",
    url: absoluteUrl(paths.team.details("sagar-dey")),
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Moulvibazar",
    addressRegion: "Sylhet",
    addressCountry: "BD",
  },
  areaServed: "Worldwide",
  knowsAbout: [
    "Web application development",
    "Mobile app development",
    "SaaS development",
    "MVP development",
    "AI application development",
    "Desktop application development",
  ],
  sameAs: site.socials.map((social) => social.href),
});

export const websiteJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  publisher: { "@id": organizationId() },
});

export const breadcrumbJsonLd = (items: { title: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.title,
    item: absoluteUrl(item.path),
  })),
});

/** A description that fits in a search result: whole words, about 155 characters. */
export const snippet = (text: string, max = 155) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
};

/** A team member as a schema.org Person. */
export const personJsonLd = (member: Member) => ({
  "@type": "Person",
  "@id": `${absoluteUrl(paths.team.details(member.slug))}#person`,
  name: member.name,
  jobTitle: member.role,
  description: member.about,
  image: absoluteUrl(member.image),
  url: absoluteUrl(paths.team.details(member.slug)),
  knowsAbout: member.expertise,
  worksFor: {
    "@type": "Organization",
    "@id": organizationId(),
    name: site.name,
    url: site.url,
  },
  sameAs: member.socials.map((social) => social.href),
});
