import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/Layout";
import heroImage from "@/assets/hero-interior.jpg";
import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Luxury modern interior executed in India"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/40" />
        </div>
        
        <div className="container-site relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-background mb-6 animate-slide-up">
              Global Architecture.
              <br />
              Executed in India.
            </h1>
            <p className="text-background/90 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl animate-slide-up delay-100 opacity-0" style={{ animationFillMode: 'forwards' }}>
              We collaborate with international architects to execute high-quality 
              interior projects across India, respecting global design intent with 
              local precision.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-slide-up delay-200 opacity-0" style={{ animationFillMode: 'forwards' }}>
              <Button variant="outline" size="xl" asChild className="bg-background text-foreground border-background hover:bg-transparent hover:text-background">
                <Link to="/contact/client">For Indian Clients</Link>
              </Button>
              <Button variant="outline" size="xl" asChild className="bg-transparent text-background border-background/50 hover:bg-background hover:text-foreground hover:border-background">
                <Link to="/contact/architect">For Global Architects</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-padding bg-background">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs tracking-widest uppercase text-muted-foreground mb-4">
                About Rudra Global Interiors
              </p>
              <h2 className="mb-6">
                Bridging Global Design with Indian Execution
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                We serve as the critical link between international architectural 
                vision and on-ground implementation in India. Our expertise lies 
                in translating complex design intent into precise, high-quality 
                interior execution.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                With deep understanding of both global design standards and local 
                conditions, we ensure that every project maintains its original 
                architectural integrity while being executed with Indian craftsmanship.
              </p>
              <Button variant="minimal" asChild>
                <Link to="/about">Learn More About Us</Link>
              </Button>
            </div>
            <div className="aspect-square bg-secondary">
              <img
                src={portfolio2}
                alt="Interior execution detail"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section-padding bg-secondary">
        <div className="container-site">
          <div className="text-center mb-16">
            <p className="text-xs tracking-widest uppercase text-muted-foreground mb-4">
              What We Do
            </p>
            <h2 className="mb-6">Our Expertise</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Interior Execution",
                description: "Residential & Commercial projects executed with precision across India",
              },
              {
                title: "Architectural Coordination",
                description: "Technical translation between global architects and local teams",
              },
              {
                title: "Project Management",
                description: "Turnkey interior project management from start to finish",
              },
              {
                title: "Quality Control",
                description: "Vendor, material & quality oversight ensuring global standards",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-background p-8 hover-lift"
              >
                <div className="w-8 h-px bg-foreground mb-6" />
                <h3 className="text-lg font-medium mb-3">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button variant="architectural-outline" size="lg" asChild>
              <Link to="/what-we-do">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="section-padding bg-background">
        <div className="container-site">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
            <div>
              <p className="text-xs tracking-widest uppercase text-muted-foreground mb-4">
                Portfolio
              </p>
              <h2>Selected Projects</h2>
            </div>
            <Button variant="minimal" asChild className="mt-4 md:mt-0">
              <Link to="/portfolio">View All Work</Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                image: portfolio1,
                title: "Corporate Office",
                location: "Mumbai, India",
                type: "Commercial",
              },
              {
                image: portfolio2,
                title: "Private Residence",
                location: "Bangalore, India",
                type: "Residential",
              },
              {
                image: portfolio3,
                title: "Boutique Hotel",
                location: "Delhi, India",
                type: "Hospitality",
              },
            ].map((project, index) => (
              <Link
                key={index}
                to="/portfolio"
                className="group block"
              >
                <div className="aspect-[4/3] overflow-hidden bg-secondary mb-4">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="text-xs tracking-widest uppercase text-muted-foreground mb-1">
                  {project.type}
                </p>
                <h3 className="text-lg font-medium mb-1">{project.title}</h3>
                <p className="text-sm text-muted-foreground">{project.location}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-foreground text-background">
        <div className="container-site text-center">
          <h2 className="mb-6 text-background">Ready to Begin?</h2>
          <p className="text-background/70 text-lg mb-10 max-w-2xl mx-auto">
            Whether you're an Indian client seeking premium execution or a global 
            architect looking for a trusted partner in India, we're here to help.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button variant="outline" size="xl" asChild className="bg-background text-foreground border-background hover:bg-transparent hover:text-background">
              <Link to="/contact/client">For Indian Clients</Link>
            </Button>
            <Button variant="outline" size="xl" asChild className="bg-transparent text-background border-background/50 hover:bg-background hover:text-foreground hover:border-background">
              <Link to="/contact/architect">For Global Architects</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
