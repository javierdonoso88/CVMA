import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import { cvData } from "../data/cv";
import { useInView } from "../hooks/useScrollspy";

const { education, certifications } = cvData;

export default function Education() {
  const [ref, inView] = useInView();

  return (
    <section id="education" className="section">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-tag">Background</span>
          <h2 className="section-title">Education & Certifications</h2>
        </motion.div>

        <div className="edu-grid">
          <div>
            <h3 className="subsection-title">
              <GraduationCap size={18} /> Academic
            </h3>
            <div className="edu-list">
              {education.map((ed, i) => (
                <motion.div
                  key={ed.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="card edu-card"
                >
                  <span className="edu-period">{ed.period}</span>
                  <h4 className="edu-degree">{ed.degree}</h4>
                  <p className="edu-institution">{ed.institution}</p>
                  <p className="edu-spec">{ed.specialization}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="subsection-title">
              <Award size={18} /> Certifications
            </h3>
            <div className="cert-list">
              {certifications.map((cert, i) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, y: 18 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                  className="card cert-card"
                >
                  <div className="cert-left">
                    <span className="cert-issuer">{cert.issuer}</span>
                    <p className="cert-name">{cert.name}</p>
                  </div>
                  <span className="cert-year">{cert.year}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
