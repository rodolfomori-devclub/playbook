import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { PlaybookNavigation } from '../../components/playbook/PlaybookNavigation';
import { Step1Fear } from '../../components/playbook/steps/Step1Fear';
import { Step2Fear } from '../../components/playbook/steps/Step2Fear';
import { Step3Fear } from '../../components/playbook/steps/Step3Fear';
import { Step4Fear } from '../../components/playbook/steps/Step4Fear';
import { Step5Fear } from '../../components/playbook/steps/Step5Fear';
import { Step6Fear } from '../../components/playbook/steps/Step6Fear';
import { Step7Fear } from '../../components/playbook/steps/Step7Fear';
import { getPlaybookById } from '../../data/playbooks';
import type { PlaybookInfo, PlaybookProgress, FearPlaybookData } from '../../types';

export const PlaybookPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [playbook, setPlaybook] = useState<PlaybookInfo | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [playbookData, setPlaybookData] = useState<Partial<FearPlaybookData>>({});
  
  // Initialize playbook
  useEffect(() => {
    if (id) {
      const foundPlaybook = getPlaybookById(id);
      if (foundPlaybook) {
        setPlaybook(foundPlaybook);
        // Load saved data from localStorage
        const savedData = localStorage.getItem(`playbook-${id}`);
        if (savedData) {
          const parsed = JSON.parse(savedData);
          setPlaybookData(parsed.data || {});
          setCurrentStep(parsed.currentStep || 1);
        }
      } else {
        navigate('/');
      }
    }
  }, [id, navigate]);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    if (id && Object.keys(playbookData).length > 0) {
      localStorage.setItem(`playbook-${id}`, JSON.stringify({
        data: playbookData,
        currentStep,
        lastUpdated: new Date().toISOString()
      }));
    }
  }, [id, playbookData, currentStep]);

  if (!playbook) {
    return (
      <div className="min-h-screen bg-dark-primary flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-2 border-devclub-primary border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-neutral-secondary">Carregando playbook...</p>
        </div>
      </div>
    );
  }

  const progress: PlaybookProgress = {
    currentStep,
    totalSteps: playbook.steps,
    completedSteps: currentStep - 1,
    percentage: (currentStep / playbook.steps) * 100
  };

  const handleStepNext = (stepData: any) => {
    // Update playbook data with step data
    setPlaybookData(prev => ({ ...prev, ...stepData }));
    
    // Move to next step
    if (currentStep < playbook.steps) {
      setCurrentStep(currentStep + 1);
    } else {
      // Navigate to results
      navigate('/results', { 
        state: { 
          playbook, 
          data: { ...playbookData, ...stepData } 
        } 
      });
    }
  };

  const handleStepPrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepClick = (step: number) => {
    if (step <= currentStep) {
      setCurrentStep(step);
    }
  };

  const handleBack = () => {
    navigate('/');
  };

  const handleHome = () => {
    navigate('/');
  };

  const renderCurrentStep = () => {
    if (playbook.id === 'medo') {
      switch (currentStep) {
        case 1:
          return (
            <Step1Fear
              data={{
                specificFear: playbookData.specificFear || '',
                fearSituations: playbookData.fearSituations || [],
                fearFrequency: playbookData.fearFrequency || 'weekly'
              }}
              onNext={handleStepNext}
              onPrevious={handleStepPrevious}
              isFirstStep={currentStep === 1}
              isLastStep={currentStep === playbook.steps}
            />
          );
        case 2:
          return (
            <Step2Fear
              data={{
                negativeConsequences: playbookData.negativeConsequences || [],
                lostOpportunities: playbookData.lostOpportunities || [],
                fearCost: playbookData.fearCost || {
                  financial: '',
                  professional: '',
                  personal: ''
                }
              }}
              onNext={handleStepNext}
              onPrevious={handleStepPrevious}
              isFirstStep={false}
              isLastStep={currentStep === playbook.steps}
            />
          );
        case 3:
          return (
            <Step3Fear
              data={{
                factOrAssumption: playbookData.factOrAssumption || '',
                worstScenarioRealistic: playbookData.worstScenarioRealistic || '',
                bestScenarioPossible: playbookData.bestScenarioPossible || ''
              }}
              onNext={handleStepNext}
              onPrevious={handleStepPrevious}
              isFirstStep={false}
              isLastStep={currentStep === playbook.steps}
                         />
           );
        case 4:
          return (
            <Step4Fear
              data={{
                minimumViableAction: playbookData.minimumViableAction || '',
                gradualExposureProtocol: playbookData.gradualExposureProtocol || {
                  week1: '',
                  week2: '',
                  week3: '',
                  week4: '',
                  week5: ''
                },
                mentalReprogramming: playbookData.mentalReprogramming || {
                  negative1: '',
                  positive1: '',
                  negative2: '',
                  positive2: '',
                  negative3: '',
                  positive3: ''
                }
              }}
              onNext={handleStepNext}
              onPrevious={handleStepPrevious}
              isFirstStep={false}
              isLastStep={currentStep === playbook.steps}
            />
          );
        case 5:
          return (
            <Step5Fear
              data={{
                accountabilityPartner: playbookData.accountabilityPartner || {
                  name: '',
                  howWillHelp: ''
                },
                progressMetrics: playbookData.progressMetrics || [],
                rewards: playbookData.rewards || {
                  milestone1: '',
                  milestone2: '',
                  milestone3: ''
                }
              }}
              onNext={handleStepNext}
              onPrevious={handleStepPrevious}
              isFirstStep={false}
              isLastStep={currentStep === playbook.steps}
            />
          );
        case 6:
          return (
            <Step6Fear
              data={{
                contraryEvidences: playbookData.contraryEvidences || []
              }}
              onNext={handleStepNext}
              onPrevious={handleStepPrevious}
              isFirstStep={false}
              isLastStep={currentStep === playbook.steps}
            />
          );
        case 7:
          return (
            <Step7Fear
              data={{
                weeklyReviews: playbookData.weeklyReviews || [],
                victories: playbookData.victories || [],
                commitment: playbookData.commitment || {
                  name: '',
                  commitmentDate: '',
                  promises: []
                }
              }}
              onNext={handleStepNext}
              onPrevious={handleStepPrevious}
              isFirstStep={false}
              isLastStep={currentStep === playbook.steps}
            />
          );
        default:
          return (
            <div className="max-w-4xl mx-auto p-8 text-center">
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Etapa {currentStep}
              </h2>
              <p className="text-neutral-secondary mb-8">
                Esta etapa está em desenvolvimento...
              </p>
              <div className="flex justify-between">
                <button
                  onClick={handleStepPrevious}
                  className="btn-secondary"
                >
                  ← Etapa Anterior
                </button>
                {currentStep < playbook.steps ? (
                  <button
                    onClick={() => handleStepNext({})}
                    className="btn-primary"
                  >
                    Próxima Etapa →
                  </button>
                ) : (
                  <button
                    onClick={() => navigate('/results')}
                    className="btn-primary"
                  >
                    Ver Resultados →
                  </button>
                )}
              </div>
            </div>
          );
      }
    }

    return (
      <div className="max-w-4xl mx-auto p-8 text-center">
        <h2 className="text-3xl font-bold text-text-primary mb-4">
          Playbook em desenvolvimento
        </h2>
        <p className="text-neutral-secondary">
          Este playbook ainda não foi implementado.
        </p>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-dark-primary">
      <PlaybookNavigation
        playbook={playbook}
        progress={progress}
        onStepClick={handleStepClick}
        onBack={handleBack}
        onHome={handleHome}
      />

      <main className="py-12 px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderCurrentStep()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}; 