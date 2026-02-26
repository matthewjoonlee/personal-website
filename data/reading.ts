export type ReadingItem = {
  title: string;
  author?: string;
  host?: string;
  link?: string;
};

export const reading = {
  startups: [
    {
      title: "Circle",
      author: "Stablecoin infrastructure",
      link: "https://www.circle.com/"
    },
    {
      title: "Palantir",
      author: "Enterprise data + decision systems",
      link: "https://www.palantir.com/"
    },
    {
      title: "Stripe",
      author: "Payments + financial infrastructure",
      link: "https://stripe.com/"
    },
    {
      title: "Capital One",
      author: "Banking + product-led fintech innovation",
      link: "https://www.capitalone.com/"
    },
    {
      title: "Coinbase",
      author: "Crypto rails + developer platform",
      link: "https://www.coinbase.com/"
    },
    {
      title: "Ramp",
      author: "Finance automation + corporate spend",
      link: "https://ramp.com/"
    },
    {
      title: "Brex",
      author: "Finance stack for modern companies",
      link: "https://www.brex.com/"
    },
    {
      title: "Kalshi",
      author: "Prediction markets platform",
      link: "https://kalshi.com/"
    },
    {
      title: "Polymarket",
      author: "Crypto-native prediction markets",
      link: "https://polymarket.com/"
    },
    {
      title: "Bridge",
      author: "Stablecoin infrastructure",
      link: "https://www.bridge.xyz/"
    }
  ] as ReadingItem[],

  topics: [
    {
      title: "Stablecoin distribution and payment rails",
      author: "How adoption compounds through UX + merchant use cases"
    },
    {
      title: "Market arbitrage and inefficiencies",
      author: "Where fragmented liquidity creates repeatable edge"
    },
    {
      title: "Small to mid-cap deep-value equity opportunities",
      author: "Cash-flow durability, downside asymmetry, and catalysts"
    },
    {
      title: "AI product moats",
      author: "Distribution, workflow lock-in, and data advantages"
    }
  ] as ReadingItem[],

  content: [
    {
      title: "Mispriced Assets",
      author: "Nick Nemeth",
      link: "https://mispricedassets.substack.com/"
    },
    {
      title: "Situational Awareness",
      author: "Leopold Aschenbrenner",
      link: "https://situational-awareness.ai/"
    },
    {
      title: "The Operator's Guide to Opus 4",
      author: "Anthropic / Community",
      link: "https://www.notion.so/The-Operator-s-Guide-to-Opus-4-6-2ffb9abcbe3f8014acfad7fe0c6035ff"
    },
    {
      title: "Claude Prompt Engineering Overview",
      author: "Anthropic",
      link: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview"
    },
    {
      title: "Lenny's Newsletter",
      author: "Product and growth playbooks",
      link: "https://www.lennysnewsletter.com/"
    },
    {
      title: "The Bible in a Year",
      host: "Fr. Mike Schmitz"
    }
  ] as ReadingItem[],

  ideas: [
    {
      title: "Saaspocalypse",
      author:
        "AI-native tools are compressing the value of legacy SaaS layers by shifting advantage from feature breadth to speed, distribution, and workflow-level automation."
    },
    {
      title: "Social Accountability Network",
      author:
        "A behavior-first network model where accountability is embedded into social interactions, using transparent incentives and reputation loops to improve trust and follow-through."
    },
    {
      title: "Markets as Real-Time Truth Engines",
      author:
        "Prediction markets compress incentives and information into probabilities, transforming capital-weighted belief into actionable signals for policymakers, investors, and institutions."
    },
    {
      title: "AI Agents as Economic Actors",
      author:
        "As autonomous agents begin trading and influencing markets, we need identity and observability layers that separate human conviction from synthetic participation."
    },
    {
      title: "Programmable Trust Infrastructure",
      author:
        "The next generation of fintech will encode trust directly into systems, aligning incentives, detecting manipulation, and enabling real-time decisions at institutional scale."
    },
    {
      title: "Decision Systems Over Dashboards",
      author:
        "The next generation of software will not simply visualize data but operationalize it, converting live signals into automated, constraint-aware decisions."
    }
  ] as ReadingItem[]
};
