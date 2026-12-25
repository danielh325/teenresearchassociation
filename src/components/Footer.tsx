import { Linkedin, Instagram, Mail } from "lucide-react";
import logoNav from "@/assets/logo-nav.png";

const Footer = () => {
  return (
    <footer className="bg-[hsl(230,25%,8%)] pt-12 sm:pt-16 pb-6 sm:pb-8">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Divider */}
        <div className="h-px bg-white/[0.08] mb-10 sm:mb-14" />

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10 sm:gap-12 mb-10 sm:mb-14">
          {/* Brand */}
          <div>
            <div className="mb-4 sm:mb-5">
              <img src={logoNav} alt="Teen Research Association" className="h-10 sm:h-12" loading="lazy" />
            </div>
            <p className="text-white/40 text-xs sm:text-sm leading-relaxed max-w-xs">
              Teen Research Association is a 501(c)(3) tax-exempt nonprofit organization.
            </p>
          </div>

          {/* Pages */}
          <div>
            <h4 className="text-white font-semibold mb-4 sm:mb-5 text-sm sm:text-base">Pages</h4>
            <ul className="space-y-2.5 sm:space-y-3">
              <li>
                <a href={`${import.meta.env.BASE_URL}research-opportunities`} className="text-white/40 hover:text-white/70 transition-colors text-xs sm:text-sm">
                  Research Opportunities
                </a>
              </li>
              <li>
                <a href={`${import.meta.env.BASE_URL}conference`} className="text-white/40 hover:text-white/70 transition-colors text-xs sm:text-sm">
                  Teen Research Conference
                </a>
              </li>
              <li>
                <a href={`${import.meta.env.BASE_URL}our-team`} className="text-white/40 hover:text-white/70 transition-colors text-xs sm:text-sm">
                  Our Team
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 sm:mb-5 text-sm sm:text-base">Contact Us</h4>
            <ul className="space-y-3 sm:space-y-3.5">
              <li>
                <a
                  href="https://www.linkedin.com/company/teen-research-association"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white/40 hover:text-white/70 transition-colors text-xs sm:text-sm"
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
                  className="flex items-center gap-3 text-white/40 hover:text-white/70 transition-colors text-xs sm:text-sm"
                >
                  <Instagram className="w-4 h-4 flex-shrink-0" />
                  @teenresearchassociation
                </a>
              </li>
              <li>
                <a
                  href="mailto:team@teenresearchassociation.org"
                  className="flex items-center gap-3 text-white/40 hover:text-white/70 transition-colors text-xs sm:text-sm"
                >
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  team@teenresearchassociation.org
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-5 sm:pt-6 border-t border-white/[0.06] text-center">
          <p className="text-white/30 text-[10px] sm:text-xs">
            © Teen Research Association {new Date().getFullYear()}. All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
