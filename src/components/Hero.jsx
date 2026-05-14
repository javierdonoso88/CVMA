import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Link2, GitBranch, ChevronDown } from "lucide-react";
import { cvData } from "../data/cv";

const { personal } = cvData;

const links = [
  { icon: Mail, label: personal.email, href: `mailto:${personal.email}` },
  { icon: Phone, label: personal.phone, href: `tel:${personal.phone}` },
  { icon: MapPin, label: personal.location, href: null },
  { icon: Link2, label: "LinkedIn", href: `https://${personal.linkedin}` },
  { icon: GitBranch, label: "GitHub", href: `https://${personal.github}` },
];

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-bg-grid" />
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />

      <div className="container hero-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="hero-badge">Available for opportunities</span>
          <h1 className="hero-name">{personal.name}</h1>
          <h2 className="hero-title">{personal.title}</h2>
          <p className="hero-subtitle">{personal.subtitle}</p>

          <div className="hero-links">
            {links.map(({ icon: Icon, label, href }) => (
              <motion.a
                key={label}
                href={href ?? "#"}
                className="hero-link"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                target={href?.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
              >
                <Icon size={15} />
                <span>{label}</span>
              </motion.a>
            ))}
          </div>

          <motion.div
            className="hero-cta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <a href="#about" className="btn-primary">
              Explore CV
            </a>
            <a href={`mailto:${personal.email}`} className="btn-secondary">
              Get in touch
            </a>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="scroll-hint"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
      >
        <ChevronDown size={22} />
      </motion.a>
    </section>
  );
}
