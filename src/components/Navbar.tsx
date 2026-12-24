import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import logoNav from "@/assets/logo-nav.png";
import { useState } from "react";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: "Research Opportunities", href: `${import.meta.env.BASE_URL}research-opportunities` },
    { label: "Teen Research Conference", href: `${import.meta.env.BASE_URL}conference` },
    { label: "Scholarships", href: "#programs" },
    { label: "Our Team", href: `${import.meta.env.BASE_URL}our-team` },
    { label: "Journal", href: `${import.meta.env.BASE_URL}journal` },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/30 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          <a href={`${import.meta.env.BASE_URL}`} className="flex items-center">
            <img src={logoNav} alt="Teen Research Association" className="h-8 sm:h-10 md:h-12" loading="eager" />
          </a>

          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="text-white/80 hover:text-white transition-colors duration-200 text-sm font-medium">
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Button className="hidden sm:inline-flex bg-white text-black hover:bg-white/90 rounded-full px-5 sm:px-6 h-9 sm:h-10 text-xs sm:text-sm font-medium">
              Contact
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-1.5" />
            </Button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-white"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-black/90 backdrop-blur-xl border-t border-white/10">
          <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-white/80 hover:text-white transition-colors text-base font-medium py-2"
              >
                {link.label}
              </a>
            ))}
            <Button className="sm:hidden bg-white text-black hover:bg-white/90 rounded-full px-6 h-10 text-sm font-medium w-fit mt-2">
              Contact
              <ArrowUpRight className="w-4 h-4 ml-1.5" />
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
