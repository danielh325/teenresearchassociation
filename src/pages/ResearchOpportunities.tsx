import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import SEOHead from "@/components/SEOHead";
import { ArrowRight } from "lucide-react";

interface Mentor {
  name: string;
  title: string;
  institution: string;
  bio: string;
  expertise: string[];
  highlight: string;
  category: string;
}

const mentors: Mentor[] = [
  {
    name: "Prof. Abebaw Fekadu Wassie",
    title: "Clinical Professor of Global Mental Health",
    institution: "Addis Ababa University & Brighton and Sussex Medical School",
    expertise: ["Clinical Trials", "Implementation Science", "Treatment-Resistant Depression", "Drug Discovery"],
    highlight: "Leads projects totaling over $30M in funding",
    bio: "A world-renowned leader who developed the 'Maudsley Staging Method' for treatment-resistant depression. He heads the World Bank-funded Africa Centre of Excellence in Therapeutic Discovery (CDT-Africa) at Tikur Anbessa Hospital — a 700-bed facility treating patients across East Africa.",
    category: "Medical & Health Sciences",
  },
  {
    name: "Dr. Fikru Tsehayneh",
    title: "Associate Professor & Head of Neurology",
    institution: "Addis Ababa University",
    expertise: ["Stroke & Vascular Neurology", "Neurodegenerative Diseases", "Quality-of-Care Research"],
    highlight: "Leads Ethiopia's most complex neurological cases at Tikur Anbessa Hospital",
    bio: "One of Ethiopia's few specialized stroke and vascular neurologists. His published research on neurodegenerative diseases and quality-of-care indicators for stroke patients directly shapes treatment protocols across the region.",
    category: "Medical & Health Sciences",
  },
  {
    name: "Prof. Kaleab Asres",
    title: "Professor of Pharmacognosy",
    institution: "Addis Ababa University",
    expertise: ["Ethnomedicine", "Anticancer Compounds", "Natural Product Chemistry", "Cytotoxicity Screening"],
    highlight: "International co-authorship network spanning Germany & the UK",
    bio: "Ethiopia's primary authority on ethnomedicine. His 2025 research isolates cytotoxic and anticancer compounds from indigenous plants — screening 22+ species against human breast, lung, bladder, and cervical cancer cell lines.",
    category: "Medical & Health Sciences",
  },
  {
    name: "Dr. Martha Yifiru Tachbelie",
    title: "Associate Professor, Information Science",
    institution: "AAU — PhD from Hamburg University",
    expertise: ["NLP for Under-Resourced Languages", "Speech-to-Speech Translation", "Multilingual ASR", "Healthcare AI"],
    highlight: "Google Faculty Research Award winner & ACL board member",
    bio: "A pioneering researcher in Natural Language Processing for Ethiopian languages. She developed end-to-end multilingual automatic speech recognition systems and speech-to-speech translation specifically for healthcare settings.",
    category: "Computer Science & AI",
  },
  {
    name: "Dr. Solomon Atnafu",
    title: "Associate Professor, Computer Science",
    institution: "AAU — Former CS Department Head",
    expertise: ["Information Retrieval", "Mobile Systems", "Machine Learning", "Satellite Imagery Analysis"],
    highlight: "Applied ML to satellite imagery for drought prediction across Ethiopia",
    bio: "Former Head of Computer Science and Associate Director of CITRI. His pioneering work applies machine learning to environmental data — using satellite imagery to predict drought and crop yields, directly impacting food security policy across the Horn of Africa.",
    category: "Computer Science & AI",
  },
  {
    name: "Dr. Fana Gebresenbet",
    title: "Director, Institute for Peace & Security Studies",
    institution: "Addis Ababa University",
    expertise: ["Political Economy", "Migration & Conflict", "Urbanization", "Security Policy"],
    highlight: "PI on UKRI-funded urbanization-conflict research project",
    bio: "Appointed Director of IPSS in April 2023 by the AAU President. He specializes in the political economy of development, leading a UKRI-funded project examining how rapid urbanization fuels conflict across Africa.",
    category: "Public Affairs & Economics",
  },
  {
    name: "Prof. Alemayehu Geda",
    title: "Professor of Macroeconomics & International Economics",
    institution: "Addis Ababa University — PhD from Erasmus University",
    expertise: ["African Debt Crisis", "Trade & Poverty", "Macroeconomic Modeling", "Development Economics"],
    highlight: "Consults for the African Development Bank — Ethiopia's leading macroeconomist",
    bio: "With 25+ years of research experience, he taught at the School of Oriental and African Studies (SOAS) in London and consults for the AfDB. Known for candid, evidence-based policy critiques on the impact of global shocks on household poverty across Africa.",
    category: "Public Affairs & Economics",
  },
  {
    name: "Prof. Ariaya Hymete",
    title: "Full Professor, Pharmacy",
    institution: "AAU — 37+ years of service",
    expertise: ["Natural Products Chemistry", "Bio-Materials", "Drug Delivery Systems", "Parasitology"],
    highlight: "Gold Medal for Best Researcher — Ethiopian Pharmaceutical Association",
    bio: "A Full Professor since 2016 with nearly four decades of service. His expertise bridges pharmacy and bio-materials research — from extracting bioplastics from Enset to developing novel drug delivery systems. Published in PLOS ONE.",
    category: "Engineering & Pharmacy",
  },
  {
    name: "Dr. Frehiwot Woldehanna",
    title: "Faculty, Biomedical Engineering",
    institution: "Addis Ababa University — AAiT",
    expertise: ["Bioinstrumentation", "Energy Systems", "Med-Tech Policy", "Government Regulation"],
    highlight: "Former Deputy Minister of Science & Higher Education",
    bio: "A rare combination of deep technical expertise in biomedical engineering and high-level policy experience. As Former Deputy Minister, she shaped Ethiopia's science and higher education strategy. Her current work focuses on bioinstrumentation and bridging med-tech innovation with government regulation.",
    category: "Engineering & Pharmacy",
  },
];

const MentorCard = ({ mentor }: { mentor: Mentor }) => {
  return (
    <article className="group glass-card-strong rounded-2xl p-5 sm:p-6 hover:shadow-xl hover:shadow-primary/[0.06] hover:-translate-y-1 transition-all duration-500">
      <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground/50 font-medium mb-3 sm:mb-4">
        {mentor.category}
      </p>
      <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-foreground leading-tight mb-1 tracking-tight">
        {mentor.name}
      </h3>
      <p className="text-xs sm:text-sm lg:text-[15px] text-muted-foreground leading-relaxed">
        {mentor.title}
      </p>
      <p className="text-[11px] sm:text-xs lg:text-[13px] text-muted-foreground/40 mb-4 sm:mb-5">
        {mentor.institution}
      </p>
      <p className="text-xs sm:text-sm lg:text-[15px] text-muted-foreground/70 leading-[1.8] mb-4 sm:mb-5">
        {mentor.bio}
      </p>
      <p className="text-[11px] sm:text-xs lg:text-[13px] text-muted-foreground/35 leading-relaxed mb-3 sm:mb-4">
        {mentor.expertise.join(" · ")}
      </p>
      <p className="text-[11px] sm:text-xs lg:text-[13px] font-medium text-foreground/60 italic">
        "{mentor.highlight}"
      </p>
    </article>
  );
};

const ResearchOpportunities = () => {
  const col1 = mentors.filter((_, i) => i % 3 === 0);
  const col2 = mentors.filter((_, i) => i % 3 === 1);
  const col3 = mentors.filter((_, i) => i % 3 === 2);

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Research Opportunities & Mentorship"
        description="Explore research mentorship opportunities for high school and middle school students. Connect with professors and researchers from top universities worldwide."
        path="/research-opportunities"
      />
      <Navbar />

      {/* Hero */}
      <section className="relative pt-28 sm:pt-40 pb-20 sm:pb-32 bg-foreground overflow-hidden">
        <div className="absolute top-0 right-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-primary/15 rounded-full blur-[100px] sm:blur-[140px]" />
        <div className="absolute bottom-0 left-1/4 w-[200px] sm:w-[400px] h-[200px] sm:h-[400px] bg-primary/8 rounded-full blur-[80px] sm:blur-[120px]" />
        <div className="absolute top-1/2 right-1/3 w-[150px] sm:w-[300px] h-[150px] sm:h-[300px] bg-accent/10 rounded-full blur-[60px] sm:blur-[100px]" />

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.05] backdrop-blur-sm mb-6 sm:mb-10">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-white/50 font-medium">
              Research Mentorship
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight max-w-3xl">
            Work with
            <br />
            world-leading
            <br />
            <span className="text-primary">professors.</span>
          </h1>

          <p className="text-white/40 text-base sm:text-lg mt-6 sm:mt-8 max-w-lg leading-relaxed">
            Get matched with distinguished researchers from Addis Ababa University and international institutions.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 mt-8 sm:mt-10">
            <a
              href="#mentors"
              className="inline-flex items-center gap-2 px-6 sm:px-7 py-2.5 sm:py-3 rounded-full bg-primary text-primary-foreground text-xs sm:text-sm font-semibold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25"
            >
              Explore Mentors
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="#mentors"
              className="inline-flex items-center gap-2 px-6 sm:px-7 py-2.5 sm:py-3 rounded-full border border-white/10 bg-white/[0.05] backdrop-blur-sm text-white/60 text-xs sm:text-sm font-medium hover:bg-white/10 hover:text-white/80 transition-all"
            >
              Learn More
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-8 sm:gap-16 mt-14 sm:mt-20">
            {[
              ["9", "Mentors"],
              ["4", "Fields"],
              ["$30M+", "In Funding"],
            ].map(([value, label]) => (
              <div key={label}>
                <div className="text-xl sm:text-2xl font-semibold text-white tracking-tight">{value}</div>
                <div className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-white/25 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mentors */}
      <section id="mentors" className="py-16 sm:py-24 md:py-32">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto mb-12 sm:mb-20">
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground/40 font-medium mb-2">
              Our Mentors
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-foreground tracking-tight">
              Distinguished Faculty
            </h2>
          </div>

          {/* Desktop masonry */}
          <div className="hidden md:grid grid-cols-3 gap-5 items-start max-w-6xl mx-auto">
            <div className="flex flex-col gap-5">
              {col1.map((mentor) => (
                <MentorCard key={mentor.name} mentor={mentor} />
              ))}
            </div>
            <div className="flex flex-col gap-5 mt-16">
              {col2.map((mentor) => (
                <MentorCard key={mentor.name} mentor={mentor} />
              ))}
            </div>
            <div className="flex flex-col gap-5 mt-8">
              {col3.map((mentor) => (
                <MentorCard key={mentor.name} mentor={mentor} />
              ))}
            </div>
          </div>

          {/* Mobile */}
          <div className="md:hidden flex flex-col gap-4 sm:gap-5">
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
