import ReadingSection from "@/components/ReadingSection";
import SharedPageHeading from "@/components/SharedPageHeading";
import { reading } from "@/data/reading";

export default function ReadingPage() {
  return (
    <div className="pb-10">
      <SharedPageHeading
        description="What I am looking at right now across startups, product themes, fintech infrastructure, and market behavior."
        eyebrow="Looking At / Watching"
        title="What I am Watching"
      />
      <ReadingSection items={reading.startups} title="Startups / Companies" />
      <ReadingSection items={reading.content} title="Content" />
      <ReadingSection items={reading.ideas} title="Ideas" />
    </div>
  );
}
