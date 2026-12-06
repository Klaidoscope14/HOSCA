import type { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import HomePageLayout from "@/components/HomePageLayout";
import { AboutHosca, ClubsTeaser, EventsTeaser, InterIITSummary } from "@/components/home/HomeSections";
import { createPageMetadata, siteConfig } from "@/lib/seo";

const homeMeta = createPageMetadata({
  title: siteConfig.name,
  description:
    "HOSCA — House of Socio-Cultural Affairs at IIT Patna. Explore cultural clubs, events, achievements, and campus creativity.",
  path: "/",
  keywords: ["IIT Patna cultural body", "Gymkhana cultural"],
});

export const metadata: Metadata = {
  ...homeMeta,
  title: {
    absolute: siteConfig.name,
  },
  openGraph: {
    ...homeMeta.openGraph,
    title: siteConfig.name,
  },
  twitter: {
    ...homeMeta.twitter,
    title: siteConfig.name,
  },
};

export default function MainPage() {
  return (
    <HomePageLayout>
      <HeroSection />
      <AboutHosca />
      <InterIITSummary />
      <ClubsTeaser />
      <EventsTeaser />
    </HomePageLayout>
  );
}
