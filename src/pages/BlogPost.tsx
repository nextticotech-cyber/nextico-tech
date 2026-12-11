import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowLeft, ArrowRight, User } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useEffect } from "react";
import { blogPosts, categoryImages, getPostBySlug } from "@/data/blogPosts";

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = getPostBySlug(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="pt-24">
          <section className="py-32">
            <div className="container mx-auto px-4 text-center space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold">Article not found</h1>
              <p className="text-muted-foreground">
                The article you are looking for doesn't exist or has been moved.
              </p>
              <Button variant="hero" asChild>
                <Link to="/blog">Back to all articles</Link>
              </Button>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  const related = blogPosts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-24">
        <article className="py-12 pb-24">
          <div className="container mx-auto px-4 max-w-3xl space-y-8">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to all articles
            </Link>

            <header className="space-y-4">
              <span className="inline-block px-2 py-1 rounded text-xs bg-muted">{post.category}</span>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">{post.title}</h1>
              <p className="text-lg text-muted-foreground">{post.excerpt}</p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground pt-2">
                <span className="flex items-center gap-1.5">
                  <User className="w-4 h-4" />
                  {post.author}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  {formatDate(post.date)}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  {post.readTime}
                </span>
              </div>
            </header>

            <img
              src={categoryImages[post.category]}
              alt={post.title}
              className="w-full h-64 md:h-96 object-cover rounded-xl border border-white/10"
            />

            <div className="space-y-10">
              {post.sections.map((section) => (
                <section key={section.heading} className="space-y-4">
                  <h2 className="text-2xl font-bold">{section.heading}</h2>
                  {section.paragraphs.map((text, i) => (
                    <p key={i} className="text-muted-foreground leading-relaxed">
                      {text}
                    </p>
                  ))}
                </section>
              ))}
            </div>

            <div className="rounded-xl border border-white/10 bg-muted/20 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-bold">Have a project in mind?</h3>
                <p className="text-sm text-muted-foreground">Talk to our team about building it.</p>
              </div>
              <Button variant="hero" asChild>
                <Link to="/contact">Get in touch</Link>
              </Button>
            </div>
          </div>

          {related.length > 0 && (
            <div className="container mx-auto px-4 mt-20">
              <h2 className="text-2xl font-bold mb-8 text-center">More articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {related.map((p) => (
                  <Link
                    key={p.slug}
                    to={`/blog/${p.slug}`}
                    className="group glass-card border border-white/10 rounded-xl overflow-hidden hover:border-primary/50 transition-all"
                  >
                    <div className="h-36 overflow-hidden">
                      <img
                        src={categoryImages[p.category]}
                        alt={p.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="p-5 space-y-2">
                      <span className="text-xs text-muted-foreground">{p.category}</span>
                      <h3 className="font-bold group-hover:text-primary transition-colors">{p.title}</h3>
                      <span className="flex items-center gap-1 text-sm text-primary">
                        Read <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default BlogPost;
