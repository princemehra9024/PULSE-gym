import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import trainer1 from "@/assets/trainer-1.jpg";
import trainer2 from "@/assets/trainer-2.jpg";
import trainer3 from "@/assets/trainer-3.jpg";

const trainers = [
  { name: "Marcus Cole", specialty: "Strength & Conditioning", handle: "@marcus.pulse", image: trainer1 },
  { name: "Elena Voss", specialty: "HIIT & Functional Training", handle: "@elena.voss", image: trainer2 },
  { name: "Jake Brennan", specialty: "CrossFit & Mobility", handle: "@jake.brennan", image: trainer3 },
];

const TrainersSection = () => {
  return (
    <section id="trainers" className="section-padding">
      <div className="container-site">
        <div className="mb-16" data-text-reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-primary mb-4">04 // Trainers</p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[0.95]">
            THE <span className="text-gradient-primary">ROSTER</span>
          </h2>
        </div>

        <div className="h-px mb-12 origin-left bg-gradient-to-r from-primary/30 via-primary/10 to-transparent" data-reveal-line />

        <div className="grid sm:grid-cols-3 gap-4" data-stagger-grid>
          {trainers.map((t) => (
            <motion.div
              key={t.name}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group relative overflow-hidden rounded-xl"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                />
              </div>
              {/* Gradient overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/0 via-transparent to-transparent group-hover:from-primary/10 transition-all duration-500" />
              {/* Bottom gradient accent bar */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary to-primary/40 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl font-black uppercase tracking-tight">{t.name}</h3>
                <p className="text-muted-foreground text-sm mb-2">{t.specialty}</p>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <Instagram size={14} strokeWidth={1.5} className="text-primary" />
                  <span className="font-mono text-xs text-primary">{t.handle}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrainersSection;
