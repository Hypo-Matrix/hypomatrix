import BookLink from "@/components/site/book-link";
import JsonLd from "@/components/site/json-ld";
import PageHero from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { faqs } from "@/content/faqs";
import { pageMetadata } from "@/lib/seo";
import paths from "@/router/paths";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about working with HypoMatrix: support after launch, technologies, security and how we build.",
  path: paths.faq,
});

const FaqPage = () => (
  <>
    <PageHero
      crumbs={[{ title: "FAQ", path: paths.faq }]}
      title={
        <>
          Answers at <em>your fingertips</em>
        </>
      }
    />

    <Section>
      <div className="grid gap-16 lg:grid-cols-[1fr_20rem] lg:gap-20">
        <Accordion type="single" collapsible defaultValue="faq-0">
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.question} value={`faq-${index}`}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <aside className="ink h-fit rounded-2xl p-8 lg:sticky lg:top-24">
          <h2 className="font-heading text-subtitle">Get in touch</h2>
          <p className="mt-3 text-muted-foreground">
            Contact us for support inquiries &amp; collaboration.
          </p>
          <div className="mt-7 flex flex-col gap-3">
            <BookLink arrow>Book a call</BookLink>
            <Button asChild variant="outline">
              <Link href={paths.contact}>Send message</Link>
            </Button>
          </div>
        </aside>
      </div>
    </Section>

    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      }}
    />
  </>
);

export default FaqPage;
