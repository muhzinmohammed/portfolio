import { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import { useCursorPosition } from '../../hooks/useCursorPosition';
import './CustomCursor.css';

export const CustomCursor = ({ children }) => {
  const { x, y } = useCursorPosition();
  const [isHovering, setIsHovering] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [cursorType, setCursorType] = useState('default');
  const [trail, setTrail] = useState([]);
  const trailIdRef = useRef(0);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const followerX = useMotionValue(-100);
  const followerY = useMotionValue(-100);

  const springConfig = { damping: 20, stiffness: 300 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);
  const followerXSpring = useSpring(followerX, { damping: 15, stiffness: 200 });
  const followerYSpring = useSpring(followerY, { damping: 15, stiffness: 200 });

  useEffect(() => {
    cursorX.set(x);
    cursorY.set(y);
    followerX.set(x);
    followerY.set(y);
  }, [x, y, cursorX, cursorY, followerX, followerY]);

  // Create trail effect
  useEffect(() => {
    const interval = setInterval(() => {
      setTrail((prev) => {
        const newTrail = [
          ...prev,
          { id: trailIdRef.current++, x, y, timestamp: Date.now() },
        ];
        // Keep only last 8 trail points
        return newTrail.slice(-8);
      });
    }, 50);

    return () => clearInterval(interval);
  }, [x, y]);

  // Clean up old trail points
  useEffect(() => {
    const cleanup = setInterval(() => {
      setTrail((prev) => prev.filter((point) => Date.now() - point.timestamp < 500));
    }, 100);

    return () => clearInterval(cleanup);
  }, []);

  useEffect(() => {
    const handleMouseEnter = (e) => {
      const target = e.target;
      const link = target.closest('a');
      const button = target.closest('button');
      const input = target.closest('input, textarea');

      if (link) {
        setIsHovering(true);
        setCursorType('link');
        setCursorText('View →');
      } else if (button) {
        setIsHovering(true);
        setCursorType('button');
        setCursorText('Click');
      } else if (input) {
        setIsHovering(true);
        setCursorType('text');
        setCursorText('Type');
      } else {
        setIsHovering(false);
        setCursorType('default');
        setCursorText('');
      }
    };

    const handleMouseLeave = () => {
      setIsHovering(false);
      setCursorType('default');
      setCursorText('');
    };

    document.addEventListener('mouseenter', handleMouseEnter, true);
    document.addEventListener('mouseleave', handleMouseLeave, true);

    return () => {
      document.removeEventListener('mouseenter', handleMouseEnter, true);
      document.removeEventListener('mouseleave', handleMouseLeave, true);
    };
  }, []);

  const getCursorColor = () => {
    switch (cursorType) {
      case 'link':
        return 'cursor-link';
      case 'button':
        return 'cursor-button';
      case 'text':
        return 'cursor-text';
      default:
        return 'cursor-default';
    }
  };

  return (
    <>
      {children}
      {/* Cursor Trail */}
      <div className="cursor-trail-container">
        {trail.map((point, index) => (
          <motion.div
            key={point.id}
            className="cursor-trail-point"
            style={{
              left: point.x,
              top: point.y,
              translateX: '-50%',
              translateY: '-50%',
            }}
            initial={{ opacity: 0.5, scale: 1 }}
            animate={{ opacity: 0, scale: 0 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
          />
        ))}
      </div>

      {/* Follower Cursor (outer ring) */}
      <motion.div
        className={`cursor-follower ${getCursorColor()}`}
        style={{
          x: followerXSpring,
          y: followerYSpring,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovering ? 1.5 : 1,
          opacity: isHovering ? 0.6 : 0.4,
        }}
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 20,
        }}
      />

      {/* Main Cursor */}
      <motion.div
        className={`cursor-main ${getCursorColor()}`}
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovering ? 1.8 : 1,
          rotate: isHovering ? 180 : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 28,
        }}
      >
        {/* Pulsing ring */}
        <motion.div
          className="cursor-pulse-ring"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.8, 0, 0.8],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </motion.div>

      {/* Cursor Text Label */}
      <AnimatePresence>
        {isHovering && cursorText && (
          <motion.div
            className={`cursor-label ${getCursorColor()}`}
            style={{
              x: cursorXSpring,
              y: cursorYSpring,
              translateX: '-50%',
              translateY: 'calc(-100% - 40px)',
            }}
            initial={{ opacity: 0, scale: 0.5, y: 0 }}
            animate={{ opacity: 1, scale: 1, y: -10 }}
            exit={{ opacity: 0, scale: 0.5, y: 0 }}
            transition={{
              type: 'spring',
              stiffness: 400,
              damping: 25,
            }}
          >
            {cursorText}
            <div
              className={`cursor-label-arrow cursor-label-arrow-${cursorType}`}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hide default cursor */}
      <style>{`
        * {
          cursor: none !important;
        }
      `}</style>
    </>
  );
};

