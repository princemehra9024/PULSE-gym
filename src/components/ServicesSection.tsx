import { motion } from "framer-motion";
import { Dumbbell, UserCheck, Heart, Zap } from "lucide-react";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";

const services = [
  {
    num: "01",
    icon: Dumbbell,
    title: "Gym Training",
    desc: "State-of-the-art equipment across 15,000 sq ft of dedicated training space. Open 24/7.",
    image: gallery1,
    span: "md:col-span-2 md:row-span-2",
    minH: "min-h-[420px]",
  },
  {
    num: "02",
    icon: UserCheck,
    title: "Personal Training",
    desc: "1-on-1 sessions with certified coaches. Custom programming, nutrition, and accountability.",
    image: gallery2,
    span: "",
    minH: "min-h-[200px]",
  },
  {
    num: "03",
    icon: Heart,
    title: "Yoga & Mobility",
    desc: "Restore, recover, and build flexibility. Essential for longevity and injury prevention.",
    image: gallery4,
    span: "",
    minH: "min-h-[200px]",
  },
  {
    num: "04",
    icon: Zap,
    title: "HIIT & Cardio",
    desc: "High-intensity group sessions designed to torch fat, build endurance, and push limits.",
    image: gallery3,
    span: "md:col-span-2",
    minH: "min-h-[240px]",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding">
      <div className="container-site">
        <div className="mb-16" data-text-reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-primary mb-4">02 // Services</p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[0.95]">
            WHAT WE <span className="text-gradient-primary">OFFER</span>
          </h2>
        </div>

        <div className="h-px mb-12 origin-left bg-gradient-to-r from-primary/30 via-primary/10 to-transparent" data-reveal-line />

        <div className="grid md:grid-cols-4 gap-3" data-stagger-grid>
          {services.map((s) => (
            <motion.div
              key={s.title}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className={`group relative overflow-hidden rounded-lg bg-secondary ${s.minH} flex flex-col justify-end ${s.span}`}
            >
              <div className="absolute inset-0 z-0">
                <img
                  src={s.image}
                  className="object-cover w-full h-full opacity-20 group-hover:opacity-40 group-hover:scale-110 transition-all duration-700"
                  alt=""
                />
              </div>
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              {/* Bottom glow line */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary to-primary/50 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-20" />
              <div className="relative z-10 p-6 sm:p-8">
                <span className="font-mono text-sm text-primary mb-2 block tracking-tighter">
                  {s.num} //
                </span>
                <s.icon
                  size={28}
                  strokeWidth={1.5}
                  className="text-foreground mb-4 group-hover:text-primary group-hover:drop-shadow-[0_0_8px_hsla(0,79%,52%,0.5)] transition-all duration-300"
                />
                <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter mb-3">
                  {s.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed max-w-[340px]">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
