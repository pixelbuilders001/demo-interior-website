import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const services = [
  {
    title: "Interior Execution",
    subtitle: "Residential & Commercial",
    description: "Complete interior execution for residential and commercial projects across India. From luxury homes to corporate offices, we deliver precision craftsmanship that honors the original architectural vision.",
    details: [
      "Full-scope interior buildout",
      "Finish work and detailing",
      "Custom millwork installation",
      "MEP coordination",
    ],
  },
  {
    title: "Architectural Coordination",
    subtitle: "Technical Translation",
    description: "We bridge the gap between global architectural documents and local execution requirements. Our team ensures technical drawings are accurately translated for Indian construction practices.",
    details: [
      "Drawing review and adaptation",
      "Technical specification translation",
      "Local code compliance",
      "Construction documentation",
    ],
  },
  {
    title: "Project Management",
    subtitle: "Turnkey Solutions",
    description: "End-to-end project management from initial coordination through final handover. We manage timelines, budgets, and quality to ensure seamless project delivery.",
    details: [
      "Schedule development and tracking",
      "Budget management",
      "Progress reporting",
      "Stakeholder coordination",
    ],
  },
  {
    title: "Quality Control",
    subtitle: "Vendor & Material Oversight",
    description: "Rigorous quality control processes ensure every material and installation meets international standards. We manage vendor relationships and maintain strict quality benchmarks.",
    details: [
      "Vendor qualification and management",
      "Material sourcing and approval",
      "Installation quality oversight",
      "Final inspection and punch list",
    ],
  },
];

const WhatWeDo = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding bg-secondary">
        <div className="container-site">
          <div className="max-w-4xl">
            <p className="text-xs tracking-widest uppercase text-muted-foreground mb-4">
              What We Do
            </p>
            <h1 className="mb-8">
              Specialized Interior Execution Services
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We focus exclusively on executing interior projects in India for 
              international architects and discerning clients who demand the 
              highest standards of quality and precision.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-background">
        <div className="container-site">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <span className="text-xs tracking-widest uppercase text-muted-foreground">
                    0{index + 1}
                  </span>
                  <h2 className="text-3xl md:text-4xl font-medium mt-4 mb-2">
                    {service.title}
                  </h2>
                  <p className="text-sm tracking-widest uppercase text-muted-foreground mb-6">
                    {service.subtitle}
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-8">
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {service.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 bg-foreground mt-2 flex-shrink-0" />
                        <span className="text-muted-foreground">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`aspect-square bg-secondary ${index % 2 === 1 ? "lg:order-1" : ""}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scope Note */}
      <section className="py-16 bg-secondary">
        <div className="container-site">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Important:</strong> All our execution 
              services are delivered exclusively within India. We work with international 
              architects and global design firms to execute their vision in the Indian market.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-foreground text-background">
        <div className="container-site text-center">
          <h2 className="mb-6 text-background">Discuss Your Project</h2>
          <p className="text-background/70 text-lg mb-10 max-w-2xl mx-auto">
            Tell us about your project requirements and we'll explain how our 
            execution services can bring your vision to life in India.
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

export default WhatWeDo;
