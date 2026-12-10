import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, Users, DollarSign, Zap } from "lucide-react";

const caseStudies = [
  {
    title: "DeFi Trading Platform",
    client: "CryptoTrade Inc.",
    category: "Web3 & Blockchain",
    challenge: "Build a high-performance decentralized trading platform capable of handling millions in daily volume with sub-second trade execution.",
    solution: "Implemented a hybrid architecture combining Layer 2 scaling solutions with custom smart contracts for order matching and liquidity pools.",
    results: [
      { icon: TrendingUp, label: "Trading Volume", value: "$2B+ monthly" },
      { icon: Users, label: "Active Users", value: "50K+" },
      { icon: Zap, label: "Trade Speed", value: "<500ms" },
    ],
    techStack: ["Solidity", "Ethereum", "Polygon", "React", "Node.js"],
    color: "from-purple-500 to-blue-500",
  },
  {
    title: "Mobile Banking Application",
    client: "FinanceFlow",
    category: "FinTech",
    challenge: "Create a mobile-first banking experience with biometric security, real-time transactions, and comprehensive financial management tools.",
    solution: "Developed native iOS and Android apps with end-to-end encryption, AI-powered insights, and seamless integration with existing banking infrastructure.",
    results: [
      { icon: Users, label: "Downloads", value: "1M+ in 6 months" },
      { icon: TrendingUp, label: "App Rating", value: "4.8★" },
      { icon: DollarSign, label: "Transactions", value: "10M+ monthly" },
    ],
    techStack: ["React Native", "Node.js", "PostgreSQL", "AWS", "Plaid"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "AI Customer Support Platform",
    client: "TechSupport AI",
    category: "AI & Machine Learning",
    challenge: "Reduce customer support response times while maintaining high satisfaction through intelligent automation and natural language understanding.",
    solution: "Built a custom NLP model with context-aware responses, sentiment analysis, and seamless handoff to human agents when needed.",
    results: [
      { icon: Zap, label: "Response Time", value: "70% faster" },
      { icon: TrendingUp, label: "Accuracy", value: "95%" },
      { icon: DollarSign, label: "Cost Savings", value: "$500K annually" },
    ],
    techStack: ["Python", "TensorFlow", "OpenAI GPT", "React", "FastAPI"],
    color: "from-cyan-500 to-purple-500",
  },
  {
    title: "E-commerce Platform Redesign",
    client: "ShopNow",
    category: "Web Development",
    challenge: "Modernize legacy e-commerce platform to improve performance, conversion rates, and mobile experience.",
    solution: "Rebuilt with modern JAMstack architecture, implemented progressive web app features, and optimized checkout flow.",
    results: [
      { icon: TrendingUp, label: "Conversion Rate", value: "+45%" },
      { icon: Zap, label: "Page Load", value: "2.1s avg" },
      { icon: DollarSign, label: "Revenue Increase", value: "+$3M annually" },
    ],
    techStack: ["Next.js", "Shopify", "Tailwind CSS", "Vercel", "Stripe"],
    color: "from-pink-500 to-orange-500",
  },
];

const CaseStudies = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24">
        {/* Hero Section */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-hero opacity-20 animate-gradient" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-in-up">
              <h1 className="text-5xl md:text-6xl font-bold">
                Case <span className="text-gradient">Studies</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Real results from real projects. Explore how we've helped businesses transform with technology.
              </p>
            </div>
          </div>
        </section>

        {/* Case Studies */}
        <section className="py-12 pb-24">
          <div className="container mx-auto px-4 space-y-16">
            {caseStudies.map((study, index) => (
              <Card
                key={study.title}
                className="glass-card border-white/10 hover:border-primary/50 transition-all overflow-hidden"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`h-2 bg-gradient-to-r ${study.color}`} />
                
                <div className="p-8 md:p-12 space-y-8">
                  {/* Header */}
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-4">
                      <span className="px-3 py-1 rounded-full text-xs bg-muted">{study.category}</span>
                      <span className="text-muted-foreground">{study.client}</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold">{study.title}</h2>
                  </div>

                  {/* Challenge & Solution */}
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <h3 className="text-lg font-semibold text-primary">Challenge</h3>
                      <p className="text-muted-foreground">{study.challenge}</p>
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-lg font-semibold text-secondary">Solution</h3>
                      <p className="text-muted-foreground">{study.solution}</p>
                    </div>
                  </div>

                  {/* Results */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Key Results</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {study.results.map((result) => {
                        const Icon = result.icon;
                        return (
                          <div
                            key={result.label}
                            className="flex items-start gap-4 p-4 rounded-lg bg-muted/50"
                          >
                            <Icon className="w-6 h-6 text-primary shrink-0 mt-1" />
                            <div>
                              <div className="text-2xl font-bold">{result.value}</div>
                              <div className="text-sm text-muted-foreground">{result.label}</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Tech Stack */}
                  <div className="space-y-4 pt-6 border-t border-white/10">
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                      Technologies Used
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {study.technologyStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full text-xs bg-muted text-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="hero" size="lg" asChild>
              <a href="/contact">Start Your Project</a>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CaseStudies;