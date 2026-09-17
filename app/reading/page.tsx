import ReadingSection from "@/components/ReadingSection";
import SharedPageHeading from "@/components/SharedPageHeading";
import { reading } from "@/data/reading";

export default function ReadingPage() {
  return (
    <div className="pb-10">
      <SharedPageHeading
        description="Links to things I like and want to share."
        eyebrow="Library"
        title="Library"
      />
      <ReadingSection items={reading.library} title="Links" />
    </div>
  );
}
