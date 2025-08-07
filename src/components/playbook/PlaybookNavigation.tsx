import { motion } from 'framer-motion';
import { ChevronLeft, Home, CheckCircle } from 'lucide-react';
import { ProgressBar } from '../ui/ProgressBar';
import type { PlaybookInfo, PlaybookProgress } from '../../types';

interface PlaybookNavigationProps {
  playbook: PlaybookInfo;
  progress: PlaybookProgress;
  onStepClick: (step: number) => void;
  onBack: () => void;
  onHome: () => void;
}

const fearSteps = [
  { id: 1, title: 'Identificação do Medo', description: 'Defina seu medo específico' },
  { id: 2, title: 'Análise do Impacto', description: 'Entenda as consequências' },
  { id: 3, title: 'Desconstrução do Medo', description: 'Questione suas crenças' },
  { id: 4, title: 'Plano de Ação', description: 'Crie seu protocolo' },
  { id: 5, title: 'Sistema de Suporte', description: 'Construa sua rede' },
  { id: 6, title: 'Protocolo de Emergência', description: 'Ferramentas para crises' },
  { id: 7, title: 'Revisão e Evolução', description: 'Acompanhe seu progresso' }
];

export const PlaybookNavigation: React.FC<PlaybookNavigationProps> = ({
  playbook,
  progress,
  onStepClick,
  onBack,
  onHome
}) => {
  const steps = playbook.id === 'medo' ? fearSteps : [];

  return (
    <div className="sticky top-0 z-50 bg-dark-primary/95 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4">
        {/* Top navigation */}
        <div className="flex items-center justify-between mb-6">
          {/* Breadcrumbs */}
          <div className="flex items-center space-x-4">
            <motion.button
              onClick={onHome}
              className="flex items-center space-x-2 text-neutral-secondary hover:text-devclub-primary transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Home size={16} />
              <span className="text-sm">Home</span>
            </motion.button>
            
            <span className="text-neutral-secondary">/</span>
            
            <motion.button
              onClick={onBack}
              className="flex items-center space-x-2 text-neutral-secondary hover:text-devclub-primary transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronLeft size={16} />
              <span className="text-sm">Voltar</span>
            </motion.button>
            
            <span className="text-neutral-secondary">/</span>
            
            <div className="flex items-center space-x-2">
              <span className="text-2xl">{playbook.icon}</span>
              <span className="text-text-primary font-semibold">{playbook.title}</span>
            </div>
          </div>

          {/* Progress info */}
          <div className="text-right">
            <div className="text-sm text-neutral-secondary">
              Tempo estimado: {playbook.estimatedTime}
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <ProgressBar
          progress={progress.percentage}
          currentStep={progress.currentStep}
          totalSteps={progress.totalSteps}
          className="mb-8"
        />

        {/* Steps navigation - desktop only */}
        <div className="hidden lg:block">
          <div className="flex justify-between overflow-x-auto pb-2 hide-scrollbar">
            {steps.map((step) => {
              const isCompleted = step.id < progress.currentStep;
              const isActive = step.id === progress.currentStep;
              const isAccessible = step.id <= progress.currentStep;

              return (
                <motion.button
                  key={step.id}
                  onClick={() => isAccessible && onStepClick(step.id)}
                  className={`
                    px-3 py-2 rounded-lg text-left transition-all duration-300 flex-1 min-w-0
                    ${isCompleted ? 'bg-devclub-primary/10 border border-devclub-primary/30' : ''}
                    ${isActive ? 'bg-devclub-primary/20 border border-devclub-primary' : ''}
                    ${!isAccessible ? 'bg-neutral-primary/5 border border-neutral-primary/20 cursor-not-allowed opacity-50' : 'cursor-pointer hover:bg-devclub-primary/5'}
                  `}
                  disabled={!isAccessible}
                  whileHover={isAccessible ? { scale: 1.02 } : {}}
                  whileTap={isAccessible ? { scale: 0.98 } : {}}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`
                      w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold
                      ${isCompleted ? 'bg-devclub-primary text-dark-primary' : ''}
                      ${isActive ? 'bg-devclub-primary/20 text-devclub-primary border border-devclub-primary' : ''}
                      ${!isAccessible ? 'bg-neutral-primary/20 text-neutral-secondary' : ''}
                    `}>
                      {isCompleted ? <CheckCircle size={12} /> : step.id}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className={`
                        text-sm font-semibold truncate
                        ${isActive ? 'text-devclub-primary' : ''}
                        ${isCompleted ? 'text-text-primary' : ''}
                        ${!isAccessible ? 'text-neutral-secondary' : 'text-text-primary'}
                      `}>
                        {step.title}
                      </div>
                      <div className="text-xs text-neutral-secondary truncate">
                        {step.description}
                      </div>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}; 