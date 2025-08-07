import { motion } from 'framer-motion';
import { useState } from 'react';
import type { InputProps } from '../../types';

export const Input: React.FC<InputProps> = ({
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  error,
  required = false,
  className = ''
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const baseClasses = 'w-full bg-dark-accent/50 border text-text-primary placeholder-neutral-secondary rounded-lg px-4 py-3 transition-all duration-300 backdrop-blur-sm';
  const focusClasses = 'focus:border-devclub-primary focus:ring-2 focus:ring-devclub-primary/20 focus:outline-none';
  const errorClasses = error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-neutral-primary/30';
  
  const inputClasses = `${baseClasses} ${focusClasses} ${errorClasses} ${className}`;

  const InputComponent = type === 'textarea' ? 'textarea' : 'input';

  return (
    <motion.div 
      className="space-y-2"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {label && (
        <motion.label 
          className="block text-sm font-medium text-text-primary"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          {label}
          {required && <span className="text-devclub-primary ml-1">*</span>}
        </motion.label>
      )}
      
      <motion.div className="relative">
        <InputComponent
          className={inputClasses}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          type={type === 'textarea' ? undefined : type}
          rows={type === 'textarea' ? 4 : undefined}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          required={required}
        />
        
        {/* Animated border effect */}
        <motion.div
          className="absolute inset-0 rounded-lg pointer-events-none"
          style={{
            background: 'linear-gradient(135deg, rgba(55, 227, 89, 0.3) 0%, rgba(43, 195, 72, 0.3) 50%, rgba(82, 255, 116, 0.3) 100%)',
            opacity: isFocused ? 1 : 0,
            filter: 'blur(2px)',
          }}
          animate={{
            opacity: isFocused ? 0.3 : 0,
          }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
      
      {error && (
        <motion.div
          className="text-red-400 text-sm flex items-center space-x-1"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2 }}
        >
          <span className="text-red-500">⚠️</span>
          <span>{error}</span>
        </motion.div>
      )}
    </motion.div>
  );
}; 