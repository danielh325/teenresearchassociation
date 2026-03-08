import { ArrowUpRight } from "lucide-react";
import { Button } from "./ui/button";
import logoIcon from "@/assets/logo-icon.png";

const Navbar = () => {
  const navLinks = [
    { label: "Research Opportunities", href: "#programs" },
    { label: "Teen Research Conference", href: "#programs" },
    { label: "Scholarships", href: "#programs" },
    { label: "Our Team", href: "#team" },
    { label: "About Us", href: "#about" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
      <div className="container mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          <a href="/" className="flex items-center gap-2.5">
            <img src={logoIcon} alt="Logo" className="h-9 w-9" />
            <div className="hidden md:block">
              <span className="text-foreground font-semibold text-sm leading-tight block">TEEN RESEARCH ASSOCIATION</span>
              <span className="text-muted-foreground text-[10px] tracking-wider">SINCE 2023</span>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
          </div>

          <Button className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-6 h-10 text-sm font-medium">
            Contact
            <ArrowUpRight className="w-4 h-4 ml-1.5" />
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
