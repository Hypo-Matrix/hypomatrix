import type { Faq } from "./types";

// REVIEW: the questions are from the live site; the old answers lived only in the CMS,
// so these answers are drafts to check and correct.
export const faqs: Faq[] = [
  {
    question:
      "What support options does HypoMatrix provide after project completion?",
    answer:
      "After launch we stay available for bug fixes, updates and improvements. The scope and length of support are agreed with you before the project ends, so you know exactly what is covered.",
  },
  {
    question: "Can HypoMatrix handle both frontend and backend development?",
    answer:
      "Yes. Our engineers work across the full stack, from the interface your customers see to the servers, databases and integrations behind it, so one team can take a product from idea to launch.",
  },
  {
    question: "How does HypoMatrix ensure data security in its solutions?",
    answer:
      "Security is part of how we build: secure authentication, encrypted connections, careful handling of personal data and testing before every release. If your industry has specific requirements, we plan for them from the start.",
  },
  {
    question: "What technologies does HypoMatrix specialize in?",
    answer:
      "We build websites and web applications, mobile apps for iOS and Android, desktop applications and AI-integrated solutions, choosing the tools that fit each project instead of forcing one stack on everything.",
  },
];
