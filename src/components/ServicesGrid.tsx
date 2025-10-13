import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Blocks, DollarSign, Brain, Sparkles } from "lucide-react";
import web3Image from "@/assets/web3-service.jpg";
import fintechImage from "@/assets/fintech-service.jpg";
import aiImage from "@/assets/ai-service.jpg";
import digitalImage from "@/assets/digital-service.jpg";

const services = [
  {
    icon: Blocks,
    title: "Web3 Solutions",
    description: "Smart contracts, DeFi platforms, wallet integrations, and blockchain consulting for the decentralized future.",
    image: web3Image,
    highlights: ["Smart Contracts", "DeFi Platforms", "NFT Marketplaces"],
  },
  {
    icon: DollarSign,
    title: "FinTech Development",
    description: "Secure payment systems, banking applications, and compliance-ready financial software that scales.",
    image: fintechImage,
    highlights: ["Payment Gateways", "Banking Apps", "PCI Compliance"],
  },
  {
    icon: Brain,
    title: "AI & ML Engineering",
    description: "Machine learning models, predictive analytics, natural language processing, and intelligent automation.",
    image: aiImage,
    highlights: ["ML Models", "NLP Solutions", "Automation"],
  },
  {
    icon: Sparkles,
    title: "Digital Solutions",
    description: "Custom web and mobile applications, cloud architecture, DevOps, and modern software engineering.",
    image: digitalImage,
    highlights: ["Web Apps", "Mobile Apps", "Cloud Architecture"],
  },
];

const ServicesGrid = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            End-to-end solutions tailored to your business needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={service.title}
                className="group relative overflow-hidden glass-card border-white/10 hover-lift hover:border-primary/50 transition-all"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {service.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="px-3 py-1 rounded-full text-xs bg-muted text-muted-foreground"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>

                  <Button variant="link" className="p-0 h-auto" asChild>
                    <Link to="/services" className="flex items-center gap-2">
                      Learn More
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Button variant="hero" size="lg" asChild>
            <Link to="/services">View All Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;