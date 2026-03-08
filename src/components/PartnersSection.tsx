import partnerGirlup from "@/assets/partner-girlup.png";
import partnerIndusteel from "@/assets/partner-industeel.png";
import partnerEverystem from "@/assets/partner-everystem.png";
import partnerYri from "@/assets/partner-yri.png";
import partnerScientia from "@/assets/partner-scientia.png";
import partnerMementos from "@/assets/partner-mementos.png";
import partnerYangrowon from "@/assets/partner-yangrowon.png";
import partnerNeuroscience from "@/assets/partner-neuroscience.png";

const row1 = [
  { name: "Girl Up Convergence", logo: partnerGirlup },
  { name: "Industeel Tech", logo: partnerIndusteel },
  { name: "Everyone STEM", logo: partnerEverystem },
  { name: "Youth Research Initiative", logo: partnerYri },
  { name: "Scientia Research", logo: partnerScientia },
  { name: "Mementos of Memory", logo: partnerMementos },
];

const row2 = [
  { name: "Yang-ro Won Photo Service", logo: partnerYangrowon },
  { name: "Neuroscience", logo: partnerNeuroscience },
];

const PartnersSection = () => {
  return (
    <section className="py-16 sm:py-24 glass-section-strong relative">
      <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-white/30 pointer-events-none" />
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-10 sm:mb-16">
          <p className="section-label">OUR PARTNERS</p>
          <h2 className="section-title">Partnered Nonprofit Organizations</h2>
        </div>

        <div className="flex flex-wrap justify-center gap-5 sm:gap-8 md:gap-12 mb-8 sm:mb-10">
          {row1.map((partner, index) => (
            <a
              key={index}
              href="#"
              className="w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full glass-card-strong flex items-center justify-center overflow-hidden hover:scale-110 hover:shadow-xl transition-all duration-300"
              title={partner.name}
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="w-[85%] h-[85%] object-contain"
                loading="lazy"
              />
            </a>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-5 sm:gap-8 md:gap-12">
          {row2.map((partner, index) => (
            <a
              key={index}
              href="#"
              className="w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full glass-card-strong flex items-center justify-center overflow-hidden hover:scale-110 hover:shadow-xl transition-all duration-300"
              title={partner.name}
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="w-[85%] h-[85%] object-contain"
                loading="lazy"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
