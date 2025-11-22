import { motion } from 'framer-motion';
import educationData from '../../data/education.json';
import { GradientText } from '../ui/GradientText';
import { staggerContainer, fadeInUp } from '../../utils/animationConfig';
import './Education.css';

export const Education = () => {
  return (
    <section id="education" className="education-section">
      <div className="education-container">
        <motion.div
          className="education-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="education-title">
            <GradientText>Education</GradientText>
          </h2>
          <p className="education-subtitle">
            My academic journey and learning path
          </p>
        </motion.div>

        <motion.div
          className="education-grid"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {educationData.education.map((edu, index) => (
            <motion.div
              key={edu.id}
              className={`education-card ${edu.status.includes('Currently') ? 'education-card-current' : ''}`}
              variants={fadeInUp}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              {/* Status Badge */}
              {edu.status.includes('Currently') && (
                <div className="education-badge">
                  Current
                </div>
              )}

              {/* Animated background gradient on hover */}
              <motion.div
                className="education-card-glow"
                initial={false}
              />

              <div className="education-card-content">
                <div className="education-card-header">
                  <div>
                    <h3 className="education-institution">
                      {edu.institution}
                    </h3>
                    <p className="education-degree">{edu.degree}</p>
                    <p className="education-location">{edu.location}</p>
                  </div>
                </div>

                <div className="education-meta">
                  <span className="education-duration">
                    {edu.duration}
                  </span>
                  <p className="education-status">{edu.status}</p>
                </div>

                {/* Coursework */}
                <div className="education-coursework">
                  <h4 className="education-coursework-title">Relevant Coursework:</h4>
                  <div className="education-coursework-tags">
                    {edu.coursework.map((course, idx) => (
                      <motion.span
                        key={idx}
                        className="education-coursework-tag"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.05, duration: 0.3 }}
                        whileHover={{ scale: 1.1, backgroundColor: '#a7ef9e', color: '#000' }}
                      >
                        {course}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

