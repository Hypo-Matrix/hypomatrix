import Footer from "@/components/site/footer";
import JsonLd from "@/components/site/json-ld";
import Navbar from "@/components/site/navbar";
import { site } from "@/content/site";
import MeetingModal from "@/lib/meeting";
import { organizationJsonLd, pageMetadata, websiteJsonLd } from "@/lib/seo";
import TawkChat from "@/lib/tawk";
import { cn } from "@/lib/utils";
import "@/styles/index.css";
import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata, Viewport } from "next";
import { ReactNode, Suspense } from "react";
import { bodyFont, headingFont, monoFont } from "./fonts";
import Providers from "./providers";

const gaId = process.env.GA_MEASUREMENT_ID;
const hasChat =
  process.env.NEXT_PUBLIC_TAWK_PROPERTY_ID &&
  process.env.NEXT_PUBLIC_TAWK_WIDGET_ID;

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html lang="en">
    <head>
      <meta name="apple-mobile-web-app-title" content={site.name} />
    </head>
    <body
      className={cn(headingFont.variable, bodyFont.variable, monoFont.variable)}
    >
      <Providers>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Suspense>
          <MeetingModal />
          {hasChat && <TawkChat />}
        </Suspense>
      </Providers>
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={websiteJsonLd()} />
    </body>
    {gaId && <GoogleAnalytics gaId={gaId} />}
  </html>
);

export default RootLayout;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...pageMetadata({ path: "/" }),
  title: {
    default: "HypoMatrix: Web, Mobile & AI App Development Agency",
    template: `%s | ${site.name}`,
  },
  applicationName: site.name,
};

export const viewport: Viewport = {
  themeColor: "#100e0e",
};
