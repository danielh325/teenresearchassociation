import { ArrowRight } from "lucide-react";
import practicalImg from "@/assets/conference/workshop-practical.jpg";
import futuristicImg from "@/assets/conference/workshop-futuristic.jpg";
import foodImg from "@/assets/conference/workshop-food.jpg";

const workshops = [
  { img: practicalImg, title: "Practical Sessions", alt: "Practical workshop sessions" },
  { img: futuristicImg, title: "Futuristic Exhibits", alt: "Futuristic technology exhibits" },
  { img: foodImg, title: "Food & Service", alt: "Conference food and catering" },
];

const WorkshopsSection = () => {
  return (
    <section className="py-16 sm:py-24 bg-foreground">
      <div className="container mx-auto px-4 sm:px-6">
        <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4">
          Venue
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white/80 tracking-tight mb-8 sm:mb-14">
          Available Workshops{" "}
          <span className="text-white/30">(Not open yet!)</span>
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
          {workshops.map((w) => (
            <div key={w.title} className="group">
              <div className="rounded-2xl overflow-hidden aspect-square mb-4 sm:mb-5">
                <img
                  src={w.img}
                  alt={w.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="flex items-center gap-3">
                <h3 className="text-white text-lg sm:text-xl font-semibold">{w.title}</h3>
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/8 flex items-center justify-center text-white/50 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkshopsSection;
