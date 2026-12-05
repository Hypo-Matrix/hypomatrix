import type { Client, Testimonial } from "./types";

export const testimonials: Testimonial[] = [
  {
    name: "Seanie Walsh",
    position: "Founder & CEO",
    company: "CFL",
    image: "/images/testimonials/seanie-walsh.png",
    quote:
      "Working with HypoMatrix was easy. They took my requirements and produced exactly what I wanted at an acceptable level of quality. The price was quite affordable and there was good communication. They can do better than to deliver on time. I will undoubtedly begin work with them in the future!",
  },
  {
    name: "Steve Lehman",
    position: "Former Chairman & CEO",
    company: "Nasdaq",
    image: "/images/testimonials/steve-lehman.webp",
    quote:
      "Good Job! HypoMatrix is a very talented organization. Committed to work. Needs to improve on adherence to schedule, but everything looks great! Looking forward to working with them again and again.",
  },
  {
    name: "Zao Yang",
    position: "Co-founder",
    company: "Newline",
    image: "/images/testimonials/zao-yang.webp",
    quote:
      "HypoMatrix is a rockstar - Really great at what they do and has a good vision! I recommend it to anyone looking for solid developers! Great work.",
  },
  {
    name: "Belmin Muslimkvic",
    position: "Co-Founder & CEO",
    company: "Assemblen",
    image: "/images/testimonials/belmin-muslimkvic.webp",
    quote:
      "HypoMatrix did a really good job, very knowledgeable and understandable.",
  },
  {
    name: "Harsha Gundala",
    position: "Co-founder",
    company: "Moonshine",
    image: "/images/testimonials/harsha-gundala.webp",
    quote:
      "I had the pleasure of working with HypoMatrix on a recent project that required an experienced React JS Developer with a strong sense of design and a knack for performance optimization. I am thrilled to say that HypoMatrix exceeded all expectations and delivered an outstanding result.",
  },
  {
    name: "Matteo Stievano",
    position: "Co-Founder",
    company: "Rivelio",
    image: "/images/testimonials/matteo-stievano.jpg",
    quote:
      "Our company collaborated with HypoMatrix for a year, and the experience was excellent. Their team possesses a wide range of skills and consistently shows a strong willingness to learn. They work autonomously and can take full ownership of a project, yet they are equally capable of integrating into a larger team under the guidance of an experienced Director, executing assigned tasks while remaining supportive and available to everyone involved.",
  },
];

/** Company logos in the "trusted by" grid. */
export const clients: Client[] = [
  { name: "Cofounderslab", logo: "/images/clients/cofounderslab-logo.png", ratio: 6.74, density: 0.24 },
  { name: "Rivelio", logo: "/images/clients/rivelio.svg", ratio: 2.73, density: 0.21 },
  { name: "ZeeWork", logo: "/images/clients/zeework-logo.png", ratio: 5.72, density: 0.47 },
  { name: "Racklify", logo: "/images/clients/racklify-logo.png", ratio: 6.26, density: 0.42 },
  { name: "Advisor Network", logo: "/images/clients/advisor-network-logo.png", ratio: 7.73, density: 0.33 },
  { name: "Bizzzly", logo: "/images/clients/bizzzly-logo.png", ratio: 2.98, density: 0.39 },
  { name: "Goood Mail", logo: "/images/clients/goood-mail.svg", ratio: 6.51, density: 0.33 },
  { name: "MirrorCut", logo: "/images/clients/mirrorcut.png", icon: "invert" },
  { name: "FounderUplift", logo: "/images/clients/founderuplift.svg", icon: "silhouette" },
  { name: "U-Center", logo: "/images/clients/ucenter.png", icon: "invert" },
];
