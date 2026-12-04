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
import { faqGroups, faqs } from "@/content/faqs";
import { pageMetadata } from "@/lib/seo";
import paths from "@/router/paths";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers about working with HypoMatrix: prices, MVP timelines, fixed price vs hourly, technologies, where we are based and support after launch.",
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
        <div className="flex flex-col gap-14">
          {faqGroups.map((group, groupIndex) => (
            <section key={group.title}>
              <h2 className="font-heading text-subtitle">{group.title}</h2>
              <Accordion
                type="single"
                collapsible
                defaultValue={groupIndex === 0 ? `${group.title}-0` : undefined}
                className="mt-4"
              >
                {group.faqs.map((faq, index) => (
                  <AccordionItem key={faq.question} value={`${group.title}-${index}`}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          ))}
        </div>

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
