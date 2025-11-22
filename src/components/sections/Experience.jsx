import { motion } from 'framer-motion';
import experienceData from '../../data/experience.json';
import { GradientText } from '../ui/GradientText';
import { staggerContainer, fadeInUp } from '../../utils/animationConfig';
import './Experience.css';

export const Experience = () => {
  return (
    <section id="experience" className="experience-section">
      <div className="experience-container">
        <motion.div
          className="experience-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="experience-title">
            <GradientText>Work Experience</GradientText>
          </h2>
          <p className="experience-subtitle">
            My professional journey and career milestones
          </p>
        </motion.div>

        <div className="experience-timeline-wrapper">
          {/* Timeline Line */}
          <div className="experience-timeline-line" />

          <motion.div
            className="experience-timeline"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {experienceData.experience.map((exp, index) => (
              <motion.div
                key={exp.id}
                className="experience-item"
                variants={fadeInUp}
              >
                {/* Timeline Dot */}
                <div className="experience-dot" />

                {/* Content Card */}
                <motion.div
                  className={`experience-card ${index % 2 === 0 ? 'experience-card-left' : 'experience-card-right'}`}
                  whileHover={{ scale: 1.02, x: index % 2 === 0 ? 10 : -10 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <div className="experience-card-content">
                    <div className="experience-card-header">
                      <h3 className="experience-position">{exp.position}</h3>
                      <div className="experience-badges">
                        {exp.current && (
                          <span className="experience-badge experience-badge-current">
                            Current
                          </span>
                        )}
                        <span className="experience-badge experience-badge-type">
                          {exp.type === 'full-time' ? 'Full-time' : exp.type === 'internship' ? 'Internship' : exp.type === 'research' ? 'Research' : exp.type}
                        </span>
                      </div>
                    </div>
                    <h4 className="experience-company">
                      {exp.company}
                    </h4>
                    <p className="experience-meta">
                      {exp.duration} • {exp.location}
                    </p>
                    <p className="experience-description">{exp.description}</p>

                    {/* Achievements */}
                    <ul className="experience-achievements">
                      {exp.achievements.map((achievement, idx) => (
                        <li key={idx} className="experience-achievement">
                          <span className="experience-achievement-icon">▹</span>
                          {achievement}
                        </li>
                      ))}
                    </ul>

                    {/* Technologies */}
                    <div className="experience-tech">
                      {exp.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="experience-tech-tag"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

