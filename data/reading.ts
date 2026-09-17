export type ReadingItem = {
  title: string;
  author?: string;
  host?: string;
  link?: string;
};

export const reading = {
  library: [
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
    },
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
    }
  ] as ReadingItem[]
};
