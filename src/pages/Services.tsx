import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Blocks, DollarSign, Brain, Sparkles, Cloud, Shield, Zap, Code } from "lucide-react";

const services = [
  {
    icon: Blocks,
    title: "Web3 & Blockchain",
    description: "Build decentralized applications with smart contracts, DeFi protocols, NFT marketplaces, and wallet integrations.",
    features: ["Smart Contract Development", "DeFi Platforms", "NFT Marketplaces", "Wallet Integration", "Blockchain Consulting"],
    techStack: ["Solidity", "Ethereum", "Web3.js", "IPFS", "Polygon"],
  },
  {
    icon: DollarSign,
    title: "FinTech Solutions",
    description: "Enterprise-grade financial software with secure payment processing, banking apps, and compliance management.",
    features: ["Payment Gateways", "Banking Applications", "PCI Compliance", "KYC/AML Systems", "Trading Platforms"],
    techStack: ["Node.js", "PostgreSQL", "Stripe", "Plaid", "AWS"],
  },
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description: "Transform data into intelligence with custom ML models, NLP solutions, and intelligent automation.",
    features: ["Custom ML Models", "Natural Language Processing", "Computer Vision", "Predictive Analytics", "MLOps"],
    techStack: ["Python", "TensorFlow", "PyTorch", "OpenAI", "Hugging Face"],
  },
  {
    icon: Sparkles,
    title: "Custom Web & Mobile Apps",
    description: "Beautiful, responsive applications built with modern frameworks and best practices.",
    features: ["React/Next.js Apps", "Mobile Development", "Progressive Web Apps", "Real-time Features", "API Development"],
    techStack: ["React", "React Native", "TypeScript", "Node.js", "GraphQL"],
  },
  {
    icon: Cloud,
    title: "Cloud Architecture",
    description: "Scalable infrastructure design, migration, and optimization for modern cloud platforms.",
    features: ["Cloud Migration", "Infrastructure as Code", "Serverless Architecture", "Auto-scaling", "Cost Optimization"],
    techStack: ["AWS", "Azure", "GCP", "Terraform", "Kubernetes"],
  },
  {
    icon: Shield,
    title: "Security & Compliance",
    description: "Comprehensive security audits, penetration testing, and compliance consulting.",
    features: ["Security Audits", "Penetration Testing", "GDPR Compliance", "SOC 2", "Smart Contract Audits"],
    techStack: ["OWASP", "Burp Suite", "Nessus", "Slither", "MythX"],
  },
  {
    icon: Zap,
    title: "DevOps & CI/CD",
    description: "Streamline development with automated pipelines, monitoring, and infrastructure management.",
    features: ["CI/CD Pipelines", "Container Orchestration", "Monitoring & Logging", "Infrastructure Automation", "GitOps"],
    techStack: ["Docker", "Kubernetes", "Jenkins", "GitHub Actions", "Prometheus"],
  },
  {
    icon: Code,
    title: "API Development",
    description: "Robust, scalable APIs with comprehensive documentation and modern architecture patterns.",
    features: ["RESTful APIs", "GraphQL", "WebSocket", "API Gateway", "Microservices"],
    techStack: ["Node.js", "Express", "Apollo", "Kong", "Redis"],
  },
];

const Services = () => {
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
                Our <span className="text-gradient">Services</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Comprehensive technology solutions from concept to deployment. We partner with you to build products that scale.
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-12 pb-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <Card
                    key={service.title}
                    className="glass-card border-white/10 hover-lift hover:border-primary/50 transition-all p-8 space-y-6"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 shrink-0">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold mb-2">{service.title}</h2>
                        <p className="text-muted-foreground">{service.description}</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
                        Key Features
                      </h3>
                      <ul className="space-y-2">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-sm">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-white/10">
                      <h3 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
                        Tech Stack
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {service.technologyStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded-full text-xs bg-muted text-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>

            <div className="text-center mt-12">
              <Button variant="hero" size="lg" asChild>
                <Link to="/contact">Get Started</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Services;