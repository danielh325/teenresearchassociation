import { ArrowRight, ArrowUpRight } from "lucide-react";
import logoVertical from "@/assets/logo-vertical.png";

import catAstronomy from "@/assets/conference/cat-astronomy.jpg";
import catBiology from "@/assets/conference/cat-biology.jpg";
import catChemistry from "@/assets/conference/cat-chemistry.jpg";
import catCS from "@/assets/conference/cat-cs.jpg";
import catEarth from "@/assets/conference/cat-earth.jpg";
import catEconomics from "@/assets/conference/cat-economics.jpg";
import catEnvironment from "@/assets/conference/cat-environment.jpg";
import catMaterials from "@/assets/conference/cat-materials.jpg";
import catMath from "@/assets/conference/cat-math.jpg";
import catPhysics from "@/assets/conference/cat-physics.jpg";
import catPsychology from "@/assets/conference/cat-psychology.jpg";
import catRobotics from "@/assets/conference/cat-robotics.jpg";

const categories = [
  { name: "Astronomy", img: catAstronomy },
  { name: "Biology", img: catBiology },
  { name: "Chemistry", img: catChemistry },
  { name: "Computer Science", img: catCS },
  { name: "Earth Science", img: catEarth },
  { name: "Economics & Business", img: catEconomics },
  { name: "Environmental Science", img: catEnvironment },
  { name: "Materials Science", img: catMaterials },
  { name: "Mathematics", img: catMath },
  { name: "Physics", img: catPhysics },
  { name: "Psychology", img: catPsychology },
  { name: "Robotics", img: catRobotics },
];

const ProjectSubmissionSection = () => {
  return (
    <section id="submit" className="py-16 sm:py-24 bg-foreground border-t border-white/5">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Hero */}
        <div className="grid md:grid-cols-2 gap-10 sm:gap-16 items-center mb-14 sm:mb-20">
          <div>
            <p className="text-white/40 text-xs sm:text-sm font-medium mb-3 sm:mb-4">
              Teen Research Conference 2024
            </p>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-[1.05] tracking-tight">
              Project
              <br />
              Submission
            </h2>
            <p className="text-white/40 text-base sm:text-lg mt-4 sm:mt-6 max-w-md leading-relaxed">
              Submit a project to secure your spot at the research conference and receive a chance to win major awards!
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mt-6 sm:mt-8">
              <a
                href={`${import.meta.env.BASE_URL}`}
                className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-full border border-white/15 text-white text-xs sm:text-sm font-medium hover:bg-white/5 transition-colors text-center"
              >
                Go back to main page
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-primary/15 text-primary text-xs sm:text-sm font-medium hover:bg-primary/25 transition-colors"
              >
                <span>Want to showcase your organization? Apply here</span>
                <ArrowUpRight className="w-4 h-4 flex-shrink-0" />
              </a>
            </div>
          </div>

          <div className="hidden md:flex justify-center md:justify-end">
            <img
              src={logoVertical}
              alt="Teen Research Association"
              className="h-48 md:h-64 opacity-70"
              loading="lazy"
            />
          </div>
        </div>

        {/* Categories Grid */}
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4">
            Discover
          </span>
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white/80 tracking-tight mb-8 sm:mb-10">
            Categories
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-5">
            {categories.map((cat) => (
              <div key={cat.name} className="group cursor-pointer">
                <div className="rounded-xl sm:rounded-2xl overflow-hidden aspect-square mb-2.5 sm:mb-3">
                  <img
                    src={cat.img}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <h4 className="text-white/80 text-xs sm:text-sm font-semibold leading-tight">
                    {cat.name}
                  </h4>
                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white/8 flex items-center justify-center text-white/40 group-hover:bg-primary group-hover:text-primary-foreground transition-colors flex-shrink-0">
                    <ArrowRight className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectSubmissionSection;
