import { motion } from 'framer-motion';
import './ResumeButton.css';

export const ResumeButton = ({ className = '', variant = 'primary' }) => {
  const handleDownload = () => {
    // Create a link element
    const link = document.createElement('a');
    // Update this path to your actual resume file location
    link.href = '/resume.pdf'; // Place your resume.pdf in the public folder
    link.download = 'Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.button
      onClick={handleDownload}
      className={`resume-button resume-button-${variant} ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.span
        className="resume-button-content"
        whileHover={{ x: 5 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      >
        <DownloadIcon className="resume-button-icon" />
        Download Resume
      </motion.span>
      <motion.div
        className="resume-button-overlay"
        whileHover={{ opacity: 0.1 }}
        transition={{ duration: 0.3 }}
      />
    </motion.button>
  );
};

// Simple Download icon component (since lucide-react might not be installed)
const DownloadIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);

