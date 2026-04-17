import { motion } from "framer-motion";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const images = [
  { src: gallery1, span: "col-span-2 row-span-2" },
  { src: gallery2, span: "" },
  { src: gallery3, span: "" },
  { src: gallery4, span: "" },
  { src: gallery5, span: "col-span-2" },
  { src: gallery6, span: "" },
];

const GallerySection = () => {
  return (
    <section id="gallery" className="section-padding">
      <div className="container-site">
        <div className="mb-16" data-text-reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-primary mb-4">05 // Gallery</p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[0.95]">
            THE <span className="text-gradient-primary">FACILITY</span>
          </h2>
        </div>

        <div className="h-px mb-12 origin-left bg-gradient-to-r from-primary/30 via-primary/10 to-transparent" data-reveal-line />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 auto-rows-[180px] md:auto-rows-[220px]" data-stagger-grid>
          {images.map((img, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className={`group overflow-hidden rounded-xl relative cursor-pointer ${img.span}`}
            >
              <img
                src={img.src}
                alt={`Pulse Fitness facility ${i + 1}`}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
              />
              {/* Gradient color overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-transparent to-primary/0 group-hover:from-primary/15 group-hover:to-primary/10 transition-all duration-500" />
              {/* Bottom glow bar */}
              <div
                className="absolute bottom-0 left-0 right-0 h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                style={{ background: "linear-gradient(90deg, hsl(0, 79%, 52%), hsl(0, 100%, 65%))" }}
              />
              {/* Glow border on hover */}
              <div className="absolute inset-0 rounded-xl border border-transparent group-hover:border-primary/20 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
