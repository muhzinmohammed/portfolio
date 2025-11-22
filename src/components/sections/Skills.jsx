import { motion } from 'framer-motion';
import skillsData from '../../data/skills.json';
import { GradientText } from '../ui/GradientText';
import { staggerContainer, fadeInUp, rotateIn } from '../../utils/animationConfig';
import './Skills.css';

const SkillCard = ({ skill, index }) => {
  return (
    <motion.div
      className="skill-card"
      variants={rotateIn}
      whileHover={{ scale: 1.05, rotate: 2, y: -5 }}
      initial={{ opacity: 0, y: 50, rotate: -10 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5, type: 'spring' }}
    >
      {/* Animated background gradient on hover */}
      <motion.div
        className="skill-card-glow"
        initial={false}
      />
      <div className="skill-card-content">
        <div className="skill-card-header">
          <motion.div
            className="skill-card-title-wrapper"
            whileHover={{ x: 5 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            <motion.span
              className="skill-icon"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3, delay: index * 0.2 }}
            >
              {skill.icon}
            </motion.span>
            <h3 className="skill-name">
              {skill.name}
            </h3>
          </motion.div>
          <motion.span
            className="skill-level"
            whileHover={{ scale: 1.2 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            {skill.level}%
          </motion.span>
        </div>
        <div className="skill-progress-bar">
          <motion.div
            className="skill-progress-fill"
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: index * 0.1, ease: 'easeOut' }}
          >
            {/* Shimmer effect */}
            <motion.div
              className="skill-progress-shimmer"
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 2, delay: index * 0.1 }}
            />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        <motion.div
          className="skills-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="skills-title">
            <GradientText>Skills & Technologies</GradientText>
          </h2>
          <p className="skills-subtitle">
            Technologies I work with to bring ideas to life
          </p>
        </motion.div>

        {skillsData.skills.map((category, categoryIndex) => (
          <motion.div
            key={category.category}
            className="skills-category"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
          >
            <h3 className="skills-category-title">
              <span className="skills-category-indicator" />
              {category.category}
            </h3>
            <motion.div
              className="skills-grid"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {category.items.map((skill, index) => (
                <SkillCard
                  key={skill.name}
                  skill={skill}
                  index={categoryIndex * 10 + index}
                />
              ))}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

