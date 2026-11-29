import Hero from "@/components/sections/Hero";
import ProblemSection from "@/components/sections/ProblemSection";
import MaterialSection from "@/components/sections/MaterialSection";
import JourneySection from "@/components/sections/JourneySection";
import ProductsPreview from "@/components/sections/ProductsPreview";
import ImpactSection from "@/components/sections/ImpactSection";
import StoryTeaser from "@/components/sections/StoryTeaser";
import CtaBanner from "@/components/sections/CtaBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProblemSection />
      <MaterialSection />
      <JourneySection />
      <ProductsPreview />
      <ImpactSection />
      <StoryTeaser />
      <CtaBanner />
    </>
  );
}
