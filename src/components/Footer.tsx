import { Linkedin, Instagram, Mail } from "lucide-react";
import logoNav from "@/assets/logo-nav.png";

const Footer = () => {
  return (
    <footer className="bg-[hsl(230,25%,8%)] pt-16 pb-8">
      <div className="container mx-auto px-6">
        {/* Divider */}
        <div className="h-px bg-white/[0.08] mb-14" />

        <div className="grid md:grid-cols-3 gap-12 mb-14">
          {/* Brand */}
          <div>
            <div className="mb-5">
              <img src={logoNav} alt="Teen Research Association" className="h-12" />
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              Teen Research Association is a 501(c)(3) tax-exempt nonprofit organization.
            </p>
          </div>

          {/* Pages */}
          <div>
            <h4 className="text-white font-semibold mb-5">Pages</h4>
            <ul className="space-y-3">
              <li>
                <a href="/research-opportunities" className="text-white/40 hover:text-white/70 transition-colors text-sm">
                  Research Opportunities
                </a>
              </li>
              <li>
                <a href="/conference" className="text-white/40 hover:text-white/70 transition-colors text-sm">
                  Teen Research Conference
                </a>
              </li>
              <li>
                <a href="/our-team" className="text-white/40 hover:text-white/70 transition-colors text-sm">
                  Our Team
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-5">Contact Us</h4>
            <ul className="space-y-3.5">
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white/40 hover:text-white/70 transition-colors text-sm"
                >
                  <Linkedin className="w-4 h-4 flex-shrink-0" />
                  Teen Research Association
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/teenresearchassociation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white/40 hover:text-white/70 transition-colors text-sm"
                >
                  <Instagram className="w-4 h-4 flex-shrink-0" />
                  @teenresearchassociation
                </a>
              </li>
              <li>
                <a
                  href="mailto:team@teenresearchassociation.org"
                  className="flex items-center gap-3 text-white/40 hover:text-white/70 transition-colors text-sm"
                >
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  team@teenresearchassociation.org
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 border-t border-white/[0.06] text-center">
          <p className="text-white/30 text-xs">
            © Teen Research Association {new Date().getFullYear()}. All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;