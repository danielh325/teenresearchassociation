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
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/30 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <a href="/" className="flex items-center gap-2.5">
            <img src={logoIcon} alt="Logo" className="h-8 w-8" />
            <div className="hidden md:block">
              <span className="text-white font-semibold text-xs leading-tight block tracking-wide">TEEN RESEARCH ASSOCIATION</span>
              <span className="text-white/50 text-[10px] tracking-wider">SINCE 2023</span>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="text-white/80 hover:text-white transition-colors duration-200 text-sm font-medium">
                {link.label}
              </a>
            ))}
          </div>

          <Button className="bg-white text-black hover:bg-white/90 rounded-full px-6 h-10 text-sm font-medium">
            Contact
            <ArrowUpRight className="w-4 h-4 ml-1.5" />
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
