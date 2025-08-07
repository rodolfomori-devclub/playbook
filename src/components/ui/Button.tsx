import { motion } from 'framer-motion';
import type { ButtonProps } from '../../types';

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  className = '',
  type = 'button'
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-300 transform focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variants = {
    primary: 'bg-devclub-primary hover:bg-devclub-secondary text-dark-primary focus:ring-devclub-primary shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed',
    secondary: 'bg-transparent border-2 border-devclub-primary text-devclub-primary hover:bg-devclub-primary hover:text-dark-primary focus:ring-devclub-primary disabled:opacity-50 disabled:cursor-not-allowed',
    outline: 'bg-transparent border border-neutral-primary text-text-primary hover:bg-neutral-primary/10 focus:ring-neutral-primary disabled:opacity-50 disabled:cursor-not-allowed',
    ghost: 'bg-transparent text-text-primary hover:bg-white/5 focus:ring-white/20 disabled:opacity-50 disabled:cursor-not-allowed'
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };

  const buttonClasses = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;

  return (
    <motion.button
      type={type}
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ 
        scale: disabled ? 1 : 1.05,
        boxShadow: disabled ? undefined : "0 20px 25px -5px rgba(55, 227, 89, 0.4), 0 10px 10px -5px rgba(55, 227, 89, 0.04)"
      }}
      whileTap={{ 
        scale: disabled ? 1 : 0.95 
      }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 10
      }}
    >
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {children}
      </motion.span>
    </motion.button>
  );
}; 