import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Users, Target, Award, Heart } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Innovation First",
    description: "We stay at the cutting edge of technology to deliver solutions that give you a competitive advantage.",
  },
  {
    icon: Users,
    title: "Client Partnership",
    description: "Your success is our success. We work collaboratively to understand your goals and exceed expectations.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We maintain the highest standards in code quality, security, and performance across all projects.",
  },
  {
    icon: Heart,
    title: "Ethical Technology",
    description: "We build responsible solutions that prioritize privacy, security, and positive social impact.",
  },
];

const team = [
  { name: "Sarah Chen", role: "CEO & Co-founder", expertise: "Product Strategy" },
  { name: "Marcus Rodriguez", role: "CTO", expertise: "Blockchain Architecture" },
  { name: "Aisha Patel", role: "Head of AI", expertise: "Machine Learning" },
  { name: "James Kim", role: "Lead Engineer", expertise: "Full-stack Development" },
];

const About = () => {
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
                About <span className="text-gradient">TechFlow</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                We're a team of engineers, designers, and strategists building the future of digital products.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Statement */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <Card className="glass-card border-white/10 p-12 max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-6 text-center">Our Mission</h2>
              <p className="text-lg text-muted-foreground text-center leading-relaxed">
                We empower businesses to harness emerging technologies—from Web3 and blockchain to AI and machine learning—creating 
                solutions that are not only technically sophisticated but also deliver measurable business value. Our approach combines 
                deep technical expertise with strategic thinking to help you navigate the complex landscape of modern technology.
              </p>
            </Card>
          </div>
        </section>

        {/* Values */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12">
              Our <span className="text-gradient">Values</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <Card
                    key={value.title}
                    className="glass-card border-white/10 hover-lift hover:border-primary/50 transition-all p-6 space-y-4 text-center"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="inline-flex p-4 rounded-lg bg-primary/10 border border-primary/20">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold">{value.title}</h3>
                    <p className="text-muted-foreground text-sm">{value.description}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-12 pb-24">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12">
              Meet the <span className="text-gradient">Team</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {team.map((member, index) => (
                <Card
                  key={member.name}
                  className="glass-card border-white/10 hover-lift hover:border-primary/50 transition-all p-6 space-y-4 text-center"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-24 h-24 mx-auto rounded-full bg-gradient-primary" />
                  <div>
                    <h3 className="text-xl font-bold">{member.name}</h3>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
                    <p className="text-xs text-primary mt-2">{member.expertise}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-24 bg-gradient-subtle">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <div className="text-center space-y-2">
                <div className="text-4xl md:text-5xl font-bold text-gradient">500+</div>
                <div className="text-muted-foreground">Projects</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-4xl md:text-5xl font-bold text-gradient">50+</div>
                <div className="text-muted-foreground">Clients</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-4xl md:text-5xl font-bold text-gradient">8+</div>
                <div className="text-muted-foreground">Years</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-4xl md:text-5xl font-bold text-gradient">98%</div>
                <div className="text-muted-foreground">Satisfaction</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;