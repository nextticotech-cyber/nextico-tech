import web3Img from "@/assets/web3-service.jpg";
import fintechImg from "@/assets/fintech-service.jpg";
import aiImg from "@/assets/ai-service.jpg";
import engineeringImg from "@/assets/digital-service.jpg";

export const categoryImages: Record<string, string> = {
  "Web3": web3Img,
  "FinTech": fintechImg,
  "AI/ML": aiImg,
  "Engineering": engineeringImg,
};

export interface BlogSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogPost {
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  slug: string;
  sections: BlogSection[];
}

export const blogPosts: BlogPost[] = [
  {
    title: "The Future of Decentralized Finance",
    excerpt: "Exploring how DeFi is revolutionizing traditional banking and what it means for the future of finance.",
    author: "Sarah Chen",
    date: "2025-10-01",
    readTime: "8 min read",
    category: "Web3",
    slug: "future-of-defi",
    sections: [
      {
        heading: "Why DeFi matters",
        paragraphs: [
          "Decentralized finance replaces intermediaries with transparent, programmable protocols. Lending, trading and saving can happen around the clock, without a bank deciding who gets access and who doesn't.",
          "For users, that means lower fees and faster settlement. For businesses, it means new ways to move and manage capital with far less operational friction.",
        ],
      },
      {
        heading: "Where traditional banking meets DeFi",
        paragraphs: [
          "Established institutions are no longer watching from the sidelines. Tokenized assets, on-chain settlement and stablecoin payment rails are moving from pilots into production.",
          "The most promising products blend both worlds: the reach and trust of regulated entities with the efficiency and composability of public blockchains.",
        ],
      },
      {
        heading: "The challenges ahead",
        paragraphs: [
          "Smart contract risk, oracle manipulation and unclear regulation remain the biggest barriers to mainstream adoption. Teams that invest early in audits, monitoring and compliance tooling will be best placed to earn user trust.",
        ],
      },
      {
        heading: "What to build next",
        paragraphs: [
          "Expect growth in real-world asset tokenization, account abstraction for simpler wallets, and cross-chain liquidity. The winners will be products that hide the complexity of the chain and put a smooth user experience first.",
        ],
      },
    ],
  },
  {
    title: "Building Secure FinTech Applications",
    excerpt: "Best practices for developing financial applications that prioritize security and compliance.",
    author: "Marcus Rodriguez",
    date: "2025-09-28",
    readTime: "6 min read",
    category: "FinTech",
    slug: "secure-fintech-apps",
    sections: [
      {
        heading: "Security is a product feature",
        paragraphs: [
          "In financial software, a single breach can end customer trust overnight. Security has to be designed in from the first sprint, not added before launch.",
        ],
      },
      {
        heading: "Core practices",
        paragraphs: [
          "Encrypt data in transit and at rest, enforce least-privilege access, and keep secrets out of code and logs. Use strong authentication, including multi-factor and device binding, for every sensitive action.",
          "Treat every dependency as part of your attack surface. Automated scanning, pinned versions and regular patching catch most known issues before attackers do.",
        ],
      },
      {
        heading: "Compliance without the pain",
        paragraphs: [
          "Standards such as PCI DSS, SOC 2 and regional data-protection laws are far easier to meet when audit trails, data retention and access reviews are automated from day one.",
        ],
      },
      {
        heading: "Monitor, test, repeat",
        paragraphs: [
          "Combine penetration testing with continuous monitoring and anomaly detection. Fraud patterns change quickly, so your defences need a feedback loop, not a one-time checklist.",
        ],
      },
    ],
  },
  {
    title: "AI in Customer Experience",
    excerpt: "How artificial intelligence is transforming customer support and engagement strategies.",
    author: "Aisha Patel",
    date: "2025-09-25",
    readTime: "7 min read",
    category: "AI/ML",
    slug: "ai-customer-experience",
    sections: [
      {
        heading: "Beyond the chatbot",
        paragraphs: [
          "Modern AI assistants can understand context, look up account data and resolve many requests end to end. The result is faster answers for customers and fewer repetitive tickets for support teams.",
        ],
      },
      {
        heading: "Personalization at scale",
        paragraphs: [
          "Models that learn from behaviour can recommend the right product, content or next step for each person. Done well, it feels like a helpful concierge rather than a generic funnel.",
        ],
      },
      {
        heading: "Keep humans in the loop",
        paragraphs: [
          "The best experiences pair automation with smooth hand-offs to people. Give agents the conversation history and suggested replies, and let customers reach a human whenever they ask.",
        ],
      },
      {
        heading: "Measuring success",
        paragraphs: [
          "Track resolution rate, time to first response and customer satisfaction, not just deflection. If automation raises satisfaction as well as speed, you are on the right path.",
        ],
      },
    ],
  },
  {
    title: "Scaling Microservices Architecture",
    excerpt: "Lessons learned from building and scaling microservices for high-traffic applications.",
    author: "James Kim",
    date: "2025-09-20",
    readTime: "10 min read",
    category: "Engineering",
    slug: "scaling-microservices",
    sections: [
      {
        heading: "Start with clear boundaries",
        paragraphs: [
          "Microservices pay off when each service owns a well-defined business capability and its own data. Splitting too early, or along technical layers, creates a distributed monolith that is harder to run than what you started with.",
        ],
      },
      {
        heading: "Design for failure",
        paragraphs: [
          "Networks fail and dependencies slow down. Timeouts, retries with backoff, circuit breakers and idempotent operations keep one struggling service from taking down the rest.",
        ],
      },
      {
        heading: "Observability is not optional",
        paragraphs: [
          "Distributed tracing, structured logs and service-level metrics let you find the one slow call among hundreds. Invest in them before traffic grows, not after the first incident.",
        ],
      },
      {
        heading: "Scale the team, not just the system",
        paragraphs: [
          "Automated pipelines, shared platform tooling and clear ownership let teams ship independently. The architecture should reflect how your organization works, and vice versa.",
        ],
      },
    ],
  },
  {
    title: "Smart Contract Security Audits",
    excerpt: "Essential checklist for auditing smart contracts and preventing common vulnerabilities.",
    author: "Marcus Rodriguez",
    date: "2025-09-15",
    readTime: "9 min read",
    category: "Web3",
    slug: "smart-contract-security",
    sections: [
      {
        heading: "Why audits matter",
        paragraphs: [
          "Deployed contracts are public and usually immutable, and they often hold real value. A single overlooked bug can be exploited within minutes of launch.",
        ],
      },
      {
        heading: "Common vulnerabilities",
        paragraphs: [
          "Reentrancy, missing access control, integer edge cases, unchecked external calls and price-oracle manipulation account for a large share of real-world exploits. Check each one explicitly rather than relying on a general read-through.",
        ],
      },
      {
        heading: "An audit checklist",
        paragraphs: [
          "Review the specification first so you know what the code is meant to do. Then combine automated static analysis, fuzzing and invariant tests with a careful manual review of every privileged function and upgrade path.",
        ],
      },
      {
        heading: "After the audit",
        paragraphs: [
          "Fix findings, re-test, and publish the report. Add monitoring, a bug bounty and an incident plan, because security does not end at deployment.",
        ],
      },
    ],
  },
  {
    title: "Machine Learning in Production",
    excerpt: "Challenges and solutions for deploying ML models to production at scale.",
    author: "Aisha Patel",
    date: "2025-09-10",
    readTime: "11 min read",
    category: "AI/ML",
    slug: "ml-in-production",
    sections: [
      {
        heading: "The gap between notebook and production",
        paragraphs: [
          "A model that scores well offline can still fail in production. Real data is messier, latency budgets are tight, and the cost of a wrong prediction is real.",
        ],
      },
      {
        heading: "Build a reliable pipeline",
        paragraphs: [
          "Version your data, code and models together so every result is reproducible. Automate training, validation and deployment, and gate releases on clear quality thresholds.",
        ],
      },
      {
        heading: "Watch for drift",
        paragraphs: [
          "The world changes, and so does the data your model sees. Monitor input distributions and prediction quality, and trigger retraining when performance slips.",
        ],
      },
      {
        heading: "Roll out safely",
        paragraphs: [
          "Use shadow deployments, canary releases and A/B tests to compare a new model against the current one before it takes full traffic. Always keep a fast rollback path.",
        ],
      },
    ],
  },
];

export const getPostBySlug = (slug?: string) =>
  blogPosts.find((post) => post.slug === slug);
