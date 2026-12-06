import HeroSection from "@/components/HeroSection";
import HomePageLayout from "@/components/HomePageLayout";
import { AboutHosca, ClubsTeaser, EventsTeaser, InterIITSummary } from "@/components/home/HomeSections";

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
