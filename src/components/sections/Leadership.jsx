import { motion } from 'framer-motion';
import leadershipData from '../../data/leadership.json';
import { GradientText } from '../ui/GradientText';
import { staggerContainer, fadeInUp } from '../../utils/animationConfig';
import './Leadership.css';

export const Leadership = () => {
  return (
    <section id="leadership" className="leadership-section">
      <div className="leadership-container">
        <motion.div
          className="leadership-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="leadership-title">
            <GradientText>Leadership & Activities</GradientText>
          </h2>
          <p className="leadership-subtitle">
            Community engagement and leadership initiatives
          </p>
        </motion.div>

        <motion.div
          className="leadership-grid"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {leadershipData.leadership.map((role, index) => (
            <motion.div
              key={role.id}
              className="leadership-card"
              variants={fadeInUp}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              {/* Type Badge */}
              <div className={`leadership-badge leadership-badge-${role.type}`}>
                {role.type === 'leadership' ? 'Leadership' : 'Design'}
              </div>

              {/* Animated background gradient on hover */}
              <motion.div
                className="leadership-card-glow"
                initial={false}
              />

              <div className="leadership-card-content">
                <h3 className="leadership-role">
                  {role.role}
                </h3>
                <p className="leadership-organization">{role.organization}</p>
                <p className="leadership-duration">{role.duration}</p>
                
                <p className="leadership-description">{role.description}</p>

                {/* Achievements */}
                <div className="leadership-achievements">
                  <h4 className="leadership-achievements-title">Key Achievements:</h4>
                  <ul className="leadership-achievements-list">
                    {role.achievements.map((achievement, idx) => (
                      <motion.li
                        key={idx}
                        className="leadership-achievement"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1, duration: 0.3 }}
                      >
                        <span className="leadership-achievement-icon">▹</span>
                        {achievement}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Impact */}
                <div className="leadership-impact">
                  <p className="leadership-impact-text">
                    Impact: {role.impact}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

