import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Link2, GitBranch, Send } from "lucide-react";
import { cvData } from "../data/cv";
import { useInView } from "../hooks/useScrollspy";

const { personal } = cvData;

const contactItems = [
  { icon: Mail, label: "Email", value: personal.email, href: `mailto:${personal.email}` },
  { icon: Phone, label: "Phone", value: personal.phone, href: `tel:${personal.phone}` },
  { icon: MapPin, label: "Location", value: personal.location, href: null },
  { icon: Link2, label: "LinkedIn", value: personal.linkedin, href: `https://${personal.linkedin}` },
  { icon: GitBranch, label: "GitHub", value: personal.github, href: `https://${personal.github}` },
];

export default function Contact() {
  const [ref, inView] = useInView();

  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-tag">Let&apos;s talk</span>
          <h2 className="section-title">Contact</h2>
          <p className="section-desc">
            Open to new challenges, collaborations, and SAP BTP projects.
          </p>
        </motion.div>

        <div className="contact-grid">
          <div className="contact-info">
            {contactItems.map(({ icon: Icon, label, value, href }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="contact-item card"
              >
                <div className="contact-icon">
                  <Icon size={18} />
                </div>
                <div>
                  <span className="contact-label">{label}</span>
                  {href ? (
                    <a href={href} className="contact-value" target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                      {value}
                    </a>
                  ) : (
                    <p className="contact-value">{value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="contact-cta card"
          >
            <h3>Ready to work together?</h3>
            <p>
              Whether you have a project in mind or just want to connect — drop me a line and I'll
              get back to you within 24 hours.
            </p>
            <a href={`mailto:${personal.email}`} className="btn-primary btn-full">
              <Send size={16} />
              Send a message
            </a>
          </motion.div>
        </div>
      </div>

      <div className="footer-bar">
        <p>© {new Date().getFullYear()} {personal.name} — Built with React &amp; Vite</p>
      </div>
    </section>
  );
}
