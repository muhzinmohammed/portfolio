import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { GradientText } from './GradientText';
import { ResumeButton } from './ResumeButton';
import './NavBar.css';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Projects', path: '/#projects' },
  { name: 'Experience', path: '/#experience' },
  { name: 'Education', path: '/#education' },
  { name: 'Skills', path: '/#skills' },
  { name: 'Leadership', path: '/#leadership' },
  { name: 'Contact', path: '/#contact' },
];

export const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('Home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (name, path) => {
    setActiveSection(name);
    if (path.startsWith('/#')) {
      const id = path.substring(2);
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setMobileMenuOpen(false);
  };

  return (
    <motion.nav
      className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="navbar-container">
        <div className="navbar-content">
          <motion.div
            className="navbar-logo"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            <GradientText className="navbar-logo-text">Portfolio</GradientText>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="navbar-desktop">
            {navItems.map((item) => (
              <motion.div
                key={item.name}
                className="navbar-item"
                whileHover={{ scale: 1.1 }}
              >
                <button
                  onClick={() => handleNavClick(item.name, item.path)}
                  className={`navbar-link ${activeSection === item.name ? 'navbar-link-active' : ''}`}
                >
                  {item.name}
                </button>
                {activeSection === item.name && (
                  <motion.div
                    className="navbar-indicator"
                    layoutId="activeSection"
                    initial={false}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </motion.div>
            ))}
            <ResumeButton variant="outline" className="navbar-resume-button" />
          </div>

          {/* Mobile Menu Button */}
          <button
            className="navbar-mobile-button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="navbar-mobile-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={mobileMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="navbar-mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="navbar-mobile-content">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item.name, item.path)}
                  className={`navbar-mobile-link ${activeSection === item.name ? 'navbar-mobile-link-active' : ''}`}
                >
                  {item.name}
                </button>
              ))}
              <div className="navbar-mobile-resume">
                <ResumeButton variant="outline" className="navbar-mobile-resume-button" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

