import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";

type Category = "all" | "residential" | "commercial" | "hospitality";

const projects = [
  {
    id: 1,
    image: portfolio1,
    title: "Oberoi Corporate Headquarters",
    location: "Mumbai, India",
    category: "commercial" as const,
    role: "Interior Execution",
    architect: "Foster + Partners Collaboration",
  },
  {
    id: 2,
    image: portfolio2,
    title: "Private Residence - Koramangala",
    location: "Bangalore, India",
    category: "residential" as const,
    role: "Interior Execution",
    architect: "Zaha Hadid Architects Collaboration",
  },
  {
    id: 3,
    image: portfolio3,
    title: "The Leela Palace - Renovation",
    location: "New Delhi, India",
    category: "hospitality" as const,
    role: "Interior Execution",
    architect: "Yabu Pushelberg Collaboration",
  },
  {
    id: 4,
    image: portfolio1,
    title: "Tech Park Executive Suites",
    location: "Hyderabad, India",
    category: "commercial" as const,
    role: "Interior Execution",
    architect: "Gensler Collaboration",
  },
  {
    id: 5,
    image: portfolio2,
    title: "Luxury Penthouse",
    location: "Mumbai, India",
    category: "residential" as const,
    role: "Interior Execution",
    architect: "Studio Mumbai Collaboration",
  },
  {
    id: 6,
    image: portfolio3,
    title: "Boutique Hotel - Heritage Wing",
    location: "Jaipur, India",
    category: "hospitality" as const,
    role: "Interior Execution",
    architect: "Studioilse Collaboration",
  },
];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filteredProjects = activeCategory === "all"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding bg-secondary">
        <div className="container-site">
          <div className="max-w-4xl">
            <p className="text-xs tracking-widest uppercase text-muted-foreground mb-4">
              Portfolio
            </p>
            <h1 className="mb-8">
              Selected Projects
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              A selection of interior execution projects completed across India, 
              in collaboration with international architects.
            </p>
          </div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 bg-background border-b border-border sticky top-20 md:top-24 z-40">
        <div className="container-site">
          <div className="flex flex-wrap gap-4">
            {[
              { value: "all", label: "All Projects" },
              { value: "residential", label: "Residential" },
              { value: "commercial", label: "Commercial" },
              { value: "hospitality", label: "Hospitality" },
            ].map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value as Category)}
                className={`text-xs tracking-widest uppercase transition-colors duration-300 px-4 py-2 ${
                  activeCategory === cat.value
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-padding bg-background">
        <div className="container-site">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
            {filteredProjects.map((project) => (
              <div key={project.id} className="group">
                <div className="aspect-[4/3] overflow-hidden bg-secondary mb-6">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-2">
                  <p className="text-xs tracking-widest uppercase text-muted-foreground">
                    {project.category}
                  </p>
                  <h3 className="text-xl font-medium">{project.title}</h3>
                  <div className="pt-2 space-y-1 text-sm text-muted-foreground">
                    <p><span className="text-foreground">Location:</span> {project.location}</p>
                    <p><span className="text-foreground">Role:</span> {project.role}</p>
                    <p><span className="text-foreground">Architect:</span> {project.architect}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-foreground text-background">
        <div className="container-site text-center">
          <h2 className="mb-6 text-background">Start Your Project</h2>
          <p className="text-background/70 text-lg mb-10 max-w-2xl mx-auto">
            Ready to bring your next project to life in India? Get in touch to 
            discuss how we can help.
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

export default Portfolio;
