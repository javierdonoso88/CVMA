import { motion } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";
import { cvData } from "../data/cv";
import { useInView } from "../hooks/useScrollspy";

const { experience } = cvData;

function ExperienceCard({ item, index }) {
  const [ref, inView] = useInView();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="timeline-item"
    >
      <div className="timeline-dot" />
      <div className="card experience-card">
        <div className="exp-header">
          <div>
            <h3 className="exp-role">{item.role}</h3>
            <div className="exp-meta">
              <span className="exp-company">
                <Briefcase size={13} />
                {item.company}
              </span>
              <span className="exp-location">
                <MapPin size={13} />
                {item.location}
              </span>
            </div>
          </div>
          <span className="exp-period">{item.period}</span>
        </div>

        <p className="exp-description">{item.description}</p>

        <ul className="exp-highlights">
          {item.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>

        <div className="tag-group">
          {item.tech.map((t) => (
            <span key={t} className="tag tag-accent">{t}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const [ref, inView] = useInView();

  return (
    <section id="experience" className="section section-alt">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-tag">Career</span>
          <h2 className="section-title">Experience</h2>
        </motion.div>

        <div className="timeline">
          {experience.map((item, i) => (
            <ExperienceCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
