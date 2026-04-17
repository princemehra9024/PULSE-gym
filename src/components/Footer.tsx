import { Instagram, Twitter, Youtube, Facebook } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Pricing", href: "#pricing" },
    { label: "Trainers", href: "#trainers" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ];

  const socials = [
    { icon: Instagram, href: "#" },
    { icon: Twitter, href: "#" },
    { icon: Youtube, href: "#" },
    { icon: Facebook, href: "#" },
  ];

  return (
    <footer className="relative">
      {/* Gradient top border */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-primary/50 to-primary/20" />

      <div className="container-site section-padding py-12 lg:py-16">
        <div className="grid sm:grid-cols-3 gap-12">
          <div>
            <a href="#" className="text-2xl font-black tracking-tighter uppercase text-foreground">
              PULSE<span className="text-gradient-primary">.</span>
            </a>
            <p className="text-muted-foreground text-sm mt-4 leading-relaxed max-w-xs">
              Elite equipment. Expert coaching. No excuses. Your peak starts here.
            </p>
            <div className="flex gap-4 mt-6">
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  className="text-muted-foreground hover:text-primary transition-all duration-300 hover:drop-shadow-[0_0_8px_hsla(0,79%,52%,0.5)]"
                  aria-label="Social media"
                >
                  <s.icon size={18} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-muted-foreground text-sm hover:text-foreground transition-colors relative group"
                  >
                    {link.label}
                    <span className="absolute bottom-0 left-0 w-0 h-px bg-primary group-hover:w-full transition-all duration-300" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-4">Hours</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Mon – Fri: 5:00 AM – 11:00 PM</p>
              <p>Saturday: 6:00 AM – 10:00 PM</p>
              <p>Sunday: 7:00 AM – 9:00 PM</p>
              <p className="text-primary font-mono text-xs mt-4">24/7 KEY FOB ACCESS FOR ELITE+ MEMBERS</p>
            </div>

            {/* Newsletter */}
            <div className="mt-6">
              <p className="text-xs uppercase tracking-widest font-bold mb-3">Newsletter</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 glass-surface rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50 border border-transparent"
                />
                <button className="btn-primary-glow text-primary-foreground px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border/50 mt-12 pt-8 text-center">
          <p className="text-muted-foreground text-xs">
            © {new Date().getFullYear()} Pulse Fitness. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
