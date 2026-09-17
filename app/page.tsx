import Hero from "@/components/Hero";
import Currently from "@/components/Currently";
import Interests from "@/components/Interests";
import AboutContent from "@/components/AboutContent";

export default function HomePage() {
  return (
    <div className="relative">
      <Hero />
      <AboutContent />
      <Currently />
      <Interests />
    </div>
  );
}
