import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, TrendingUp } from "lucide-react";

const caseStudies = [
  {
    title: "DeFi Trading Platform",
    client: "CryptoTrade Inc.",
    category: "Web3",
    result: "300% increase in trading volume",
    metrics: { users: "50K+", volume: "$2B+", uptime: "99.9%" },
    color: "from-purple-500 to-blue-500",
  },
  {
    title: "Mobile Banking App",
    client: "FinanceFlow",
    category: "FinTech",
    result: "1M+ downloads in 6 months",
    metrics: { downloads: "1M+", rating: "4.8★", transactions: "10M+" },
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "AI Customer Support",
    client: "TechSupport AI",
    category: "AI/ML",
    result: "70% reduction in response time",
    metrics: { accuracy: "95%", saved: "$500K", tickets: "100K+" },
    color: "from-cyan-500 to-purple-500",
  },
];

const CaseStudiesPreview = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-subtle" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 space-y-4 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold">
            Success <span className="text-gradient">Stories</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real results from real projects
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <Card
              key={study.title}
              className="group glass-card border-white/10 hover-lift hover:border-primary/50 transition-all p-6 space-y-4"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`h-2 w-20 rounded-full bg-gradient-to-r ${study.color}`} />
              
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="px-2 py-1 rounded bg-muted text-xs">{study.category}</span>
                  <span>{study.client}</span>
                </div>
                <h3 className="text-xl font-bold">{study.title}</h3>
              </div>

              <div className="flex items-center gap-2 text-primary">
                <TrendingUp className="w-5 h-5" />
                <span className="font-semibold">{study.result}</span>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
                {Object.entries(study.metrics).map(([key, value]) => (
                  <div key={key} className="text-center">
                    <div className="font-bold text-lg">{value}</div>
                    <div className="text-xs text-muted-foreground capitalize">{key}</div>
                  </div>
                ))}
              </div>

              <Button variant="link" className="p-0 h-auto w-full justify-start" asChild>
                <Link to="/case-studies" className="flex items-center gap-2">
                  Read Case Study
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="hero" size="lg" asChild>
            <Link to="/case-studies">View All Case Studies</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesPreview;