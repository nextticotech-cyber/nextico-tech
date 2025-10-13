import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const blogPosts = [
  {
    title: "The Future of Decentralized Finance",
    excerpt: "Exploring how DeFi is revolutionizing traditional banking and what it means for the future of finance.",
    author: "Sarah Chen",
    date: "2025-10-01",
    readTime: "8 min read",
    category: "Web3",
    slug: "future-of-defi",
  },
  {
    title: "Building Secure FinTech Applications",
    excerpt: "Best practices for developing financial applications that prioritize security and compliance.",
    author: "Marcus Rodriguez",
    date: "2025-09-28",
    readTime: "6 min read",
    category: "FinTech",
    slug: "secure-fintech-apps",
  },
  {
    title: "AI in Customer Experience",
    excerpt: "How artificial intelligence is transforming customer support and engagement strategies.",
    author: "Aisha Patel",
    date: "2025-09-25",
    readTime: "7 min read",
    category: "AI/ML",
    slug: "ai-customer-experience",
  },
  {
    title: "Scaling Microservices Architecture",
    excerpt: "Lessons learned from building and scaling microservices for high-traffic applications.",
    author: "James Kim",
    date: "2025-09-20",
    readTime: "10 min read",
    category: "Engineering",
    slug: "scaling-microservices",
  },
  {
    title: "Smart Contract Security Audits",
    excerpt: "Essential checklist for auditing smart contracts and preventing common vulnerabilities.",
    author: "Marcus Rodriguez",
    date: "2025-09-15",
    readTime: "9 min read",
    category: "Web3",
    slug: "smart-contract-security",
  },
  {
    title: "Machine Learning in Production",
    excerpt: "Challenges and solutions for deploying ML models to production at scale.",
    author: "Aisha Patel",
    date: "2025-09-10",
    readTime: "11 min read",
    category: "AI/ML",
    slug: "ml-in-production",
  },
];

const categories = ["All", "Web3", "FinTech", "AI/ML", "Engineering"];

const Blog = () => {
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
                Tech <span className="text-gradient">Insights</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Thought leadership, tutorials, and industry insights from our engineering team.
              </p>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={category === "All" ? "hero" : "glass"}
                  size="sm"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Posts */}
        <section className="py-12 pb-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post, index) => (
                <Card
                  key={post.slug}
                  className="glass-card border-white/10 hover-lift hover:border-primary/50 transition-all overflow-hidden group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="h-48 bg-gradient-primary opacity-20" />
                  
                  <div className="p-6 space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-1 rounded text-xs bg-muted">{post.category}</span>
                    </div>

                    <h3 className="text-xl font-bold group-hover:text-gradient transition-colors">
                      {post.title}
                    </h3>

                    <p className="text-muted-foreground text-sm line-clamp-3">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center gap-4 text-xs text-muted-foreground pt-4 border-t border-white/10">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-sm text-muted-foreground">{post.author}</span>
                      <Button variant="link" className="p-0 h-auto" asChild>
                        <Link to={`/blog/${post.slug}`} className="flex items-center gap-2">
                          Read
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;