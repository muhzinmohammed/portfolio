import { EASING, ANIMATION_DURATION } from './constants';

export const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: {
    duration: ANIMATION_DURATION.normal,
    ease: EASING.easeOut,
  },
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: {
    duration: ANIMATION_DURATION.normal,
    ease: EASING.easeOut,
  },
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: {
    duration: ANIMATION_DURATION.normal,
    ease: EASING.spring,
  },
};

export const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

export const slideInLeft = {
  initial: { opacity: 0, x: -100 },
  animate: { opacity: 1, x: 0 },
  transition: {
    duration: ANIMATION_DURATION.normal,
    ease: EASING.easeOut,
  },
};

export const slideInRight = {
  initial: { opacity: 0, x: 100 },
  animate: { opacity: 1, x: 0 },
  transition: {
    duration: ANIMATION_DURATION.normal,
    ease: EASING.easeOut,
  },
};

export const rotateIn = {
  initial: { opacity: 0, rotate: -180, scale: 0.5 },
  animate: { opacity: 1, rotate: 0, scale: 1 },
  transition: {
    duration: ANIMATION_DURATION.slow,
    ease: EASING.spring,
  },
};

