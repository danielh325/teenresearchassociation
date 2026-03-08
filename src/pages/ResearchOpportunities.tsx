import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { BookOpen, Award, Globe, Beaker, Brain, Building2, Cpu, Scale } from "lucide-react";

interface Mentor {
  name: string;
  title: string;
  department: string;
  institution: string;
  initials: string;
  expertise: string[];
  highlight: string;
  bio: string;
  category: string;
  affiliations: string[];
  icon: React.ReactNode;
}

const mentors: Mentor[] = [
  {
    name: "Prof. Abebaw Fekadu Wassie",
    title: "Clinical Professor of Global Mental Health",
    department: "CDT-Africa Centre of Excellence",
    institution: "Addis Ababa University & Brighton and Sussex Medical School",
    initials: "AF",
    expertise: ["Clinical Trials", "Implementation Science", "Treatment-Resistant Depression", "Drug Discovery"],
    highlight: "Leads projects totaling over $30M in funding",
    bio: "A world-renowned leader who developed the 'Maudsley Staging Method' for treatment-resistant depression. He heads the World Bank-funded Africa Centre of Excellence in Therapeutic Discovery (CDT-Africa) at Tikur Anbessa Hospital — a 700-bed facility treating patients across East Africa.",
    category: "Medical & Health Sciences",
    affiliations: ["World Bank", "BSMS UK", "CDT-Africa"],
    icon: <Brain className="w-4 h-4" />,
  },
  {
    name: "Dr. Fikru Tsehayneh",
    title: "Associate Professor & Head of Neurology",
    department: "Department of Neurology",
    institution: "Addis Ababa University",
    initials: "FT",
    expertise: ["Stroke & Vascular Neurology", "Neurodegenerative Diseases", "Quality-of-Care Research"],
    highlight: "Leads Ethiopia's most complex neurological cases at Tikur Anbessa Hospital",
    bio: "One of Ethiopia's few specialized stroke and vascular neurologists. His published research on neurodegenerative diseases and quality-of-care indicators for stroke patients directly shapes treatment protocols across the region.",
    category: "Medical & Health Sciences",
    affiliations: ["Tikur Anbessa Hospital", "AAU College of Health Sciences"],
    icon: <Brain className="w-4 h-4" />,
  },
  {
    name: "Prof. Kaleab Asres",
    title: "Professor of Pharmacognosy",
    department: "School of Pharmacy",
    institution: "Addis Ababa University",
    initials: "KA",
    expertise: ["Ethnomedicine", "Anticancer Compounds", "Natural Product Chemistry", "Cytotoxicity Screening"],
    highlight: "International co-authorship network spanning Germany & the UK",
    bio: "Ethiopia's primary authority on ethnomedicine. His 2025 research isolates cytotoxic and anticancer compounds from indigenous plants — screening 22+ species against human breast, lung, bladder, and cervical cancer cell lines. Published extensively in Pharmacognosy Communications.",
    category: "Medical & Health Sciences",
    affiliations: ["Phcog.Net", "International Pharmacognosy Society"],
    icon: <Beaker className="w-4 h-4" />,
  },
  {
    name: "Dr. Martha Yifiru Tachbelie",
    title: "Associate Professor, Information Science",
    department: "School of Information Science",
    institution: "AAU — PhD from Hamburg University",
    initials: "MT",
    expertise: ["NLP for Under-Resourced Languages", "Speech-to-Speech Translation", "Multilingual ASR", "Healthcare AI"],
    highlight: "Google Faculty Research Award winner & ACL board member",
    bio: "A pioneering researcher in Natural Language Processing for Ethiopian languages. She developed end-to-end multilingual automatic speech recognition systems and speech-to-speech translation specifically for healthcare settings — bridging the gap between technology and underserved communities.",
    category: "Computer Science & AI",
    affiliations: ["Google Research", "ACL", "IEEE Signal Processing"],
    icon: <Cpu className="w-4 h-4" />,
  },
  {
    name: "Dr. Solomon Atnafu",
    title: "Associate Professor, Computer Science",
    department: "Center for IT Research & Innovation (CITRI)",
    institution: "AAU — Former CS Department Head",
    initials: "SA",
    expertise: ["Information Retrieval", "Mobile Systems", "Machine Learning", "Satellite Imagery Analysis"],
    highlight: "Applied ML to satellite imagery for drought prediction across Ethiopia",
    bio: "Former Head of Computer Science and Associate Director of CITRI. His pioneering work applies machine learning to environmental data — using satellite imagery to predict drought and crop yields, directly impacting food security policy across the Horn of Africa.",
    category: "Computer Science & AI",
    affiliations: ["CITRI", "AAU School of IT"],
    icon: <Cpu className="w-4 h-4" />,
  },
  {
    name: "Dr. Fana Gebresenbet",
    title: "Director, Institute for Peace & Security Studies",
    department: "IPSS",
    institution: "Addis Ababa University",
    initials: "FG",
    expertise: ["Political Economy", "Migration & Conflict", "Urbanization", "Security Policy"],
    highlight: "PI on UKRI-funded urbanization-conflict research project",
    bio: "Appointed Director of IPSS in April 2023 by the AAU President. He specializes in the political economy of development, leading a UKRI-funded project examining how rapid urbanization fuels conflict across Africa. Deep connections to government policy circles and international NGOs including partnerships with the Belgian Embassy.",
    category: "Public Affairs & Economics",
    affiliations: ["UKRI", "Tana Forum", "Belgian Embassy"],
    icon: <Globe className="w-4 h-4" />,
  },
  {
    name: "Prof. Alemayehu Geda",
    title: "Professor of Macroeconomics & International Economics",
    department: "Department of Economics",
    institution: "Addis Ababa University — PhD from Erasmus University",
    initials: "AG",
    expertise: ["African Debt Crisis", "Trade & Poverty", "Macroeconomic Modeling", "Development Economics"],
    highlight: "Consults for the African Development Bank — Ethiopia's leading macroeconomist",
    bio: "With 25+ years of research experience, he taught at the School of Oriental and African Studies (SOAS) in London and consults for the AfDB. Known for candid, evidence-based policy critiques on the impact of global shocks — from the Ukraine war to climate change — on household poverty across Africa.",
    category: "Public Affairs & Economics",
    affiliations: ["African Development Bank", "SOAS London", "IGC"],
    icon: <Scale className="w-4 h-4" />,
  },
  {
    name: "Prof. Ariaya Hymete",
    title: "Full Professor, Pharmacy",
    department: "Department of Pharmaceutical Chemistry & Pharmacognosy",
    institution: "AAU — 37+ years of service",
    initials: "AH",
    expertise: ["Natural Products Chemistry", "Bio-Materials", "Drug Delivery Systems", "Parasitology"],
    highlight: "Gold Medal for Best Researcher — Ethiopian Pharmaceutical Association",
    bio: "A Full Professor since 2016 with nearly four decades of service. His expertise bridges pharmacy and bio-materials research — from extracting bioplastics from Enset to developing novel drug delivery systems. Published in PLOS ONE and recognized as one of Ethiopia's most decorated pharmaceutical researchers.",
    category: "Engineering & Pharmacy",
    affiliations: ["PLOS ONE", "Ethiopian Pharma. Assoc.", "Toronto-AAU Collaboration"],
    icon: <Beaker className="w-4 h-4" />,
  },
  {
    name: "Dr. Frehiwot Woldehanna",
    title: "Faculty, Biomedical Engineering",
    department: "AAiT — Addis Ababa Institute of Technology",
    institution: "Addis Ababa University",
    initials: "FW",
    expertise: ["Bioinstrumentation", "Energy Systems", "Med-Tech Policy", "Government Regulation"],
    highlight: "Former Deputy Minister of Science & Higher Education",
    bio: "A rare combination of deep technical expertise in biomedical engineering and high-level policy experience. As Former Deputy Minister, she shaped Ethiopia's science and higher education strategy. Her current work at AAiT focuses on bioinstrumentation and bridging the gap between med-tech innovation and government regulation.",
    category: "Engineering & Pharmacy",
    affiliations: ["Ministry of Science & HE", "AAiT"],
    icon: <Building2 className="w-4 h-4" />,
  },
];

const categoryConfig: Record<string, { gradient: string; badge: string; accent: string; dot: string }> = {
  "Medical & Health Sciences": {
    gradient: "from-[hsl(350,80%,55%)] to-[hsl(330,70%,45%)]",
    badge: "bg-[hsl(350,80%,95%)] text-[hsl(350,60%,40%)] border border-[hsl(350,60%,85%)]",
    accent: "bg-[hsl(350,80%,55%)]",
    dot: "bg-[hsl(350,80%,55%)]",
  },
  "Computer Science & AI": {
    gradient: "from-primary to-[hsl(220,70%,45%)]",
    badge: "bg-[hsl(207,68%,95%)] text-primary border border-[hsl(207,50%,85%)]",
    accent: "bg-primary",
    dot: "bg-primary",
  },
  "Public Affairs & Economics": {
    gradient: "from-[hsl(35,90%,55%)] to-[hsl(25,80%,45%)]",
    badge: "bg-[hsl(35,90%,95%)] text-[hsl(35,70%,35%)] border border-[hsl(35,60%,85%)]",
    accent: "bg-[hsl(35,90%,55%)]",
    dot: "bg-[hsl(35,90%,55%)]",
  },
  "Engineering & Pharmacy": {
    gradient: "from-[hsl(160,60%,40%)] to-[hsl(170,50%,30%)]",
    badge: "bg-[hsl(160,50%,95%)] text-[hsl(160,50%,30%)] border border-[hsl(160,40%,85%)]",
    accent: "bg-[hsl(160,60%,40%)]",
    dot: "bg-[hsl(160,60%,40%)]",
  },
};

const MentorCard = ({ mentor }: { mentor: Mentor }) => {
  const config = categoryConfig[mentor.category];

  return (
    <div className="group relative bg-white rounded-3xl border border-border/60 shadow-sm hover:shadow-2xl hover:shadow-black/[0.08] hover:-translate-y-1.5 transition-all duration-500 overflow-hidden">
      {/* Top accent bar */}
      <div className={`h-1.5 w-full bg-gradient-to-r ${config.gradient}`} />

      <div className="p-6 space-y-4">
        {/* Header: initials + name */}
        <div className="flex items-start gap-4">
          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${config.gradient} flex items-center justify-center text-white text-lg font-bold flex-shrink-0 shadow-lg`}>
            {mentor.initials}
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-foreground font-bold text-[15px] leading-tight">{mentor.name}</h3>
            <p className="text-muted-foreground text-xs mt-1 leading-snug">{mentor.title}</p>
            <p className="text-muted-foreground/60 text-[11px] mt-0.5">{mentor.institution}</p>
          </div>
        </div>

        {/* Category badge */}
        <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider ${config.badge}`}>
          {mentor.icon}
          {mentor.category}
        </div>

        {/* Bio */}
        <p className="text-muted-foreground text-[13px] leading-relaxed">
          {mentor.bio}
        </p>

        {/* Expertise tags */}
        <div className="flex flex-wrap gap-1.5">
          {mentor.expertise.map((tag) => (
            <span key={tag} className="px-2.5 py-1 bg-secondary text-muted-foreground text-[10px] font-medium rounded-full">
              {tag}
            </span>
          ))}
        </div>

        {/* Highlight */}
        <div className="bg-secondary/80 rounded-2xl px-4 py-3 border border-border/40 flex items-start gap-2.5">
          <Award className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
          <p className="text-foreground/80 text-xs font-medium leading-relaxed">
            {mentor.highlight}
          </p>
        </div>

        {/* Affiliations */}
        <div className="flex flex-wrap gap-2 pt-1">
          {mentor.affiliations.map((aff) => (
            <span key={aff} className="inline-flex items-center gap-1 text-[10px] text-muted-foreground/70 font-medium">
              <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
              {aff}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const ResearchOpportunities = () => {
  const col1 = mentors.filter((_, i) => i % 3 === 0);
  const col2 = mentors.filter((_, i) => i % 3 === 1);
  const col3 = mentors.filter((_, i) => i % 3 === 2);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Dark Hero — matches navbar */}
      <section className="relative pt-32 pb-24 bg-foreground overflow-hidden">
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />

        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/10 text-white/70 text-xs font-medium tracking-wider uppercase mb-8">
            <BookOpen className="w-3.5 h-3.5" />
            Research Mentorship Program
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 max-w-4xl mx-auto leading-[1.1]">
            Work Directly With
            <span className="block text-primary"> World-Leading Professors</span>
          </h1>

          <p className="text-white/60 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
            Get matched with distinguished researchers from Addis Ababa University and international institutions. Gain hands-on experience in cutting-edge research.
          </p>

          <div className="flex items-center justify-center gap-4 flex-wrap">
            <a
              href="#mentors"
              className="inline-block px-10 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors shadow-lg shadow-primary/30"
            >
              Explore Mentors
            </a>
            <a
              href="#mentors"
              className="inline-block px-10 py-3.5 rounded-full bg-white/10 text-white font-semibold text-sm hover:bg-white/20 transition-colors border border-white/10"
            >
              Learn More
            </a>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-center gap-10 md:gap-16 mt-16 text-white/80">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white">9</div>
              <div className="text-xs text-white/50 mt-1 uppercase tracking-wider">Mentors</div>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white">4</div>
              <div className="text-xs text-white/50 mt-1 uppercase tracking-wider">Research Fields</div>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white">$30M+</div>
              <div className="text-xs text-white/50 mt-1 uppercase tracking-wider">In Funding</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mentors — Staggered Masonry */}
      <section id="mentors" className="py-24 bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <p className="section-label">OUR MENTORS</p>
            <h2 className="section-title">Distinguished Research Faculty</h2>
            <p className="text-muted-foreground text-lg mt-3 max-w-2xl mx-auto">
              Each mentor brings decades of expertise, international affiliations, and a track record of groundbreaking research.
            </p>
          </div>

          {/* Desktop masonry */}
          <div className="hidden md:grid grid-cols-3 gap-6 items-start max-w-6xl mx-auto">
            <div className="flex flex-col gap-6">
              {col1.map((mentor) => (
                <MentorCard key={mentor.name} mentor={mentor} />
              ))}
            </div>
            <div className="flex flex-col gap-6 mt-20">
              {col2.map((mentor) => (
                <MentorCard key={mentor.name} mentor={mentor} />
              ))}
            </div>
            <div className="flex flex-col gap-6 mt-10">
              {col3.map((mentor) => (
                <MentorCard key={mentor.name} mentor={mentor} />
              ))}
            </div>
          </div>

          {/* Mobile */}
          <div className="md:hidden flex flex-col gap-6">
            {mentors.map((mentor) => (
              <MentorCard key={mentor.name} mentor={mentor} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
};

export default ResearchOpportunities;
