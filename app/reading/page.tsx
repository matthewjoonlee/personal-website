import ReadingSection from "@/components/ReadingSection";
import { reading } from "@/data/reading";

export default function ReadingPage() {
  return (
    <div className="pb-10">
      <section className="section-spacing pb-8">
        <p className="eyebrow">Reading</p>
        <h1 className="font-heading pt-3 text-5xl">Notes and Sources</h1>
        <p className="muted max-w-2xl pt-4 leading-relaxed">
          Books, essays, podcasts, and market tools shaping my thinking on products, incentives, and capital markets.
        </p>
      </section>
      <ReadingSection items={reading.books} title="Books" />
      <ReadingSection items={reading.essaysAndWebsites} title="Essays & Websites" />
      <ReadingSection items={reading.podcasts} title="Podcasts" />
      <ReadingSection items={reading.marketsAndTools} title="Markets & Tools" />
    </div>
  );
}
