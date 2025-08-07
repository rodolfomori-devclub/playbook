import { motion } from 'framer-motion';

interface ProgressBarProps {
  progress: number; // 0-100
  currentStep: number;
  totalSteps: number;
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  currentStep,
  totalSteps,
  className = ''
}) => {
  return (
    <div className={`space-y-4 ${className}`}>
      {/* Progress info */}
      <div className="flex justify-between items-center text-sm">
        <span className="text-neutral-secondary">
          Etapa {currentStep} de {totalSteps}
        </span>
        <span className="text-devclub-primary font-semibold">
          {Math.round(progress)}%
        </span>
      </div>

      {/* Progress bar */}
      <div className="progress-bar h-2">
        <motion.div
          className="progress-fill h-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ 
            duration: 0.8, 
            ease: "easeOut",
            type: "spring",
            stiffness: 100 
          }}
        />
      </div>

      {/* Steps indicators */}
      <div className="flex justify-between">
        {Array.from({ length: totalSteps }, (_, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isActive = stepNumber === currentStep;
          const isFuture = stepNumber > currentStep;

          const stepTitles = [
            'Identificar',
            'Analisar',
            'Desconstruir', 
            'Planejar',
            'Apoiar',
            'Emergência',
            'Revisar'
          ];

          return (
            <motion.div
              key={stepNumber}
              className="flex flex-col items-center space-y-2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <motion.div
                className={`
                  w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300
                  ${isCompleted ? 'bg-devclub-primary text-dark-primary' : ''}
                  ${isActive ? 'bg-devclub-primary/20 text-devclub-primary border-2 border-devclub-primary' : ''}
                  ${isFuture ? 'bg-neutral-primary/20 text-neutral-secondary border border-neutral-primary/30' : ''}
                `}
                whileHover={{ scale: 1.1 }}
              >
                {isCompleted ? (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    ✓
                  </motion.span>
                ) : (
                  stepNumber
                )}
              </motion.div>
              
              <div className={`
                text-xs text-center font-medium transition-colors duration-300 max-w-[60px] leading-tight
                ${isActive ? 'text-devclub-primary' : ''}
                ${isCompleted ? 'text-text-primary' : ''}
                ${isFuture ? 'text-neutral-secondary' : 'text-neutral-secondary'}
              `}>
                {stepTitles[index]}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}; 