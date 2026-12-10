import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";

const Terms = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24">
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="text-center space-y-4 mb-12">
                <h1 className="text-5xl font-bold">
                  Terms of <span className="text-gradient">Service</span>
                </h1>
                <p className="text-muted-foreground">Last updated: October 9, 2025</p>
              </div>

              <Card className="glass-card border-white/10 p-8 md:p-12 space-y-6">
                <section className="space-y-4">
                  <h2 className="text-2xl font-bold">Agreement to Terms</h2>
                  <p className="text-muted-foreground">
                    By accessing or using Nextico's services, you agree to be bound by these Terms of Service. If you disagree with any part of these terms, you may not access our services.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold">Services</h2>
                  <p className="text-muted-foreground">
                    Nextico provides technology consulting, software development, and related services. The specific scope of services will be detailed in individual service agreements.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold">Intellectual Property</h2>
                  <p className="text-muted-foreground">
                    Unless otherwise specified in a service agreement:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li>All deliverables created for clients remain client property</li>
                    <li>Pre-existing Nextico intellectual property remains our property</li>
                    <li>Custom solutions may include both client-owned and licensed components</li>
                  </ul>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold">Confidentiality</h2>
                  <p className="text-muted-foreground">
                    Both parties agree to maintain confidentiality of proprietary information shared during the course of engagement. Specific confidentiality terms will be outlined in Non-Disclosure Agreements where applicable.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold">Payment Terms</h2>
                  <p className="text-muted-foreground">
                    Payment terms, rates, and schedules will be specified in individual service agreements. Late payments may be subject to interest charges as permitted by law.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold">Limitation of Liability</h2>
                  <p className="text-muted-foreground">
                    To the maximum extent permitted by law, Nextico shall not be liable for indirect, incidental, special, consequential, or punitive damages resulting from your use of our services.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold">Termination</h2>
                  <p className="text-muted-foreground">
                    Either party may terminate services according to the terms specified in the service agreement. Termination provisions will include notice periods and final payment terms.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold">Contact Information</h2>
                  <p className="text-muted-foreground">
                    For questions about these Terms of Service, contact us at:
                    <br />
                    Email: legal@nextico.technology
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

export default Terms;