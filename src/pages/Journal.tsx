import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
    <div className="min-h-screen bg-secondary/30">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-40 pb-20 bg-foreground overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/15 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-primary/8 rounded-full blur-[120px]" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.05] backdrop-blur-sm mb-10">
            <BookOpen className="w-3.5 h-3.5 text-primary" />
            <span className="text-[11px] uppercase tracking-[0.25em] text-white/50 font-medium">
              Research Journal
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight max-w-4xl">
            Published{" "}
            <span className="text-primary">Research</span>
          </h1>

          <p className="text-white/40 text-lg mt-6 max-w-lg leading-relaxed">
            Explore the collection of peer-reviewed research papers published by our members across diverse scientific fields.
          </p>

          {/* Stats */}
          <div className="flex gap-12 mt-12">
            {[
              [papers.length.toString(), "Papers"],
              [uniqueFields.length - 1 + "+", "Fields"],
              [new Set(papers.flatMap((p) => p.authors)).size.toString(), "Authors"],
            ].map(([value, label]) => (
              <div key={label}>
                <div className="text-2xl font-semibold text-white tracking-tight">{value}</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-white/25 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Search & Filter Bar */}
      <section className="sticky top-[73px] z-40 bg-background/80 backdrop-blur-xl border-b border-border/60">
        <div className="container mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative flex-1 w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/40" />
              <input
                type="text"
                placeholder="Search papers by title, author, keyword..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-secondary/60 border border-border/40 text-foreground text-sm placeholder:text-muted-foreground/40 focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/20 transition-all"
              />
            </div>

            {/* Field Filter */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 w-full md:w-auto">
              <Filter className="w-4 h-4 text-muted-foreground/40 flex-shrink-0" />
              {(papers.length > 0 ? uniqueFields : FIELDS).map((field) => (
                <button
                  key={field}
                  onClick={() => setSelectedField(field)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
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
      <section className="py-16">
        <div className="container mx-auto px-6">
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="rounded-2xl bg-background border border-border/60 p-6 animate-pulse">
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
            <div className="text-center py-24">
              <FileText className="w-12 h-12 text-muted-foreground/20 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {papers.length === 0 ? "No papers yet" : "No matching papers"}
              </h3>
              <p className="text-muted-foreground/60 text-sm max-w-md mx-auto">
                {papers.length === 0
                  ? "Research papers will appear here once they are added to the database."
                  : "Try adjusting your search or filter criteria."}
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((paper) => (
                <article
                  key={paper.id}
                  onClick={() => setExpandedId(expandedId === paper.id ? null : paper.id)}
                  className="group relative rounded-2xl bg-background border border-border/60 p-6 hover:shadow-xl hover:shadow-foreground/[0.03] hover:-translate-y-0.5 transition-all duration-400 cursor-pointer overflow-hidden"
                >
                  {/* Ambient glow */}
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/8 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Field tag */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 text-primary text-[11px] font-medium">
                      <Tag className="w-3 h-3" />
                      {paper.field}
                    </span>
                    {paper.pdf_url && (
                      <a
                        href={paper.pdf_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-base lg:text-lg font-semibold text-foreground leading-snug tracking-tight mb-2 group-hover:text-primary transition-colors duration-300">
                    {paper.title}
                  </h3>

                  {/* Authors */}
                  <div className="flex items-center gap-1.5 text-muted-foreground/60 mb-4">
                    <Users className="w-3.5 h-3.5 flex-shrink-0" />
                    <p className="text-[13px] truncate">{paper.authors.join(", ")}</p>
                  </div>

                  {/* Abstract */}
                  <p className={`text-[13px] text-muted-foreground/60 leading-relaxed mb-4 ${
                    expandedId === paper.id ? "" : "line-clamp-3"
                  }`}>
                    {paper.abstract || "No abstract available."}
                  </p>

                  {/* Divider */}
                  <div className="w-8 h-[2px] bg-border group-hover:bg-primary/30 group-hover:w-12 transition-all duration-300 mb-4" />

                  {/* Meta */}
                  <div className="flex items-center gap-4 text-[11px] text-muted-foreground/40">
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

                  {/* Keywords */}
                  {paper.keywords && paper.keywords.length > 0 && expandedId === paper.id && (
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {paper.keywords.map((kw) => (
                        <span key={kw} className="px-2 py-0.5 rounded-full bg-secondary text-muted-foreground/50 text-[10px]">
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
