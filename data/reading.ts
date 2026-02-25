export type ReadingItem = {
  title: string;
  author?: string;
  host?: string;
  link?: string;
};

export const reading = {
  books: [
    {
      title: "Common Stocks and Uncommon Profits",
      author: "Philip A. Fisher"
    },
    {
      title: "Engines That Move Markets",
      author: "Alasdair Nairn"
    },
    {
      title: "How to Win Friends & Influence People",
      author: "Dale Carnegie"
    }
  ] as ReadingItem[],

  essaysAndWebsites: [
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
    }
  ] as ReadingItem[],

  podcasts: [
    {
      title: "Lenny's Podcast",
      host: "Lenny Rachitsky"
    },
    {
      title: "The Bible in a Year",
      host: "Fr. Mike Schmitz"
    }
  ] as ReadingItem[],

  marketsAndTools: [
    {
      title: "TLDR"
    },
    {
      title: "TLDR AI"
    },
    {
      title: "Tech Brew"
    },
    {
      title: "Brew Markets"
    },
    {
      title: "a16z Fintech"
    },
    {
      title: "a16z Growth"
    }
  ] as ReadingItem[]
};
