import { Briefcase, Clock, Package, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/**
 * HypoMatrix prices, confirmed by the owner. Every price on the site comes
 * from here, so change a number once and the pricing page, the cost guides
 * and the estimator all follow.
 */

export type ProjectType = "mvp" | "mobile" | "saas" | "ai";

export type ProjectPrice = {
  id: ProjectType;
  title: string;
  /** What is usually in a project of this kind. */
  description: string;
  min: number;
  max: number;
  /** Only where the owner has confirmed a typical timeline. */
  timeline?: string;
  serviceSlug: string;
  guideSlug: string;
};

export type WorkModel = {
  icon: LucideIcon;
  title: string;
  price: string;
  description: string;
  bestFor: string;
};

export const pricing = {
  /** Shown as "last updated" on pricing pages. */
  updated: "2026-12-04",
  currency: "USD",
  hourlyRate: 25,
  /** A full-time month, used to turn the hourly rate into a monthly price. */
  hoursPerMonth: 160,

  projects: [
    {
      id: "mvp",
      title: "MVP",
      description:
        "A first version of a product with the core features, ready for real users.",
      min: 5000,
      max: 15000,
      timeline: "6–12 weeks",
      serviceSlug: "mvp-development",
      guideSlug: "mvp-development-cost",
    },
    {
      id: "mobile",
      title: "Mobile app (iOS + Android)",
      description:
        "One cross-platform app published to the App Store and Google Play.",
      min: 8000,
      max: 25000,
      serviceSlug: "mobile-application",
      guideSlug: "app-development-cost",
    },
    {
      id: "saas",
      title: "SaaS product",
      description:
        "Subscription software with accounts, billing and a dashboard.",
      min: 10000,
      max: 30000,
      serviceSlug: "saas-development",
      guideSlug: "saas-development-cost",
    },
    {
      id: "ai",
      title: "AI app or AI agent",
      description:
        "An AI-powered product, an AI agent, or AI features added to an existing product.",
      min: 5000,
      max: 20000,
      serviceSlug: "ai-powered-applications",
      guideSlug: "ai-app-development-cost",
    },
  ] satisfies ProjectPrice[],

  models: [
    {
      icon: Package,
      title: "Fixed-scope project",
      price: "From $5,000",
      description:
        "We agree the scope, price and deliverables before work starts. You pay for the result, not the hours.",
      bestFor: "MVPs, first versions and projects with a clear brief.",
    },
    {
      icon: Users,
      title: "Dedicated team",
      price: "$4,000 per developer / month",
      description:
        "Full-time developers who work only on your product, billed monthly (160 hours at $25 an hour).",
      bestFor: "Products that keep growing after launch.",
    },
    {
      icon: Clock,
      title: "Hourly",
      price: "$25 / hour",
      description:
        "Pay for the time spent, with clear reports on what was done.",
      bestFor: "Small changes, fixes, audits and ongoing support.",
    },
    {
      icon: Briefcase,
      title: "Through Upwork",
      price: "Same rates",
      description:
        "Hire us through Upwork if you prefer its contracts, payment protection and time tracking.",
      bestFor: "Clients who already manage their vendors on Upwork.",
    },
  ] satisfies WorkModel[],

  /** Facts the owner approved for use on pricing pages. */
  proof: {
    location: "Bangladesh",
    upwork: "Top Rated Plus on Upwork, with more than $50,000 earned",
  },
};

export const projectPrice = (id: ProjectType) =>
  pricing.projects.find((project) => project.id === id)!;

export const formatUsd = (value: number) =>
  `$${value.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;

export const formatRange = (min: number, max: number) =>
  `${formatUsd(min)}–${formatUsd(max)}`;

export type Scope = "simple" | "standard" | "advanced";

export const scopes: { id: Scope; title: string; description: string }[] = [
  {
    id: "simple",
    title: "Simple",
    description: "A few core screens, standard login, no complex integrations.",
  },
  {
    id: "standard",
    title: "Standard",
    description:
      "Several user roles, payments or an admin panel, one or two integrations.",
  },
  {
    id: "advanced",
    title: "Advanced",
    description:
      "Many features, real-time data, several integrations or custom AI logic.",
  },
];

const roundTo500 = (value: number) => Math.round(value / 500) * 500;

/**
 * Splits a project's confirmed price range into three equal bands, one per
 * scope, so an estimate never leaves the range we actually charge.
 */
export const scopeRange = (project: ProjectPrice, scope: Scope) => {
  const step = (project.max - project.min) / 3;
  const index = scopes.findIndex((item) => item.id === scope);
  return {
    min: roundTo500(project.min + step * index),
    max: roundTo500(project.min + step * (index + 1)),
  };
};
