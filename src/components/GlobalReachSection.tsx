import logoJshs from "@/assets/logo-jshs.png";
import logoSpringer from "@/assets/logo-medium1.jpg";
import logoIeee from "@/assets/logo-gimg1.jpg";
import logoSsp from "@/assets/logo-gimg2.jpg";
import logoSimr from "@/assets/logo-gimg3.jpg";
import logoMitPrimes from "@/assets/logo-embark.jpg";
import logoDf from "@/assets/logo-df.png";
import logoSts from "@/assets/logo-sts-new.png";
import logoIsef from "@/assets/logo-regeneron-isef.jpg";
import logoScienceOlympiad from "@/assets/science-olympiad-logo.png";
import logoEucys from "@/assets/logo-eucys-new.jpg";

const logoSocietyForScience = "data:image/png;base64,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";

const countries = [
  { name: "South Korea", code: "kr" },
  { name: "United States", code: "us" },
  { name: "India", code: "in" },
  { name: "Philippines", code: "ph" },
  { name: "United Kingdom", code: "gb" },
  { name: "Russia", code: "ru" },
  { name: "Singapore", code: "sg" },
  { name: "Nigeria", code: "ng" },
  { name: "Vietnam", code: "vn" },
  { name: "Czech Republic", code: "cz" },
  { name: "Tunisia", code: "tn" },
  { name: "Canada", code: "ca" },
  { name: "Bosnia", code: "ba" },
  { name: "Turkey", code: "tr" },
  { name: "Ethiopia", code: "et" },
  { name: "Israel", code: "il" },
];

const flagUrl = (code: string) =>
  `https://flagcdn.com/w160/${code}.png`;

const influenceLogos = [
  { name: "JSHS", logo: logoJshs },
  { name: "Springer", logo: logoSpringer },
  { name: "IEEE", logo: logoIeee },
  { name: "Summer Science Program", logo: logoSsp },
  { name: "Stanford SIMR", logo: logoSimr },
  { name: "MIT PRIMES", logo: logoMitPrimes },
  { name: "Davidson Fellows", logo: logoDf },
  { name: "Regeneron STS", logo: logoSts },
  { name: "Regeneron ISEF", logo: logoIsef },
  { name: "Science Olympiad", logo: logoScienceOlympiad },
  { name: "EUCYS", logo: logoEucys },
  { name: "Society for Science", logo: logoSocietyForScience },
];

const GlobalReachSection = () => {
  const row1 = countries.slice(0, 5);
  const row2 = countries.slice(5, 11);
  const row3 = countries.slice(11, 16);

  return (
    <section className="py-16 sm:py-24 glass-section relative">
      <div className="absolute inset-0 bg-gradient-to-t from-white/30 via-transparent to-white/20 pointer-events-none" />
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16">
          <p className="section-label">GLOBAL REACH</p>
          <h2 className="section-title">Join the international community of teen researchers</h2>
          <p className="text-muted-foreground text-base sm:text-lg mt-4">
            70+ Members, 16 Countries, 12+ States
          </p>
        </div>

        {/* Countries + Flags */}
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-center md:gap-12 mb-16 sm:mb-20">
          <div className="text-center md:text-left flex-shrink-0">
            <div className="w-10 h-10 mb-4 grid grid-cols-2 gap-1 mx-auto md:mx-0">
              <div className="w-4 h-4 rounded-sm border-2 border-foreground/80" />
              <div className="w-4 h-4 rounded-sm border-2 border-foreground/80" />
              <div className="w-4 h-4 rounded-sm border-2 border-foreground/80" />
              <div className="w-4 h-4 rounded-sm border-2 border-foreground/80" />
            </div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-3">
              Members from<br />16 Countries
            </h3>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-xs mx-auto md:mx-0">
              Our organization spans 16 countries, and we are still growing every day
            </p>
          </div>

          <div className="flex flex-col items-center gap-3 sm:gap-4">
            {[row1, row2, row3].map((row, i) => (
              <div key={i} className="flex justify-center gap-2.5 sm:gap-4 flex-wrap">
                {row.map((country) => (
                  <div
                    key={country.code}
                    className="w-11 h-11 sm:w-14 sm:h-14 md:w-[68px] md:h-[68px] rounded-full overflow-hidden shadow-md shadow-black/[0.08] border-2 border-white/80 hover:scale-110 transition-transform cursor-pointer flex-shrink-0 backdrop-blur-sm"
                    title={country.name}
                  >
                    <img src={flagUrl(country.code)} alt={country.name} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Global Influence */}
        <div className="flex flex-col items-center gap-8 md:flex-row-reverse md:justify-center md:gap-14">
          <div className="text-center md:text-right flex-shrink-0 max-w-xs">
            <svg className="w-10 h-10 text-foreground/70 mb-4 mx-auto md:ml-auto md:mr-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
              <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
              <path d="M4 22h16" />
              <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
              <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
              <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
            </svg>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-3">
              Global Influence
            </h3>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Our members have participated in multiple national and international science competitions and prestigious research programs.
            </p>
          </div>

          <div className="relative w-72 h-72 sm:w-96 sm:h-96 md:w-[480px] md:h-[480px] flex-shrink-0">
            {influenceLogos.map((item, index) => {
              const positions = [
                "top-[2%] left-[38%]",
                "top-[5%] left-[8%]",
                "top-[8%] right-[8%]",
                "top-[28%] left-[2%]",
                "top-[25%] right-[3%]",
                "top-[26%] left-[32%]",
                "top-[48%] left-[8%]",
                "top-[46%] right-[8%]",
                "top-[50%] left-[35%]",
                "bottom-[12%] left-[5%]",
                "bottom-[8%] left-[35%]",
                "bottom-[14%] right-[8%]",
              ];
              const sizes = [
                "w-16 h-16 sm:w-22 sm:h-22 md:w-26 md:h-26",
                "w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24",
                "w-15 h-15 sm:w-20 sm:h-20 md:w-24 md:h-24",
                "w-14 h-14 sm:w-18 sm:h-18 md:w-22 md:h-22",
                "w-15 h-15 sm:w-20 sm:h-20 md:w-24 md:h-24",
                "w-13 h-13 sm:w-18 sm:h-18 md:w-22 md:h-22",
                "w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24",
                "w-13 h-13 sm:w-18 sm:h-18 md:w-22 md:h-22",
                "w-14 h-14 sm:w-18 sm:h-18 md:w-20 md:h-20",
                "w-15 h-15 sm:w-20 sm:h-20 md:w-24 md:h-24",
                "w-13 h-13 sm:w-18 sm:h-18 md:w-22 md:h-22",
                "w-14 h-14 sm:w-18 sm:h-18 md:w-22 md:h-22",
              ];
              const rotations = [
                "rotate-[-2deg]", "rotate-[3deg]", "rotate-[-3deg]",
                "rotate-[2deg]", "rotate-[-4deg]", "rotate-[3deg]",
                "rotate-[-1deg]", "rotate-[2deg]", "rotate-[-3deg]",
                "rotate-[4deg]", "rotate-[-2deg]", "rotate-[1deg]",
              ];
              return (
                <div
                  key={index}
                  className={`absolute ${positions[index]} ${sizes[index]} ${rotations[index]} rounded-2xl bg-white/40 backdrop-blur-xl border border-white/50 shadow-[0_4px_30px_rgba(0,0,0,0.08),inset_0_1px_2px_rgba(255,255,255,0.6)] flex items-center justify-center p-1.5 sm:p-2 hover:scale-125 hover:z-10 hover:bg-white/60 hover:shadow-[0_8px_40px_rgba(0,0,0,0.12),inset_0_1px_3px_rgba(255,255,255,0.8)] transition-all duration-300 cursor-pointer`}
                  title={item.name}
                >
                  <img
                    src={item.logo}
                    alt={item.name}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GlobalReachSection;
