// Tipos para os playbooks
export type PlaybookType = 'react' | 'act';

export type ReactPlaybook = 
  | 'inseguranca'
  | 'medo'
  | 'comparacao'
  | 'procrastinacao'
  | 'desanimo'
  | 'duvida';

export type ActPlaybook = 
  | 'negociar-salario'
  | 'networking-efetivo'
  | 'preparar-entrevistas'
  | 'construir-portfolio';

export interface PlaybookInfo {
  id: ReactPlaybook | ActPlaybook;
  type: PlaybookType;
  title: string;
  description: string;
  icon: string;
  estimatedTime: string;
  color: string;
  steps: number;
}

// Tipos para o Playbook do Medo (mais detalhado)
export interface FearPlaybookData {
  // Etapa 1: Identificação do Medo
  specificFear: string;
  fearSituations: string[];
  fearFrequency: 'daily' | 'weekly' | 'monthly' | 'situational';
  
  // Etapa 2: Análise do Impacto
  negativeConsequences: string[];
  lostOpportunities: string[];
  fearCost: {
    financial: string;
    professional: string;
    personal: string;
  };
  
  // Etapa 3: Desconstrução do Medo
  factOrAssumption: string;
  worstScenarioRealistic: string;
  bestScenarioPossible: string;
  
  // Etapa 4: Plano de Ação Anti-Medo
  minimumViableAction: string;
  gradualExposureProtocol: {
    week1: string;
    week2: string;
    week3: string;
    week4: string;
    week5: string;
  };
  mentalReprogramming: {
    negative1: string;
    positive1: string;
    negative2: string;
    positive2: string;
    negative3: string;
    positive3: string;
  };
  
  // Etapa 5: Sistema de Suporte
  accountabilityPartner: {
    name: string;
    howWillHelp: string;
  };
  progressMetrics: string[];
  rewards: {
    milestone1: string;
    milestone2: string;
    milestone3: string;
  };
  
  // Etapa 6: Protocolo de Emergência
  contraryEvidences: string[];
  
  // Etapa 7: Revisão e Evolução
  weeklyReviews: Array<{
    date: string;
    whatWorked: string;
    whereFeltFear: string;
    adjustments: string;
    nextWeekFocus: string;
  }>;
  victories: Array<{
    date: string;
    victory: string;
    howCelebrated: string;
  }>;
  commitment: {
    name: string;
    commitmentDate: string;
    promises: string[];
  };
}

// Tipos para navegação e progresso
export interface PlaybookStep {
  id: number;
  title: string;
  description: string;
  isCompleted: boolean;
  isActive: boolean;
}

export interface PlaybookProgress {
  currentStep: number;
  totalSteps: number;
  completedSteps: number;
  percentage: number;
}

// Tipos para componentes UI
export interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export interface InputProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'email' | 'password' | 'textarea';
  error?: string;
  required?: boolean;
  className?: string;
}

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glass?: boolean;
}

// Tipos para animações
export interface AnimationConfig {
  initial: Record<string, any>;
  animate: Record<string, any>;
  exit?: Record<string, any>;
  transition?: Record<string, any>;
}

// Tipos para geração de PDF
export interface PDFData {
  playbook: PlaybookInfo;
  responses: FearPlaybookData;
  generatedAt: string;
  userName?: string;
}

// Tipos para context
export interface PlaybookContextType {
  currentPlaybook: PlaybookInfo | null;
  progress: PlaybookProgress;
  data: Partial<FearPlaybookData>;
  setCurrentPlaybook: (playbook: PlaybookInfo) => void;
  updateProgress: (step: number) => void;
  updateData: (data: Partial<FearPlaybookData>) => void;
  resetPlaybook: () => void;
}

export interface UIContextType {
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  showNotification: (message: string, type: 'success' | 'error' | 'info') => void;
}

// Tipos para formulários com React Hook Form
export interface FormStepProps<T = any> {
  data: T;
  onNext: (data: T) => void;
  onPrevious: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
} 