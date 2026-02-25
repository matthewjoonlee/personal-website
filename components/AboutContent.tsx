import Link from "next/link";

const interests = [
  "Stablecoins",
  "Fintech",
  "Prediction markets",
  "Market structure inefficiencies",
  "Arbitrage",
  "Deep-value investing",
  "The Dodgers"
];

export default function AboutContent() {
  return (
    <div className="pb-10">
      <section className="section-spacing pb-8">
        <p className="eyebrow">About</p>
        <h1 className="font-heading pt-3 text-5xl">About Me</h1>
        <p className="max-w-3xl pt-6 text-lg leading-relaxed">
          Hi, my name is Matthew Lee. I am a junior at the University of Notre Dame studying Computer Science with
          minors in Business and Theology. I live in O&apos;Neill Family Hall on campus and I am originally from Santa
          Clarita, California.
        </p>
        <p className="max-w-3xl pt-5 text-lg leading-relaxed">
          I am passionate about building and scaling high-impact, user-first products in fast-paced environments that
          create value for both customers and the business. I am especially interested in AI products and the
          intersection of product management, fintech, startups, and venture capital.
        </p>
        <div className="flex flex-wrap gap-3 pt-6">
          <Link className="button-base" href="/projects">
            See my projects
          </Link>
        </div>
      </section>

      <section className="section-spacing border-t border-appLine pt-10">
        <h2 className="font-heading text-3xl">Interests</h2>
        <div className="grid gap-3 pt-6 sm:grid-cols-2 lg:grid-cols-3">
          {interests.map((interest) => (
            <p className="soft-panel rounded-xl px-4 py-3" key={interest}>
              {interest}
            </p>
          ))}
        </div>
      </section>
    </div>
  );
}
