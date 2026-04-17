import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MapPin, Phone, Mail } from "lucide-react";

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container-site">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-primary mb-4">07 // Contact</p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[0.95]">
            GET IN <span className="text-gradient-primary">TOUCH</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {[
              { label: "Name", type: "text", key: "name" as const },
              { label: "Email", type: "email", key: "email" as const },
            ].map((field) => (
              <div key={field.key}>
                <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">
                  {field.label}
                </label>
                <input
                  type={field.type}
                  required
                  value={formData[field.key]}
                  onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                  className="w-full glass-surface rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/30 transition-all border border-transparent"
                />
              </div>
            ))}
            <div>
              <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">
                Message
              </label>
              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full glass-surface rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/30 transition-all resize-none border border-transparent"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg text-sm uppercase tracking-widest font-bold btn-primary-glow text-primary-foreground"
            >
              {submitted ? "Sent!" : "Send Message"} <Send size={16} strokeWidth={1.5} />
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="space-y-8"
          >
            {[
              { icon: MapPin, label: "Address", value: "123 Iron Street, Downtown, NY 10001" },
              { icon: Phone, label: "Phone", value: "+1 (555) 123-4567" },
              { icon: Mail, label: "Email", value: "info@pulsefitness.com" },
            ].map((item) => (
              <div key={item.label} className="flex gap-4 group">
                <div className="w-10 h-10 rounded-lg glass-surface flex items-center justify-center shrink-0 group-hover:shadow-[0_0_15px_hsla(0,79%,52%,0.2)] transition-all duration-300">
                  <item.icon size={18} strokeWidth={1.5} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">{item.label}</p>
                  <p className="text-foreground">{item.value}</p>
                </div>
              </div>
            ))}

            {/* Map embed */}
            <div className="rounded-xl overflow-hidden aspect-video mt-8 border border-border/50">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-74.00425878428698!3d40.74076794379132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259bf5c1654f3%3A0xc80f9cfce5383d5d!2sGoogle!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Pulse Fitness Location"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
