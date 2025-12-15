import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container-site py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-6">
              <span className="text-2xl font-medium tracking-tight">
                Rudra Global Interiors
              </span>
            </Link>
            <p className="text-background/70 text-sm leading-relaxed max-w-md">
              An Indian interior execution firm powered by global architectural intelligence.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs tracking-widest uppercase mb-6 text-background/50">
              Navigation
            </h4>
            <ul className="space-y-3">
              {[
                { name: "About Us", path: "/about" },
                { name: "What We Do", path: "/what-we-do" },
                { name: "How We Do It", path: "/how-we-do-it" },
                { name: "Portfolio", path: "/portfolio" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-background/70 hover:text-background transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs tracking-widest uppercase mb-6 text-background/50">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/contact/client"
                  className="text-sm text-background/70 hover:text-background transition-colors duration-300"
                >
                  For Indian Clients
                </Link>
              </li>
              <li>
                <Link
                  to="/contact/architect"
                  className="text-sm text-background/70 hover:text-background transition-colors duration-300"
                >
                  For Global Architects
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-background/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-background/50">
            © {new Date().getFullYear()} Rudra Global Interiors. All rights reserved.
          </p>
          <p className="text-xs text-background/50 text-center md:text-right">
            India-based execution • Global architect collaboration
          </p>
        </div>
      </div>
    </footer>
  );
}
