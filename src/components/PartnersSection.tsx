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
    <section className="py-24 bg-secondary/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-label">OUR PARTNERS</p>
          <h2 className="section-title">Partnered Nonprofit Organizations</h2>
        </div>

        {/* Row 1: 6 logos */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-12 mb-10">
          {row1.map((partner, index) => (
            <a
              key={index}
              href="#"
              className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-white/80 backdrop-blur-sm border border-black/[0.05] shadow-md shadow-black/[0.04] flex items-center justify-center overflow-hidden hover:scale-110 hover:shadow-lg transition-all duration-300"
              title={partner.name}
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="w-[85%] h-[85%] object-contain"
              />
            </a>
          ))}
        </div>

        {/* Row 2: 2 logos centered */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-12">
          {row2.map((partner, index) => (
            <a
              key={index}
              href="#"
              className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-white/80 backdrop-blur-sm border border-black/[0.05] shadow-md shadow-black/[0.04] flex items-center justify-center overflow-hidden hover:scale-110 hover:shadow-lg transition-all duration-300"
              title={partner.name}
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="w-[85%] h-[85%] object-contain"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
