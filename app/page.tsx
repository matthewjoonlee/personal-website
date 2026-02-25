import Hero from "@/components/Hero";
import Currently from "@/components/Currently";
import AboutContent from "@/components/AboutContent";

export default function HomePage() {
  return (
    <div className="relative">
      <Hero />
      <AboutContent />
      <Currently />
    </div>
  );
}
