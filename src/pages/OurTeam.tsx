import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import SEOHead from "@/components/SEOHead";
import { ArrowRight, Linkedin, Github, Mail, Instagram } from "lucide-react";

import hanseoImg from "@/assets/team/hanseo-kim.png";
import eunchanImg from "@/assets/team/eunchan-hwang.png";
import kirubelImg from "@/assets/team/kirubel-endale.png";
import eyosiyasImg from "@/assets/team/eyosiyas-esuendale.png";
import cindyImg from "@/assets/team/cindy-wang.png";
import ilyaImg from "@/assets/team/ilya-sinkin.png";
import joannaImg from "@/assets/team/joanna-calimag.png";
import anwitaImg from "@/assets/team/anwita-agarwal.png";
import joshuaImg from "@/assets/team/joshua-obayomi.png";
import bleddynImg from "@/assets/team/bleddyn-mottershead.png";
import ishaImg from "@/assets/team/isha-goyal.png";
import saraImg from "@/assets/team/sara-smajic.png";

interface TeamMember {
  name: string;
  role: string;
  image: string;
  bullets: string[];
  socials?: { type: "linkedin" | "github" | "mail" | "instagram"; url: string }[];
}

const chiefOfficers: TeamMember[] = [
  {
    name: "Hanseo Kim",
    role: "Founder & Board Member",
    image: hanseoImg,
    bullets: [
      "Materials Science @ Northwestern",
      "Korea Minister of Trade, Industry and Energy Award",
      "1st Place, Taiwan International Science Fair",
      "ISEF Prize Winner, 2024 EU Contest for Young Scientists (EUCYS)",
    ],
    socials: [
      { type: "linkedin", url: "#" },
      { type: "instagram", url: "#" },
    ],
  },
  {
    name: "Eunchan Hwang",
    role: "Chief Operating Officer",
    image: eunchanImg,
    bullets: [
      "Researcher at Stanford SCi3 — CT/PET Segmentation & BiRAT Project",
      "ML Researcher at Yee Collins Research Group (YCRG)",
      "Visiting Assistant Researcher at Armauer Hansen Research Institute, Ethiopia",
      "Wolfram Summer Research Fellow — Prosthetic hand kinematics under Dr. Stephen Wolfram",
    ],
  },
  {
    name: "Kirubel Endale",
    role: "Chief Research Officer",
    image: kirubelImg,
    bullets: [
      "Researching the most effective mechanisms to prevent, detect, and respond to artificial pandemics",
      "Scholarship student at International Community School of Addis Ababa",
    ],
  },
  {
    name: "Eyosiyas Esuendale",
    role: "Chief Executive Officer",
    image: eyosiyasImg,
    bullets: [
      "Scholarship student at International Community School of Addis Ababa",
      "Researching the most effective mechanisms to prevent, detect, and respond to artificial pandemics",
    ],
    socials: [{ type: "instagram", url: "#" }],
  },
];

const countryDirectors: TeamMember[] = [
  {
    name: "Cindy Wang",
    role: "Director of the United States 🇺🇸",
    image: cindyImg,
    bullets: [
      "Researcher at University of Central Missouri",
      "3-time AIME Qualifier",
      "Nontrivial Fellow",
      "Machine Learning researcher across multiple projects",
    ],
  },
  {
    name: "Ilya Sinkin",
    role: "Director of Russia 🇷🇺",
    image: ilyaImg,
    bullets: [
      "Researcher in Moscow State University",
      "Research on autistic people's social behavior by modeling it on rats",
      "Working at hospital in Moscow",
      "Developed teaching materials on epilepsy",
    ],
    socials: [{ type: "mail", url: "#" }],
  },
  {
    name: "Joanna Calimag",
    role: "Director of the Philippines 🇵🇭",
    image: joannaImg,
    bullets: [
      "EmpowerSTEM Researcher",
      "Conducted a research paper in natural sciences (biology) and social development",
      "Attention-deficit/hyperactivity disorder (ADHD) researcher",
      "Part of different organizations focusing in STEM",
    ],
  },
  {
    name: "Anwita Agarwal",
    role: "Director of India 🇮🇳",
    image: anwitaImg,
    bullets: [
      "Researched the Transformative Impact of Early Exposure to Education in Male Dominated Fields",
      "Recipient of the National Achievers Award 'Best Social Worker'",
      "Founder & President of Revolution Her",
    ],
    socials: [{ type: "instagram", url: "#" }],
  },
  {
    name: "Joshua Obayomi",
    role: "Director of Nigeria 🇳🇬",
    image: joshuaImg,
    bullets: [
      "Researching clean cooking solutions and the various components that lead to effective implementation",
      "Developed several programs with coding in multiple languages",
    ],
    socials: [
      { type: "github", url: "#" },
      { type: "linkedin", url: "#" },
    ],
  },
  {
    name: "Bleddyn Mottershead",
    role: "Director of United Kingdom 🇬🇧",
    image: bleddynImg,
    bullets: [
      "Researched methods to improve efficiency of Titanium Dioxide dye-sensitized solar cells",
      "First Prize in International Instructables Student Competition",
      "Non-Trivial Fellow",
    ],
    socials: [{ type: "linkedin", url: "#" }],
  },
  {
    name: "Isha Goyal",
    role: "Director of Canada 🇨🇦",
    image: ishaImg,
    bullets: [
      "CWSF '22 Finalist & Silver Medallion",
      "Research presented at Symbio 5.0 Symposium",
      "Researching healthcare response and innovation across multiple projects",
    ],
    socials: [{ type: "linkedin", url: "#" }],
  },
  {
    name: "Sara Smajić",
    role: "Director of Bosnia 🇧🇦",
    image: saraImg,
    bullets: [
      "Bronze medalist at European Girls Mathematical Olympiad 2022",
      "Gold medalist at Iranian Combinatorial Olympiad 2022",
      "Bronze medalist at European Mathematical Cup 2021",
      "Silver medalist at Junior Balkan Mathematical Olympiad",
    ],
    socials: [{ type: "instagram", url: "#" }],
  },
];

const SocialIcon = ({ type }: { type: string }) => {
  switch (type) {
    case "linkedin": return <Linkedin className="w-3.5 h-3.5" />;
    case "github": return <Github className="w-3.5 h-3.5" />;
    case "mail": return <Mail className="w-3.5 h-3.5" />;
    case "instagram": return <Instagram className="w-3.5 h-3.5" />;
    default: return null;
  }
};

const TeamCard = ({ member, accent = false }: { member: TeamMember; accent?: boolean }) => {
  return (
    <article className={`group relative rounded-2xl p-5 sm:p-6 pb-6 sm:pb-7 hover:shadow-xl hover:-translate-y-1 transition-all duration-500 overflow-hidden ${
      accent
        ? "glass-card-strong bg-gradient-to-br from-primary/[0.06] to-white/60 border-primary/20 hover:shadow-primary/10"
        : "glass-card-strong hover:shadow-foreground/[0.04]"
    }`}>
      <div className={`absolute -top-10 -right-10 w-40 h-40 rounded-full blur-[80px] transition-opacity duration-500 ${
        accent ? "bg-primary/15 opacity-100" : "bg-primary/10 opacity-0 group-hover:opacity-60"
      }`} />

      <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden mb-4 sm:mb-5 ring-2 transition-all duration-300 ${
        accent ? "ring-primary/30 group-hover:ring-primary/50" : "ring-border/40 group-hover:ring-primary/30"
      }`}>
        <img
          src={member.image}
          alt={member.name}
          className="w-full h-full object-cover object-top"
          loading="lazy"
        />
      </div>

      <h3 className="text-sm sm:text-base lg:text-xl font-semibold text-foreground leading-tight tracking-tight group-hover:text-primary transition-colors duration-300">
        {member.name}
      </h3>
      <p className={`text-xs sm:text-sm lg:text-[14px] mt-1 mb-4 sm:mb-5 font-medium ${accent ? "text-primary" : "text-muted-foreground"}`}>
        {member.role}
      </p>

      <div className={`w-8 h-[2px] mb-3 sm:mb-4 transition-all duration-300 group-hover:w-12 ${accent ? "bg-primary/40" : "bg-border group-hover:bg-primary/30"}`} />

      <ul className="space-y-2 sm:space-y-2.5 mb-4 sm:mb-5">
        {member.bullets.map((bullet, i) => (
          <li key={i} className="text-[11px] sm:text-[13px] lg:text-sm text-muted-foreground/70 leading-relaxed flex gap-2 sm:gap-2.5">
            <span className="text-primary/50 mt-[3px] flex-shrink-0 text-[7px] sm:text-[8px]">●</span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      {member.socials && member.socials.length > 0 && (
        <div className="flex gap-2 pt-1 sm:pt-2">
          {member.socials.map((social, i) => (
            <a
              key={i}
              href={social.url}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-secondary flex items-center justify-center text-muted-foreground/50 hover:text-primary hover:bg-primary/10 transition-colors"
            >
              <SocialIcon type={social.type} />
            </a>
          ))}
        </div>
      )}
    </article>
  );
};

const OurTeam = () => {
  const cd1 = countryDirectors.filter((_, i) => i % 3 === 0);
  const cd2 = countryDirectors.filter((_, i) => i % 3 === 1);
  const cd3 = countryDirectors.filter((_, i) => i % 3 === 2);

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Our Team"
        description="Meet the passionate team behind Teen Research Association — student leaders, mentors, and country directors from 16+ countries driving teen research forward."
        path="/our-team"
      />
      <Navbar />

      {/* Hero */}
      <section className="relative pt-28 sm:pt-40 pb-14 sm:pb-20 bg-foreground overflow-hidden">
        <div className="absolute top-0 right-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-primary/15 rounded-full blur-[100px] sm:blur-[140px]" />
        <div className="absolute bottom-0 left-1/4 w-[200px] sm:w-[400px] h-[200px] sm:h-[400px] bg-primary/8 rounded-full blur-[80px] sm:blur-[120px]" />

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.05] backdrop-blur-sm mb-6 sm:mb-10">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-white/50 font-medium">
              Our Team
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight max-w-4xl">
            The team that makes
            <br />
            everything{" "}
            <span className="text-primary">possible.</span>
          </h1>

          <p className="text-white/40 text-base sm:text-lg mt-6 sm:mt-8 max-w-lg leading-relaxed">
            A global collective of young researchers, builders, and leaders united by a shared mission.
          </p>

          <a
            href="#officers"
            className="inline-flex items-center gap-2 mt-8 sm:mt-10 px-6 sm:px-7 py-2.5 sm:py-3 rounded-full bg-primary text-primary-foreground text-xs sm:text-sm font-semibold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25"
          >
            Meet the team
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      {/* Chief Officers */}
      <section id="officers" className="py-10 sm:py-14 md:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto mb-8 sm:mb-10">
            <p className="text-[10px] uppercase tracking-[0.3em] text-primary/60 font-medium mb-2">
              Leadership
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-foreground tracking-tight">
              Chief Officers
            </h2>
            <div className="w-12 h-0.5 bg-primary/40 mt-4" />
          </div>

          <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-start max-w-6xl mx-auto">
            {chiefOfficers.map((m, i) => (
              <TeamCard key={m.name} member={m} accent={i === 0 || i === 3} />
            ))}
          </div>

          <div className="sm:hidden flex flex-col gap-4">
            {chiefOfficers.map((m, i) => (
              <TeamCard key={m.name} member={m} accent={i === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* Country Directors */}
      <section className="py-10 sm:py-14 md:py-20 glass-section-strong relative">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto mb-8 sm:mb-10">
            <p className="text-[10px] uppercase tracking-[0.3em] text-primary/60 font-medium mb-2">
              Global Presence
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-foreground tracking-tight">
              Country Directors
            </h2>
            <div className="w-12 h-0.5 bg-primary/40 mt-4" />
          </div>

          <div className="hidden md:grid grid-cols-3 gap-5 items-start max-w-6xl mx-auto">
            <div className="flex flex-col gap-5">
              {cd1.map((m, i) => (
                <TeamCard key={m.name} member={m} accent={i === 1} />
              ))}
            </div>
            <div className="flex flex-col gap-5 mt-16">
              {cd2.map((m, i) => (
                <TeamCard key={m.name} member={m} accent={i === 0} />
              ))}
            </div>
            <div className="flex flex-col gap-5 mt-8">
              {cd3.map((m, i) => (
                <TeamCard key={m.name} member={m} accent={i === 1} />
              ))}
            </div>
          </div>

          <div className="md:hidden grid sm:grid-cols-2 gap-4 sm:gap-5">
            {countryDirectors.map((m) => (
              <TeamCard key={m.name} member={m} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
};

export default OurTeam;
