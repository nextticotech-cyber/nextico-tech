import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, DollarSign, Clock, Briefcase } from "lucide-react";

const openRoles = [
  {
    title: "Senior Blockchain Developer",
    department: "Engineering",
    location: "Remote / San Francisco",
    type: "Full-time",
    salary: "$150K - $200K",
    description: "Build cutting-edge DeFi protocols and smart contracts on EVM-compatible chains.",
  },
  {
    title: "Machine Learning Engineer",
    department: "AI/ML",
    location: "Remote / New York",
    type: "Full-time",
    salary: "$140K - $190K",
    description: "Develop and deploy ML models for production applications at scale.",
  },
  {
    title: "Full-Stack Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    salary: "$120K - $160K",
    description: "Build modern web applications with React, Node.js, and cloud infrastructure.",
  },
  {
    title: "Product Designer",
    department: "Design",
    location: "Remote / London",
    type: "Full-time",
    salary: "$110K - $150K",
    description: "Create beautiful, intuitive interfaces for complex technical products.",
  },
  {
    title: "DevOps Engineer",
    department: "Infrastructure",
    location: "Remote",
    type: "Full-time",
    salary: "$130K - $170K",
    description: "Manage cloud infrastructure, CI/CD pipelines, and production systems.",
  },
  {
    title: "Security Engineer",
    department: "Security",
    location: "Remote / San Francisco",
    type: "Full-time",
    salary: "$140K - $180K",
    description: "Conduct security audits, penetration testing, and implement security best practices.",
  },
];

const benefits = [
  "Competitive salary and equity",
  "Flexible remote work",
  "Health, dental, and vision insurance",
  "401(k) matching",
  "Unlimited PTO",
  "Learning and development budget",
  "Latest tech equipment",
  "Team retreats and events",
];

const Careers = () => {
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
                Join <span className="text-gradient">TechFlow</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Build the future with a team of world-class engineers, designers, and innovators.
              </p>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Why Work With <span className="text-gradient">Us</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
              {benefits.map((benefit, index) => (
                <Card
                  key={benefit}
                  className="glass-card border-white/10 p-4 text-center hover-lift"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="w-2 h-2 rounded-full bg-primary mx-auto mb-2" />
                  <span className="text-sm">{benefit}</span>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Open Roles */}
        <section className="py-12 pb-24">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Open <span className="text-gradient">Positions</span>
            </h2>
            <div className="max-w-4xl mx-auto space-y-6">
              {openRoles.map((role, index) => (
                <Card
                  key={role.title}
                  className="glass-card border-white/10 hover-lift hover:border-primary/50 transition-all p-6"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                    <div className="space-y-4 flex-1">
                      <div className="space-y-2">
                        <h3 className="text-2xl font-bold">{role.title}</h3>
                        <p className="text-muted-foreground">{role.description}</p>
                      </div>

                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-2">
                          <Briefcase className="w-4 h-4" />
                          {role.department}
                        </span>
                        <span className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          {role.location}
                        </span>
                        <span className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          {role.type}
                        </span>
                        <span className="flex items-center gap-2">
                          <DollarSign className="w-4 h-4" />
                          {role.salary}
                        </span>
                      </div>
                    </div>

                    <Button variant="hero" size="lg" asChild>
                      <a href={`mailto:careers@techflow.com?subject=Application for ${role.title}`}>
                        Apply Now
                      </a>
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            <Card className="glass-card border-white/10 p-8 max-w-4xl mx-auto mt-12 text-center">
              <h3 className="text-xl font-bold mb-4">Don't see the right role?</h3>
              <p className="text-muted-foreground mb-6">
                We're always looking for talented people. Send us your resume and let's talk about how you can contribute.
              </p>
              <Button variant="glass" size="lg" asChild>
                <a href="mailto:careers@techflow.com">Send Your Resume</a>
              </Button>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Careers;