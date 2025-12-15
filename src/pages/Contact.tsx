import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Contact = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding bg-secondary">
        <div className="container-site">
          <div className="max-w-4xl">
            <p className="text-xs tracking-widest uppercase text-muted-foreground mb-4">
              Contact
            </p>
            <h1 className="mb-8">
              Get in Touch
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Whether you're an Indian client seeking premium interior execution 
              or an international architect looking for a trusted partner in India, 
              we're here to help.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Options */}
      <section className="section-padding bg-background">
        <div className="container-site">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Indian Clients */}
            <div className="bg-secondary p-10 md:p-12">
              <p className="text-xs tracking-widest uppercase text-muted-foreground mb-4">
                For Clients in India
              </p>
              <h2 className="text-2xl md:text-3xl font-medium mb-6">
                Indian Clients
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                If you're based in India and looking for premium interior 
                execution services, we'd love to hear about your project 
                requirements.
              </p>
              <Button variant="architectural" size="lg" asChild className="w-full">
                <Link to="/contact/client">Contact Us</Link>
              </Button>
            </div>

            {/* Global Architects */}
            <div className="bg-foreground text-background p-10 md:p-12">
              <p className="text-xs tracking-widest uppercase text-background/50 mb-4">
                For International Firms
              </p>
              <h2 className="text-2xl md:text-3xl font-medium mb-6">
                Global Architects
              </h2>
              <p className="text-background/70 leading-relaxed mb-8">
                If you're an international architecture firm looking for a 
                reliable execution partner in India, let's discuss how we 
                can collaborate.
              </p>
              <Button variant="outline" size="lg" asChild className="w-full bg-background text-foreground border-background hover:bg-transparent hover:text-background">
                <Link to="/contact/architect">Collaborate With Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
