import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import projectsData from '../../data/projects.json';
import { GradientText } from '../ui/GradientText';
import { staggerContainer, fadeInUp } from '../../utils/animationConfig';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

export const Projects = () => {
  const [filter, setFilter] = useState('All');
  const sectionRef = useRef(null);
  const categories = ['All', ...new Set(projectsData.projects.map(p => p.category))];

  const filteredProjects = filter === 'All'
    ? projectsData.projects
    : projectsData.projects.filter(p => p.category === filter);

  useEffect(() => {
    if (sectionRef.current) {
      gsap.fromTo(
        sectionRef.current.querySelector('h2'),
        { opacity: 0, y: -50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    }
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="projects-section">
      <div className="projects-container">
        <motion.div
          className="projects-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="projects-title">
            <GradientText>Featured Projects</GradientText>
          </h2>
          <p className="projects-subtitle">
            A collection of my recent work and creative solutions
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          className="projects-filters"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {categories.map((category, index) => (
            <motion.button
              key={category}
              onClick={() => setFilter(category)}
              className={`projects-filter-button ${filter === category ? 'projects-filter-button-active' : ''}`}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="projects-grid"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                className="projects-card projects-card-featured"
                variants={fadeInUp}
                layout
                initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.9, rotateY: 15 }}
                whileHover={{ y: -10, scale: 1.02, rotateY: 5 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                {/* Featured Badge */}
                {project.featured && (
                  <div className="projects-badge">
                    Featured
                  </div>
                )}

                {/* Project Image Placeholder */}
                <div className="projects-image">
                  <div className="projects-image-overlay">
                    <span className="projects-image-text">{project.technologies[0]?.[0] || 'P'}</span>
                  </div>
                  <div className="projects-image-darken" />
                </div>

                <div className="projects-content">
                  <h3 className="projects-card-title">
                    {project.title}
                  </h3>
                  {project.collaborators && (
                    <p className="projects-collaborators">
                      Collaboration: {project.collaborators}
                    </p>
                  )}
                  <p className="projects-description">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="projects-tech">
                    {project.technologies.slice(0, 3).map((tech, idx) => (
                      <span
                        key={idx}
                        className="projects-tech-tag"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="projects-tech-tag">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="projects-actions">
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="projects-link projects-link-primary"
                      >
                        View Live
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="projects-link projects-link-secondary"
                      >
                        GitHub
                      </a>
                    )}
                  </div>
                </div>

                {/* Hover Glow Effect */}
                <div className="projects-glow" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

