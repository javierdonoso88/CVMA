import { motion } from "framer-motion";
import { cvData } from "../data/cv";
import { useInView } from "../hooks/useScrollspy";

const { skills } = cvData;

const CATEGORIES = [
  { key: "cloud", label: "Cloud & SAP BTP", color: "tag-cloud" },
  { key: "frontend", label: "Frontend", color: "tag-frontend" },
  { key: "backend", label: "Backend & APIs", color: "tag-backend" },
  { key: "data", label: "Data & Analytics", color: "tag-data" },
  { key: "tools", label: "Tools & DevOps", color: "tag-tools" },
];

export default function Skills() {
  const [ref, inView] = useInView();

  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-tag">Expertise</span>
          <h2 className="section-title">Skills</h2>
        </motion.div>

        <div className="skills-grid">
          {CATEGORIES.map((cat, ci) => (
            <motion.div
              key={cat.key}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: ci * 0.07 }}
              className="card skills-card"
            >
              <h3 className="skills-category">{cat.label}</h3>
              <div className="tag-group">
                {skills[cat.key].map((skill, si) => (
                  <motion.span
                    key={skill}
                    className={`tag ${cat.color}`}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: ci * 0.07 + si * 0.04 }}
                    whileHover={{ scale: 1.07 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
