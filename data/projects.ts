export type SubProjectRecord = {
  title: string;
  date: string;
  preview: string;
  description: string;
  deckLink?: string;
  projectLink?: string;
};

export type ProjectRecord = {
  title: string;
  organization: string;
  date: string;
  preview: string;
  description: string;
  deckLink?: string;
  projectLink?: string;
  subProjects?: SubProjectRecord[];
};

export const projects: ProjectRecord[] = [
  {
    title: "AI Personal Assistant",
    organization: "Independent Project",
    date: "2026-Present",
    preview:
      "A mobile AI personal assistant built around a persistent personal-context layer, RAG, and intelligent model routing.",
    description:
      "Building a mobile AI personal assistant built around a persistent personal-context layer, RAG, and intelligent model routing. The system retrieves relevant information from a user's connected services and dynamically selects the appropriate AI model based on task complexity, latency, privacy, and cost. Smaller or open-source models can handle routine tasks, while more capable models are reserved for complex reasoning and agentic workflows. Specialized agents can then interact with tools such as email, calendars, maps, and commerce APIs to take actions on the user's behalf."
  },
  {
    title: "Prediction Market Intelligence Engine",
    organization: "Independent Project",
    date: "2026-Present",
    preview:
      "A real-time system that aggregates prediction markets across platforms like Kalshi and Polymarket to surface mispriced markets.",
    description:
      "Building a real-time system that aggregates prediction markets across platforms such as Kalshi and Polymarket to identify pricing discrepancies and potentially mispriced markets. The system uses APIs to ingest live market data, normalizes contracts into comparable implied probabilities, and uses embeddings/LLMs to semantically match markets that represent the same or related outcomes. An opportunity-ranking engine accounts for spreads, fees, liquidity, and confidence in market equivalence to surface actionable market insights."
  },
  {
    title: "Vensoc - Stablecoin-Native Social Payments",
    organization: "Independent Project",
    date: "Dec 2025-Present",
    preview:
      "Building a social payment layer designed to reduce repayment friction in small-group transactions, now iterating toward a stablecoin-native architecture.",
    description:
      "Vensoc originated from observing consistent repayment friction in small-group expenses such as rides and events. While existing tools like Venmo enable payments, they lack structured visibility and accountability within micro-groups. I identified that the core issue was behavioral, not transactional. Using Claude and Codex, I developed a web-based MVP optimized for text-first flows, supporting shared expense creation, Venmo deeplinks, and real-time repayment tracking. Early testing showed improved repayment speed through increased visibility. I am now iterating on a stablecoin-based v2 using Coinbase Developer Platform, Base, and Circle, evaluating UX tradeoffs between traditional P2P payments and programmable digital assets.",
    projectLink: "https://vensoc.vercel.app/"
  },
  {
    title: "AI Automation Consultant - Insurance Sales Automation",
    organization: "Independent Consulting",
    date: "2025-Present",
    preview:
      "Designing AI-driven CRM and automation systems to improve lead response time and conversion in insurance sales workflows.",
    description:
      "Working with insurance sales operations, I identified that lead conversion was limited by manual follow-ups, inconsistent CRM logging, and delayed response times. I designed and implemented automated AI workflows using Zapier and REST API integrations with Redtail CRM. These systems automatically capture inbound leads, log data into CRM pipelines, trigger contextual follow-ups, and schedule tasks based on interaction history. By structuring the intake-to-follow-up lifecycle as a product system, I improved response consistency and created scalable automation infrastructure to support ongoing customer acquisition."
  },
  {
    title: "Yelo - Product and Growth",
    organization: "Yelo",
    date: "March 2025-Present",
    preview:
      "Designing and scaling Yelo's social ride experience across product and growth, from feature iteration to campus expansion.",
    description:
      "At Yelo, I work across product and growth to help evolve the platform from a rideshare app into a social ride network for Gen Z. In close collaboration with engineering and design, I designed, built, and iterated on core experiences like the social feed and search page using Figma, Claude, and Cursor. Alongside product execution, I led growth work through 200+ user interviews to uncover friction points and identify high-leverage opportunities, which shaped roadmap priorities, feature sequencing, and go-to-market strategy. These efforts contributed to user expansion of over 1000% across 15+ campuses.",
    projectLink: "https://www.rideyelo.com/"
  },
  {
    title: "Student International Business Council (SIBC)",
    organization: "University of Notre Dame",
    date: "2023-Present",
    preview:
      "Tech Division Director leading semester-long product and strategy collaborations with Palantir, Amazon, Microsoft, and Deloitte.",
    description:
      "As Tech Division Director of Notre Dame's largest student-run organization (1,000+ members), I coordinate cross-functional teams across semester-long projects with leading technology and consulting firms. I scope technical deliverables, structure problem statements, and guide teams through research, modeling, and executive presentations. Through 6+ enterprise collaborations, I have translated ambiguous strategic challenges into product-driven frameworks, emphasizing system architecture, financial modeling, risk mitigation, and user impact. This role blends technical execution with structured leadership and enterprise stakeholder communication.",
    subProjects: [
      {
        title: "Palantir - Power Grid Resilience",
        date: "Fall 2025",
        preview:
          "Modeled grid resilience and designed a Foundry-based dashboard optimizing blackout mitigation strategies.",
        description:
          "Selected among fewer than 5% of applicants, I acted as a bridge between Palantir and Notre Dame to analyze power grid resilience. I modeled Notre Dame's grid in Palantir Ontology, developed PySpark ingestion pipelines to process grid data, and designed an operator dashboard recommending optimized load-shedding strategies using PTDF sensitivities and critical-zone prioritization. The solution incorporated occupancy data and financial exposure to minimize societal impact while enhancing operational efficiency. The project concluded with a presentation to Palantir executives in New York.",
        deckLink: "/decks/sibc/palantir-fall-2025.pdf"
      },
      {
        title: "Deloitte - Augmented Reality Academic Infrastructure",
        date: "Spring 2025",
        preview:
          "Led development of an AR-based academic enhancement system integrated with private cloud infrastructure.",
        description:
          "Led a team of 10 to design and implement an augmented reality tool to enhance student academic experiences. Developed headset and UI mockups using SolidWorks and Figma, and proposed integration into the university's private hybrid cloud infrastructure. The project required addressing deployment feasibility, performance optimization, and data security concerns. We also identified potential reputational, financial, and operational risks and proposed mitigation strategies before presenting our structured recommendation.",
        deckLink: "/decks/sibc/deloitte-spring-2025.pdf"
      },
      {
        title: "Amazon - GenAI Conversion Optimization",
        date: "Fall 2024",
        preview:
          "Designed GenAI-driven personalization concepts leveraging behavioral and social media signals.",
        description:
          "Led a cross-functional team of 10 to design generative AI-powered products aimed at increasing ecommerce conversion rates. Conducted user research analyzing how GenAI and social media influence purchasing behavior, then built Figma mockups and pseudo ML data pipelines demonstrating how personalized recommendation systems could increase engagement. Our proposal projected a 7% conversion increase and was structured around measurable impact and stakeholder feasibility.",
        deckLink: "/decks/sibc/amazon-fall-2024.pdf"
      },
      {
        title: "Microsoft - AIoT Smart Band",
        date: "Spring 2024",
        preview:
          "Developed a smart-band product concept integrating AI and biometric sensors for productivity optimization.",
        description:
          "Selected to participate in a semester-long AIoT collaboration with Microsoft, culminating in a presentation at Microsoft Headquarters. Built a product mockup of a wearable smart band connected to an AI-driven scheduling application that optimizes daily productivity based on biometric signals and energy levels. The project included comprehensive AIoT market analysis, financial modeling, and strategic positioning.",
        deckLink: "/decks/sibc/microsoft-spring-2024.pdf"
      },
      {
        title: "Deloitte - Retail AI Strategy",
        date: "Fall 2023",
        preview:
          "Designed an AI-driven customer outreach and buying experience strategy for a retail footwear company.",
        description:
          "Selected to participate in a semester-long collaboration with Deloitte in Chicago. Formulated a strategic plan for a shoe retailer to utilize artificial intelligence to expand customer outreach and enhance the buying experience. The proposal included risk assessment across financial, operational, and reputational dimensions and outlined a structured AI implementation roadmap.",
        deckLink: "/decks/sibc/deloitte-fall-2023.pdf"
      }
    ]
  },
  {
    title: "Ford - Digital Product Management",
    organization: "Ford Motor Company",
    date: "Summer 2025",
    preview:
      "Led development of an internal LLM chatbot and automated analytics audit systems for the FordPass team.",
    description:
      "As a FordPass Digital Product Management Intern, I reduced onboarding time by 30% by leading the product lifecycle of an internal LLM chatbot designed to centralize team documentation and knowledge across fragmented systems. The tool integrated APIs and structured data pipelines, and iterated based on direct PM feedback loops, generating 500+ internal uses post-launch. I also developed an automated Amplitude audit dashboard using the Amplitude API to identify event coverage gaps, improving QA efficiency by 24% and generating 50+ Jira tickets to resolve analytics tracking issues. Additionally, I organized the FordPass Bug-A-Thon with 35 participants, uncovering 80+ bugs and informing product roadmap priorities."
  },
  {
    title: "NDVC - General Atlantic Value Creation Advisory",
    organization: "Notre Dame Venture Capital",
    date: "Spring 2025",
    preview:
      "Developed a pricing evaluation framework across consumer apps to support value-creation strategy.",
    description:
      "Analyzed pricing strategies of 20 leading consumer applications, evaluating acquisition focus, subscription structures, and behavioral incentives influencing user decision-making. Built a scalable framework for comparing monetization models and identifying strategic opportunities for optimization. Presented structured recommendations for a General Atlantic portfolio company, aligning pricing strategy with growth and retention objectives."
  },
  {
    title: "Consulting Connect - Strategic Expansion Case Competition",
    organization: "University of Notre Dame",
    date: "Spring 2025",
    preview:
      "Led financial expansion proposal for Notre Dame's entrepreneurship center, placing 1st in division.",
    description:
      "Developed and pitched a strategic proposal for expanding Notre Dame's entrepreneurship center, incorporating financial modeling, mission alignment, and community impact considerations. Constructed a detailed valuation model projecting $162M NPV and 67% ROI while ensuring alignment with the university's Catholic mission and surrounding community development goals. Placed 1st in division and 3rd overall.",
    deckLink: "/decks/consulting-connect-case-competition.pdf"
  }
];
