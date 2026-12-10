import { createFileRoute } from "@tanstack/react-router";

import {
  AboutSection,
  AmenitiesGlanceSection,
  AmenitiesIntroSection,
  AmenitiesMarqueeSection,
  FAQSection,
  GallerySection,
  GolfSection,
  GuestVoicesSection,
  InterludeSection,
  InvitationSection,
  LocationSection,
  OverviewSection,
  ResidencesSection,
  ResortFooter,
  ResortHero,
  ResortNavigation,
  StatementSection,
} from "@/components/sections";
import { OfferPopup } from "@/components/sections/offer-popup";
import { CursorRing } from "@/components/sections/cursor-ring";
import { OwnershipSection } from "@/components/sections/OwnershipSection";
import { Preloader } from "@/components/sections/preloader";
import { useResortMotion } from "@/hooks/use-resort-motion";
import { buildJsonLd, seoLinks, seoMeta, serializeJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: seoMeta(),
    links: seoLinks().map((link) => ({
      ...link,
      fetchPriority:
        "fetchPriority" in link
          ? (link.fetchPriority as "high" | "low" | "auto" | undefined)
          : undefined,
    })),
    scripts: [{ type: "application/ld+json", children: serializeJsonLd(buildJsonLd()) }],
  }),
  component: Index,
});

function Index() {
  useResortMotion();

  return (
    <>
      <Preloader />
      <CursorRing />
      <ResortNavigation />
      <main>
        <ResortHero />
        <AboutSection />
        {/* <OverviewSection /> */}
        <StatementSection />
        <ResidencesSection />
        <OwnershipSection />
        <AmenitiesIntroSection />
        {/* <AmenitiesMarqueeSection /> */}
        <AmenitiesGlanceSection />
        {/* <GolfSection /> */}
        <InterludeSection />
        <GallerySection />
        <LocationSection />
        <GuestVoicesSection />
        <FAQSection />
        <InvitationSection />
      </main>
      <ResortFooter />
      {/* Callback + free membership offer: opens 4s after the page loads, once per visit */}
      <OfferPopup />
    </>
  );
}