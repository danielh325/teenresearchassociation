const VisionSection = () => {
  return (
    <section className="py-16 sm:py-24 glass-section relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/20 to-transparent pointer-events-none" />
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-10 sm:mb-16">
          <p className="section-label">OUR VISION</p>
          <h2 className="section-title">Grow With Us</h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            Middle School & High School Research, Simplified.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {/* Card 1 - Research Experience */}
          <div className="group glass-card-strong rounded-3xl overflow-hidden hover:shadow-xl hover:shadow-primary/[0.08] transition-all duration-500 hover:-translate-y-1">
            <div className="h-40 sm:h-52 flex items-center justify-center bg-gradient-to-br from-white/30 via-white/10 to-primary/[0.08] p-6 sm:p-8">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/10 rounded-2xl blur-2xl scale-110" />
                <div className="relative glass-card-strong rounded-2xl px-6 sm:px-8 py-4 sm:py-5 shadow-lg shadow-primary/[0.05]">
                  <p className="text-3xl sm:text-4xl font-bold text-primary leading-none">348h+</p>
                  <p className="text-muted-foreground text-xs mt-1 font-medium">Research Experience</p>
                </div>
                <div className="absolute -bottom-3 left-4 right-4 h-8 bg-primary/[0.04] rounded-2xl -z-10" />
              </div>
            </div>
            <div className="p-5 sm:p-7">
              <h3 className="text-base sm:text-lg font-bold text-foreground mb-2">
                Gain More Research Experience
              </h3>
              <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                Research is one of the most popular extracurricular activities among the top applicants.
              </p>
            </div>
          </div>

          {/* Card 2 - Tailored Programs */}
          <div className="group glass-card-strong rounded-3xl overflow-hidden hover:shadow-xl hover:shadow-primary/[0.08] transition-all duration-500 hover:-translate-y-1">
            <div className="h-40 sm:h-52 flex items-center justify-center bg-gradient-to-br from-white/30 via-white/10 to-primary/[0.08] p-6 sm:p-8">
              <div className="glass-card rounded-xl p-3 sm:p-4 shadow-lg shadow-primary/[0.05] max-w-[220px] w-full">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <p className="text-primary text-xs font-semibold">Submissions Open!</p>
                </div>
                <p className="text-foreground text-xs sm:text-sm font-medium leading-snug">
                  Project submissions for Teen Research Conference are open!
                </p>
              </div>
            </div>
            <div className="p-5 sm:p-7">
              <h3 className="text-base sm:text-lg font-bold text-foreground mb-2">
                Tailored Programs for Student Researchers
              </h3>
              <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                Our programs are made to specifically provide tailored strategies for student researchers.
              </p>
            </div>
          </div>

          {/* Card 3 - Network */}
          <div className="group glass-card-strong rounded-3xl overflow-hidden hover:shadow-xl hover:shadow-primary/[0.08] transition-all duration-500 hover:-translate-y-1 sm:col-span-2 lg:col-span-1">
            <div className="h-40 sm:h-52 flex items-end justify-center bg-gradient-to-br from-white/30 via-white/10 to-primary/[0.08] p-6 sm:p-8 pb-5 sm:pb-6">
              <div className="glass-card rounded-xl p-3 sm:p-4 shadow-lg shadow-primary/[0.05] w-full max-w-[240px]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-bold flex-shrink-0">
                    EH
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-foreground text-xs sm:text-sm">Eunchan H <span className="text-muted-foreground font-normal">@eunchan</span></p>
                    <p className="text-muted-foreground text-[11px] sm:text-xs mt-0.5">
                      DM me if you want to research together!
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-5 sm:p-7">
              <h3 className="text-base sm:text-lg font-bold text-foreground mb-2">
                Increase Your Network
              </h3>
              <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                Learn from each other, join other organizations, start new organizations, or create your own research team!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
