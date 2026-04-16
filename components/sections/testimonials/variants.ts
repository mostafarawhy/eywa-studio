export const fadeIn = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.6, ease: [0.25, 0.1, 0.25, 1] } as const,
  },
};

export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.3, delayChildren: 0.15 } },
};
