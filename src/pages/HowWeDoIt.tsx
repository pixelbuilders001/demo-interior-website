import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const processSteps = [
  {
    number: "01",
    title: "Understanding Global Architectural Intent",
    description: "We begin by thoroughly reviewing architectural drawings, specifications, and design documentation from the international architect. Our team engages directly with the design team to understand the vision, material intent, and critical details that must be preserved in execution.",
  },
  {
    number: "02",
    title: "Adapting Designs to Indian Conditions",
    description: "We translate global specifications to work within Indian construction realities—local codes, available materials, climate considerations, and supplier capabilities. This adaptation ensures the design can be executed without compromising its integrity.",
  },
  {
    number: "03",
    title: "Vendor & Material Coordination",
    description: "We source and qualify vendors who can meet international quality standards. Every material is reviewed and approved before procurement. We manage the entire supply chain to ensure materials arrive on time and meet specifications.",
  },
  {
    number: "04",
    title: "Precision Execution & Quality Control",
    description: "Our on-site teams execute the work with meticulous attention to detail. Regular quality inspections ensure every installation meets the design standard. We maintain direct communication with the architect throughout construction.",
  },
  {
    number: "05",
    title: "On-Time Delivery",
    description: "We manage schedules rigorously to ensure timely project completion. Final inspections, punch list resolution, and handover documentation are completed with the same precision as the construction itself.",
  },
];

const HowWeDoIt = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding bg-secondary">
        <div className="container-site">
          <div className="max-w-4xl">
            <p className="text-xs tracking-widest uppercase text-muted-foreground mb-4">
              How We Do It
            </p>
            <h1 className="mb-8">
              Our Process
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              A structured approach that ensures global design vision is translated 
              into precise, high-quality execution in India—every time.
            </p>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="section-padding bg-background">
        <div className="container-site">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-0">
              {processSteps.map((step, index) => (
                <div
                  key={index}
                  className="grid grid-cols-1 md:grid-cols-[100px_1fr] gap-6 md:gap-12 py-12 border-b border-border last:border-b-0"
                >
                  <div>
                    <span className="text-4xl font-light text-muted-foreground/50">
                      {step.number}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-medium mb-4">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why We Are Unique */}
      <section className="section-padding bg-secondary">
        <div className="container-site">
          <div className="text-center mb-16">
            <p className="text-xs tracking-widest uppercase text-muted-foreground mb-4">
              Why We Are Unique
            </p>
            <h2>What Sets Us Apart</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                title: "Exclusive Global Architect Collaboration",
                description: "We work only with international architects and global design firms, developing deep expertise in translating global standards to local execution.",
              },
              {
                title: "India-Focused Execution Expertise",
                description: "Our entire operation is built around executing projects in India. We understand local conditions, vendors, and construction practices intimately.",
              },
              {
                title: "Transparent Process",
                description: "Clear communication, documented processes, and regular reporting ensure you always know exactly where your project stands.",
              },
              {
                title: "High Execution Standards",
                description: "We apply international quality benchmarks to every project, regardless of size. No compromises on materials, workmanship, or finish quality.",
              },
            ].map((item, index) => (
              <div key={index} className="bg-background p-8">
                <div className="w-8 h-px bg-foreground mb-6" />
                <h3 className="text-lg font-medium mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-foreground text-background">
        <div className="container-site text-center">
          <h2 className="mb-6 text-background">Start a Conversation</h2>
          <p className="text-background/70 text-lg mb-10 max-w-2xl mx-auto">
            Learn how our process can work for your specific project requirements.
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

export default HowWeDoIt;
