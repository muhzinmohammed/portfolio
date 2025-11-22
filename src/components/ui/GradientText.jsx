import { motion } from 'framer-motion';
import './GradientText.css';

export const GradientText = ({ children, className = '', animate = true }) => {
  return (
    <motion.span
      className={`gradient-text ${className}`}
      animate={animate ? {
        backgroundPosition: ['0%', '100%', '0%'],
      } : {}}
      transition={animate ? {
        duration: 5,
        repeat: Infinity,
        ease: 'linear',
      } : {}}
      style={animate ? {
        backgroundSize: '200% 100%',
      } : {}}
    >
      {children}
    </motion.span>
  );
};

