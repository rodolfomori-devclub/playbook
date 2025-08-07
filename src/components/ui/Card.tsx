import { motion } from 'framer-motion';
import type { CardProps } from '../../types';

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hover = true,
  glass = true
}) => {
  const baseClasses = 'rounded-xl p-6 transition-all duration-300';
  const glassClasses = glass ? 'backdrop-blur-md bg-black/20 border border-white/10 shadow-2xl' : 'bg-dark-accent';
  const hoverClasses = hover ? 'hover:shadow-2xl transform hover:scale-[1.02]' : '';
  
  const cardClasses = `${baseClasses} ${glassClasses} ${hoverClasses} ${className}`;

  const hoverAnimation = hover ? {
    scale: 1.02,
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
    borderColor: "rgba(55, 227, 89, 0.3)"
  } : {};

  return (
    <motion.div
      className={cardClasses}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={hoverAnimation}
      transition={{
        duration: 0.3,
        type: "spring",
        stiffness: 300,
        damping: 30
      }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.3 }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}; 