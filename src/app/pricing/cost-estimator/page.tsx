import CostEstimator from "@/components/sections/cost-estimator";
import { PriceTable } from "@/components/sections/price-table";
import JsonLd from "@/components/site/json-ld";
import PageHero from "@/components/site/page-hero";
import { Section, SectionHeading } from "@/components/site/section";
import { formatUsd, pricing } from "@/content/pricing";
import { site } from "@/content/site";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import paths from "@/router/paths";

export const metadata = pageMetadata({
  title: "App Development Cost Calculator",
  description:
    "Estimate what your MVP, mobile app, SaaS or AI app will cost. Pick what you are building and how big it is to see a price range from HypoMatrix.",
  path: paths.pricing.estimator,
});

const EstimatorPage = () => (
  <>
    <PageHero
      crumbs={[
        { title: "Pricing", path: paths.pricing.root },
        { title: "Cost estimator", path: paths.pricing.estimator },
      ]}
      title={
        <>
          App development <em>cost calculator</em>
        </>
      }
      description={`Two questions, one price range. Estimates are based on what we actually charge, at ${formatUsd(pricing.hourlyRate)} an hour.`}
    />

    <Section>
      <CostEstimator />
    </Section>

    <Section className="bg-secondary/50">
      <SectionHeading
        eyebrow="All prices"
        title={
          <>
            Typical price <em>ranges</em>
          </>
        }
      />
      <PriceTable />
    </Section>

    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: `${site.name} app development cost calculator`,
        url: absoluteUrl(paths.pricing.estimator),
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
        publisher: { "@type": "Organization", name: site.name, url: site.url },
      }}
    />
  </>
);

export default EstimatorPage;
