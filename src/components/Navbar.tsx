import { ArrowUpRight } from "lucide-react";
import { Button } from "./ui/button";
import logo from "@/assets/logo-horizontal.png";

const Navbar = () => {
  const navLinks = [
    { label: "Research Opportunities", href: "#programs" },
    { label: "Teen Research Conference", href: "#programs" },
    { label: "Scholarships", href: "#programs" },
    { label: "Our Team", href: "#team" },
    { label: "About Us", href: "#about" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center">
            <img src={logo} alt="Teen Research Association" className="h-10 md:h-12" />
          </a>

          {/* Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
          </div>

          {/* Contact Button */}
          <Button className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-6">
            Contact
            <ArrowUpRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
