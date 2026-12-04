import { Compass, Rocket, Route, Wrench } from "lucide-react";
import type { NavLink, Social } from "./types";

/** Everything about the company that appears on more than one page. */
export const site = {
  name: "HypoMatrix",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://www.hypomatrix.com",
  tagline: "Software that moves your business forward.",
  description:
    "HypoMatrix is a software development agency. We design and build websites, web apps, mobile apps, desktop software and AI-powered products for startups and growing businesses.",
  footerNote:
    "HypoMatrix is a software development agency that designs and builds websites, mobile apps, desktop software and AI-powered products.",
  ogImage: "/images/og-hypomatrix.jpg",

  email: "hypomatrix.contact@gmail.com",
  phone: "+880 1721-607559",
  address: "Moulvibazar, Sylhet, Bangladesh",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14524.327393148526!2d91.76049816703274!3d24.482620779288002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3751748da9fb6127%3A0xb2779a0c3ebdafb6!2sMoulvibazar!5e0!3m2!1sen!2sbd!4v1743839945405!5m2!1sen!2sbd",

  /** The intro video on the home page. */
  video: {
    embedUrl: "https://www.youtube.com/embed/dTo6Prv2asc",
    thumbnail: "/images/video-thumbnail.jpg",
  },
  /** "See how we did it" on the about page. */
  storyVideoUrl: "https://youtu.be/j1WRT7gBeCk",

  socials: [
    { icon: "linkedin", href: "https://www.linkedin.com/company/hypomatrix" },
    { icon: "x", href: "https://www.x.com/HypoMatrix_" },
    { icon: "facebook", href: "https://www.facebook.com/hypomatrix" },
    { icon: "instagram", href: "https://www.instagram.com/hypomatrix_ltd" },
    {
      icon: "youtube",
      href: "https://www.youtube.com/channel/UC7xzU23fvBm_pld8mSGIGaQ",
    },
  ] satisfies Social[],

  nav: [
    { title: "About", href: "/about" },
    { title: "Services", href: "/services" },
    { title: "Team", href: "/team" },
    { title: "Works", href: "/works" },
    { title: "Pricing", href: "/pricing" },
    { title: "Blog", href: "/blog" },
    { title: "Careers", href: "/careers" },
  ] satisfies NavLink[],

  footerLinks: [
    { title: "About Us", href: "/about" },
    { title: "Contact Us", href: "/contact" },
    { title: "Our Services", href: "/services" },
    { title: "Works", href: "/works" },
    { title: "How we work", href: "/process" },
    { title: "Pricing", href: "/pricing" },
    { title: "Guides", href: "/guides" },
    { title: "Hire developers", href: "/hire" },
    { title: "Free resources", href: "/resources" },
    { title: "Glossary", href: "/glossary" },
    { title: "Company facts", href: "/company" },
    { title: "Software company in Bangladesh", href: "/software-development-company-bangladesh" },
    { title: "FAQ", href: "/faq" },
  ] satisfies NavLink[],

  legalLinks: [
    { title: "Terms & Conditions", href: "/terms-and-conditions" },
    { title: "Privacy Policy", href: "/privacy-policy" },
  ] satisfies NavLink[],

  stats: [
    { value: "08+", label: "Trusted clients worldwide" },
    { value: "10+", label: "Ideas turned into reality" },
    { value: "03+", label: "Years on the market" },
  ],

  process: [
    {
      icon: Compass,
      title: "Discovery",
      description:
        "We learn about your business, goals, and audience to understand your unique needs.",
    },
    {
      icon: Route,
      title: "Strategy",
      description:
        "Our team develops a custom strategy tailored to your specific objectives.",
    },
    {
      icon: Wrench,
      title: "Implementation",
      description:
        "We bring your strategy to life with expert design and development.",
    },
    {
      icon: Rocket,
      title: "Launch",
      description:
        "Your project goes live with our continued support for optimal performance.",
    },
  ],
};
