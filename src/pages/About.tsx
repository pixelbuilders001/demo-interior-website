import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import portfolio1 from "@/assets/portfolio-1.jpg";

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding bg-secondary">
        <div className="container-site">
          <div className="max-w-4xl">
            <p className="text-xs tracking-widest uppercase text-muted-foreground mb-4">
              About Us
            </p>
            <h1 className="mb-8">
              We Execute Global Architectural Vision in India
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Rudra Global Interiors is a specialized interior execution firm 
              based in India, dedicated to bringing international architectural 
              designs to life with precision, quality, and unwavering commitment 
              to design intent.
            </p>
          </div>
        </div>
      </section>

      {/* Our Role */}
      <section className="section-padding bg-background">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="aspect-[4/3] bg-secondary">
              <img
                src={portfolio1}
                alt="Office interior execution"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-xs tracking-widest uppercase text-muted-foreground mb-4">
                Our Role
              </p>
              <h2 className="mb-6">
                The Bridge Between Design and Reality
              </h2>
              <div className="space-y-6 text-muted-foreground">
                <p className="leading-relaxed">
                  We work exclusively with international architects and global design 
                  firms who require reliable, high-quality execution partners in India. 
                  Our role is to translate complex architectural drawings into built 
                  reality while maintaining absolute fidelity to the original design vision.
                </p>
                <p className="leading-relaxed">
                  Every project we undertake is executed solely in India. We do not 
                  design—we execute. This singular focus allows us to develop deep 
                  expertise in navigating local conditions, coordinating with Indian 
                  vendors, and ensuring international quality standards are met.
                </p>
                <p className="leading-relaxed">
                  Our team understands both global architectural language and local 
                  construction realities, making us the ideal partner for international 
                  firms seeking to deliver projects in the Indian market.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-secondary">
        <div className="container-site">
          <div className="text-center mb-16">
            <p className="text-xs tracking-widest uppercase text-muted-foreground mb-4">
              Core Values
            </p>
            <h2>What Defines Us</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Precision",
                description: "Every detail matters. We execute with meticulous attention to specifications, ensuring the built result matches the design intent exactly.",
              },
              {
                title: "Coordination",
                description: "Seamless communication between global architects and local teams. We manage the complexity so you don't have to.",
              },
              {
                title: "Transparency",
                description: "Clear processes, honest timelines, and open communication throughout every project phase.",
              },
            ].map((value, index) => (
              <div key={index} className="bg-background p-10">
                <span className="text-xs tracking-widest uppercase text-muted-foreground">
                  0{index + 1}
                </span>
                <h3 className="text-xl font-medium mt-4 mb-4">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-foreground text-background">
        <div className="container-site text-center">
          <h2 className="mb-6 text-background">Work With Us</h2>
          <p className="text-background/70 text-lg mb-10 max-w-2xl mx-auto">
            Whether you're an international architect seeking a trusted execution 
            partner in India, or an Indian client looking for premium interior 
            execution, we're ready to discuss your project.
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

export default About;
