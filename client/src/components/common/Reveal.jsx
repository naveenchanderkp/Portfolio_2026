import { motion } from 'framer-motion';

const defaultVariants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

/**
 * Scroll-triggered fade/slide reveal.
 */
export function Reveal({ children, className = '', delay = 0, as = 'div' }) {
  const Component = motion[as] || motion.div;
  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      variants={{
        hidden: defaultVariants.hidden,
        show: {
          ...defaultVariants.show,
          transition: {
            ...defaultVariants.show.transition,
            delay,
          },
        },
      }}
    >
      {children}
    </Component>
  );
}
