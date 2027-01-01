import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { SelectedWorks } from "@/components/SelectedWorks";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#09090B] text-[#FAFAFA]">
      <Navbar />
      <HeroSection />
      <SelectedWorks />
      <AboutSection />
      <ContactSection />
    </main>
  );
}
