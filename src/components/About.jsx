import { motion } from "framer-motion";
import { cvData } from "../data/cv";
import { useInView } from "../hooks/useScrollspy";

const { personal, languages } = cvData;

export default function About() {
  const [ref, inView] = useInView();

  return (
    <section id="about" className="section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-tag">About</span>
          <h2 className="section-title">Who I am</h2>
        </motion.div>

        <div className="about-grid">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="about-text"
          >
            <p>{personal.summary}</p>
            <p className="about-secondary">
              I thrive at the crossroads of SAP enterprise ecosystems and modern web development —
              whether it&apos;s integrating AI models into BTP workflows, designing data
              architectures in SAP Datasphere, or crafting pixel-perfect React interfaces that
              delight end users.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="languages-card card"
          >
            <h3 className="card-subtitle">Languages</h3>
            <div className="lang-list">
              {languages.map(({ lang, level, pct }) => (
                <div key={lang} className="lang-item">
                  <div className="lang-header">
                    <span className="lang-name">{lang}</span>
                    <span className="lang-level">{level}</span>
                  </div>
                  <div className="lang-bar-track">
                    <motion.div
                      className="lang-bar-fill"
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${pct}%` } : {}}
                      transition={{ duration: 0.8, delay: 0.4 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
