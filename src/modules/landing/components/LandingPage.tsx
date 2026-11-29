import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { FeaturesSection } from "./FeaturesSection";
import { CustomizerSection } from "./CustomizerSection";
import { HowItWorksSection } from "./HowItWorksSection";
import { FaqSection } from "./FaqSection";
import { FooterSection } from "./FooterSection";

export function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-black">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <FeaturesSection />
        <CustomizerSection />
        <HowItWorksSection />
        <FaqSection />
      </main>
      <FooterSection />
    </div>
  );
}
