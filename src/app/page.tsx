import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { LoungeBand } from "@/components/LoungeBand";
import { AmbienceStrip } from "@/components/AmbienceStrip";
import { Features } from "@/components/Features";
import { SchoolSection } from "@/components/SchoolSection";
import { ClubSection } from "@/components/ClubSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <LoungeBand />
        <AmbienceStrip />
        <Features />
        <SchoolSection />
        <ClubSection />
      </main>
      <Footer />
    </div>
  );
}
