
-- Create research papers table
CREATE TABLE public.research_papers (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  authors TEXT[] NOT NULL DEFAULT '{}',
  abstract TEXT,
  field TEXT NOT NULL,
  published_date DATE,
  doi TEXT,
  keywords TEXT[] DEFAULT '{}',
  pdf_url TEXT,
  thumbnail_url TEXT,
  citation_count INTEGER DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.research_papers ENABLE ROW LEVEL SECURITY;

-- Papers are publicly readable
CREATE POLICY "Research papers are viewable by everyone"
  ON public.research_papers FOR SELECT USING (true);

-- Create storage bucket for PDFs
INSERT INTO storage.buckets (id, name, public) VALUES ('papers', 'papers', true);

-- Public read access for paper PDFs
CREATE POLICY "Paper PDFs are publicly accessible"
  ON storage.objects FOR SELECT USING (bucket_id = 'papers');

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_research_papers_updated_at
  BEFORE UPDATE ON public.research_papers
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Index for search performance
CREATE INDEX idx_research_papers_field ON public.research_papers (field);
CREATE INDEX idx_research_papers_status ON public.research_papers (status);
CREATE INDEX idx_research_papers_published_date ON public.research_papers (published_date DESC);
