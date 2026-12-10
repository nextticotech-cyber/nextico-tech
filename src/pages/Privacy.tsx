import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";

const Privacy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24">
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="text-center space-y-4 mb-12">
                <h1 className="text-5xl font-bold">
                  Privacy <span className="text-gradient">Policy</span>
                </h1>
                <p className="text-muted-foreground">Last updated: October 9, 2025</p>
              </div>

              <Card className="glass-card border-white/10 p-8 md:p-12 space-y-6">
                <section className="space-y-4">
                  <h2 className="text-2xl font-bold">Introduction</h2>
                  <p className="text-muted-foreground">
                    Nextico ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold">Information We Collect</h2>
                  <p className="text-muted-foreground">
                    We collect information that you provide directly to us, including:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li>Name, email address, and contact information</li>
                    <li>Company information and job title</li>
                    <li>Communications and correspondence</li>
                    <li>Technical data and usage information</li>
                  </ul>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold">How We Use Your Information</h2>
                  <p className="text-muted-foreground">
                    We use the information we collect to:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li>Provide, maintain, and improve our services</li>
                    <li>Respond to your inquiries and support requests</li>
                    <li>Send you technical notices and updates</li>
                    <li>Analyze usage patterns and optimize our platform</li>
                  </ul>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold">Data Security</h2>
                  <p className="text-muted-foreground">
                    We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no internet transmission is completely secure.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold">Your Rights</h2>
                  <p className="text-muted-foreground">
                    You have the right to access, update, or delete your personal information. Contact us at privacy@nextico.technology to exercise these rights.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold">Contact Us</h2>
                  <p className="text-muted-foreground">
                    If you have questions about this Privacy Policy, please contact us at:
                    <br />
                    Email: privacy@nextico.technology
                    <br />
                    Address: 123 Tech Street, San Francisco, CA 94102
                  </p>
                </section>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Privacy;