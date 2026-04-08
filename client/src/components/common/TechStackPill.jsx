import { motion } from 'framer-motion';
import { getTechBadgeClassName } from '../../utils/techStackColors.js';

/**
 * Brand-colored tech badge — use in Skills, Projects, etc.
 * @param {{ surface?: 'default' | 'onDark' }} props — use onDark on ocean (green/teal) cards for readable contrast.
 */
export function TechStackPill({ name, className = '', surface = 'default' }) {
  const styles = getTechBadgeClassName(name, { surface });
  return (
    <motion.span
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`inline-block rounded-full px-3 py-1.5 text-xs font-bold tracking-tight ${styles} ${className}`.trim()}
    >
      {name}
    </motion.span>
  );
}
