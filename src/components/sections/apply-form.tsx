"use client";

import Script from "next/script";

declare global {
  interface Window {
    Tally?: { loadEmbeds: () => void };
  }
}

/** The Tally application form. The script sizes the frame to the form. */
const ApplyForm = ({ applyUrl, title }: { applyUrl: string; title: string }) => (
  <div
    id="apply-form"
    className="paper rounded-2xl border bg-card p-6 text-card-foreground md:p-10"
  >
    <h2 className="font-heading text-subtitle">
      Please complete the form below to apply
    </h2>
    <iframe
      data-tally-src={applyUrl}
      loading="lazy"
      width="100%"
      height={400}
      title={`Application form: ${title}`}
      className="mt-8 border-0"
    />
    <Script
      src="/tally/embed.js"
      strategy="lazyOnload"
      onReady={() => window.Tally?.loadEmbeds()}
    />
  </div>
);

export default ApplyForm;
