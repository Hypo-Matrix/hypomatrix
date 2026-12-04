import { Reveal } from "@/components/site/reveal";
import { Section, SectionHeading } from "@/components/site/section";
import { site } from "@/content/site";
import { ReactNode } from "react";

type Props = { title?: ReactNode; description?: string };

/** The four steps of how we work, in one ruled row. */
const Process = ({
  title = (
    <>
      The process behind the magic, <em>step by step</em>
    </>
  ),
  description,
}: Props) => (
  <Section>
    <SectionHeading
      eyebrow="Working process"
      title={title}
      description={description}
    />
    <ol className="grid border-l border-t sm:grid-cols-2 lg:grid-cols-4">
      {site.process.map((step, index) => (
        <li key={step.title} className="border-b border-r">
          <Reveal delay={index * 0.08} className="flex h-full flex-col p-7">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Step 0{index + 1}
              </span>
              <step.icon className="size-5 text-brand" />
            </div>
            <h3 className="mt-16 font-heading text-subtitle">{step.title}</h3>
            <p className="mt-3 text-muted-foreground">{step.description}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  </Section>
);

export default Process;
