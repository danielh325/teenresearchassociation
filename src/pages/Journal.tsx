import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import { supabase } from "@/integrations/supabase/client";
import { Search, FileText, Calendar, Users, Tag, ArrowUpRight, BookOpen, Filter } from "lucide-react";
import type { Database } from "@/integrations/supabase/types";

type Paper = Database["public"]["Tables"]["research_papers"]["Row"];

const FIELDS = [
  "All Fields",
  "Medical & Health Sciences",
  "Computer Science",
  "Engineering",
  "Environmental Science",
  "Mathematics",
  "Social Sciences",
  "Economics",
  "Biology",
];

const Journal = () => {
  const [search, setSearch] = useState("");
  const [selectedField, setSelectedField] = useState("All Fields");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const { data: papers = [], isLoading } = useQuery({
    queryKey: ["research-papers"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("research_papers")
        .select("*")
        .eq("status", "published")
        .order("published_date", { ascending: false });
      if (error) throw error;
      return data as Paper[];
    },
  });

  const filtered = papers.filter((p) => {
    const matchesSearch =
      !search ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.authors.some((a) => a.toLowerCase().includes(search.toLowerCase())) ||
      p.abstract?.toLowerCase().includes(search.toLowerCase()) ||
      p.keywords?.some((k) => k.toLowerCase().includes(search.toLowerCase()));
    const matchesField = selectedField === "All Fields" || p.field === selectedField;
    return matchesSearch && matchesField;
  });

  const uniqueFields = ["All Fields", ...new Set(papers.map((p) => p.field))];

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Research Journal"
        description="Browse peer-reviewed research papers published by teen researchers across medical sciences, computer science, engineering, and more."
        path="/journal"
      />
      <Navbar />

      {/* Hero */}
      <section className="relative pt-28 sm:pt-40 pb-14 sm:pb-20 bg-foreground overflow-hidden">
        <div className="absolute top-0 right-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-primary/15 rounded-full blur-[100px] sm:blur-[140px]" />
        <div className="absolute bottom-0 left-1/4 w-[200px] sm:w-[400px] h-[200px] sm:h-[400px] bg-primary/8 rounded-full blur-[80px] sm:blur-[120px]" />

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.05] backdrop-blur-sm mb-6 sm:mb-10">
            <BookOpen className="w-3.5 h-3.5 text-primary" />
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-white/50 font-medium">
              Research Journal
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight max-w-4xl">
            Published{" "}
            <span className="text-primary">Research</span>
          </h1>

          <p className="text-white/40 text-base sm:text-lg mt-4 sm:mt-6 max-w-lg leading-relaxed">
            Explore the collection of peer-reviewed research papers published by our members across diverse scientific fields.
          </p>

          {/* Stats */}
          <div className="flex gap-8 sm:gap-12 mt-8 sm:mt-12">
            {[
              [papers.length.toString(), "Papers"],
              [uniqueFields.length - 1 + "+", "Fields"],
              [new Set(papers.flatMap((p) => p.authors)).size.toString(), "Authors"],
            ].map(([value, label]) => (
              <div key={label}>
                <div className="text-xl sm:text-2xl font-semibold text-white tracking-tight">{value}</div>
                <div className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-white/25 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Search & Filter Bar */}
      <section className="sticky top-[57px] sm:top-[73px] z-40 glass-section-strong border-b border-white/40">
        <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/40" />
              <input
                type="text"
                placeholder="Search papers by title, author, keyword..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 sm:pl-11 pr-4 py-2.5 sm:py-3 rounded-xl glass-input text-foreground text-xs sm:text-sm placeholder:text-muted-foreground/40 focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/20 transition-all"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 -mx-1 px-1">
              <Filter className="w-4 h-4 text-muted-foreground/40 flex-shrink-0" />
              {(papers.length > 0 ? uniqueFields : FIELDS).map((field) => (
                <button
                  key={field}
                  onClick={() => setSelectedField(field)}
                  className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-medium whitespace-nowrap transition-all ${
                    selectedField === field
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "bg-secondary/60 text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  {field}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Papers Grid */}
      <section className="py-10 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6">
          {isLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="rounded-2xl bg-background border border-border/60 p-5 sm:p-6 animate-pulse">
                  <div className="h-4 bg-secondary rounded w-1/3 mb-4" />
                  <div className="h-6 bg-secondary rounded w-3/4 mb-3" />
                  <div className="h-4 bg-secondary rounded w-1/2 mb-6" />
                  <div className="space-y-2">
                    <div className="h-3 bg-secondary rounded" />
                    <div className="h-3 bg-secondary rounded w-5/6" />
                    <div className="h-3 bg-secondary rounded w-4/6" />
                  </div>
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16 sm:py-24">
              <FileText className="w-10 h-10 sm:w-12 sm:h-12 text-muted-foreground/20 mx-auto mb-4" />
              <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2">
                {papers.length === 0 ? "No papers yet" : "No matching papers"}
              </h3>
              <p className="text-muted-foreground/60 text-xs sm:text-sm max-w-md mx-auto">
                {papers.length === 0
                  ? "Research papers will appear here once they are added to the database."
                  : "Try adjusting your search or filter criteria."}
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {filtered.map((paper) => (
                <article
                  key={paper.id}
                  onClick={() => setExpandedId(expandedId === paper.id ? null : paper.id)}
                  className="group relative rounded-2xl glass-card-strong p-5 sm:p-6 hover:shadow-xl hover:shadow-primary/[0.06] hover:-translate-y-0.5 transition-all duration-400 cursor-pointer overflow-hidden"
                >
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/8 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <span className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-primary/10 text-primary text-[10px] sm:text-[11px] font-medium">
                      <Tag className="w-3 h-3" />
                      {paper.field}
                    </span>
                    {paper.pdf_url && (
                      <a
                        href={paper.pdf_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      </a>
                    )}
                  </div>

                  <h3 className="text-sm sm:text-base lg:text-lg font-semibold text-foreground leading-snug tracking-tight mb-2 group-hover:text-primary transition-colors duration-300">
                    {paper.title}
                  </h3>

                  <div className="flex items-center gap-1.5 text-muted-foreground/60 mb-3 sm:mb-4">
                    <Users className="w-3.5 h-3.5 flex-shrink-0" />
                    <p className="text-[11px] sm:text-[13px] truncate">{paper.authors.join(", ")}</p>
                  </div>

                  <p className={`text-[11px] sm:text-[13px] text-muted-foreground/60 leading-relaxed mb-3 sm:mb-4 ${
                    expandedId === paper.id ? "" : "line-clamp-3"
                  }`}>
                    {paper.abstract || "No abstract available."}
                  </p>

                  <div className="w-8 h-[2px] bg-border group-hover:bg-primary/30 group-hover:w-12 transition-all duration-300 mb-3 sm:mb-4" />

                  <div className="flex items-center gap-4 text-[10px] sm:text-[11px] text-muted-foreground/40">
                    {paper.published_date && (
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(paper.published_date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                        })}
                      </span>
                    )}
                    {paper.doi && (
                      <a
                        href={`https://doi.org/${paper.doi}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="hover:text-primary transition-colors"
                      >
                        DOI: {paper.doi}
                      </a>
                    )}
                  </div>

                  {paper.keywords && paper.keywords.length > 0 && expandedId === paper.id && (
                    <div className="flex flex-wrap gap-1.5 mt-3 sm:mt-4">
                      {paper.keywords.map((kw) => (
                        <span key={kw} className="px-2 py-0.5 rounded-full bg-secondary text-muted-foreground/50 text-[9px] sm:text-[10px]">
                          {kw}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Journal;
