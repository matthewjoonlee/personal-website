import Hero from "@/components/Hero";
import Currently from "@/components/Currently";
import AboutContent from "@/components/AboutContent";
import HomeScrollLine from "@/components/HomeScrollLine";

export default function HomePage() {
  return (
    <div className="relative">
      <HomeScrollLine />
      <Hero />
      <AboutContent />
      <Currently />
    </div>
  );
}
