import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";

export function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-black">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
      </main>
    </div>
  );
}
