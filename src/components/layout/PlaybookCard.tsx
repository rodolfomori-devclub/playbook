import { motion } from 'framer-motion';
import { Clock, ArrowRight, CheckCircle, Lock } from 'lucide-react';
import { Card } from '../ui';
import type { PlaybookInfo } from '../../types';

interface PlaybookCardProps {
  playbook: PlaybookInfo;
  onStart: () => void;
  index: number;
}

export const PlaybookCard: React.FC<PlaybookCardProps> = ({ 
  playbook, 
  onStart, 
  index 
}) => {
  const isComingSoon = playbook.estimatedTime === 'Em breve';
  const isAvailable = playbook.id === 'medo';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.1,
        type: "spring",
        stiffness: 100
      }}
      whileHover={isAvailable ? { y: -8 } : {}}
      className="group"
    >
      <Card className={`relative overflow-hidden h-full ${!isAvailable ? 'opacity-75' : ''}`}>
        {/* Gradient overlay */}
        <div className={`absolute inset-0 bg-gradient-to-br ${playbook.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`} />
        
        {/* Coming soon overlay */}
        {isComingSoon && (
          <div className="absolute inset-0 bg-dark-primary/40 backdrop-blur-[2px] z-10 flex items-center justify-center">
            <div className="text-center">
              <Lock className="w-8 h-8 text-neutral-secondary mx-auto mb-2" />
              <span className="text-neutral-secondary font-semibold">Em Breve</span>
            </div>
          </div>
        )}
        
        {/* Content */}
        <div className="relative z-10 h-full flex flex-col">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <motion.div
                className="text-4xl"
                whileHover={isAvailable ? { scale: 1.2, rotate: 10 } : {}}
                transition={{ type: "spring", stiffness: 400 }}
              >
                {playbook.icon}
              </motion.div>
              <div>
                <span className={`text-xs font-semibold px-2 py-1 rounded-full bg-gradient-to-r ${playbook.color} bg-opacity-10 text-devclub-primary`}>
                  {playbook.type === 'react' ? 'REAGIR' : 'AGIR'}
                </span>
              </div>
            </div>
            
            <motion.div
              className="text-neutral-secondary"
              whileHover={isAvailable ? { scale: 1.1 } : {}}
            >
              {isAvailable ? (
                <CheckCircle size={20} className="opacity-30" />
              ) : (
                <Lock size={20} className="opacity-50" />
              )}
            </motion.div>
          </div>

          {/* Title */}
          <h3 className={`text-xl font-bold mb-3 transition-colors duration-300 ${
            isAvailable 
              ? 'text-text-primary group-hover:text-devclub-primary' 
              : 'text-neutral-secondary'
          }`}>
            {playbook.title}
          </h3>

          {/* Description */}
          <p className="text-neutral-secondary text-sm leading-relaxed mb-6 flex-grow">
            {playbook.description}
          </p>

          {/* Stats */}
          <div className="flex items-center justify-between mb-6 text-sm">
            <div className="flex items-center space-x-2 text-neutral-secondary">
              <Clock size={16} />
              <span>{playbook.estimatedTime}</span>
            </div>
            <div className={`font-semibold ${isAvailable ? 'text-devclub-primary' : 'text-neutral-secondary'}`}>
              {playbook.steps} etapas
            </div>
          </div>

          {/* Action button */}
          {isAvailable ? (
            <motion.button
              onClick={onStart}
              className="w-full bg-gradient-to-r from-devclub-primary to-devclub-secondary text-dark-primary font-semibold py-3 px-6 rounded-lg flex items-center justify-center space-x-2 group-hover:shadow-xl transition-all duration-300"
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 10px 25px -5px rgba(55, 227, 89, 0.4)"
              }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Iniciar Protocolo</span>
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ArrowRight size={16} />
              </motion.div>
            </motion.button>
          ) : (
            <div className="w-full bg-neutral-primary/20 text-neutral-secondary font-semibold py-3 px-6 rounded-lg flex items-center justify-center space-x-2 cursor-not-allowed">
              <Lock size={16} />
              <span>Em Breve</span>
            </div>
          )}
        </div>

        {/* Animated border effect - only for available playbooks */}
        {isAvailable && (
          <motion.div
            className="absolute inset-0 rounded-xl"
            style={{
              background: `linear-gradient(135deg, transparent, rgba(55, 227, 89, 0.1), transparent)`,
              opacity: 0,
            }}
            whileHover={{
              opacity: 1,
              transition: { duration: 0.3 }
            }}
          />
        )}
      </Card>
    </motion.div>
  );
}; 