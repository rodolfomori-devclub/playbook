import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Shield, Play, Pause, Plus, Trash2, Zap } from 'lucide-react';
import { Card, Button, Input } from '../../ui';
import type { FormStepProps } from '../../../types';

interface Step6Data {
  contraryEvidences: string[];
}

const sampleEvidences = [
  'Já resolvi X bugs complexos sozinho',
  'Recebi feedback positivo do mentor Y',
  'Meu projeto Z teve N downloads',
  'Ajudei o colega A com problema B',
  'Completei o curso C com sucesso',
  'Fui elogiado pela minha dedicação',
  'Consegui explicar conceito complexo para iniciante',
  'Resolvi problema que outros não conseguiram'
];

const emergencyTechniques = [
  {
    title: 'Técnica do Zoom Out',
    steps: [
      'Imagine-se daqui a 5 anos',
      'Esse medo ainda será relevante?',
      'O que seu "eu futuro" diria sobre essa situação?'
    ]
  },
  {
    title: 'Questionamento Socrático',
    steps: [
      'Que evidências eu tenho de que isso é verdade?',
      'Existe outra forma de ver esta situação?',
      'O que eu diria para um amigo nesta situação?'
    ]
  }
];

export const Step6Fear: React.FC<FormStepProps<Step6Data>> = ({
  data,
  onNext,
  onPrevious,
  isFirstStep,
  isLastStep
}) => {
  const [customEvidence, setCustomEvidence] = useState('');
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathingPhase, setBreathingPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [breathingCount, setBreathingCount] = useState(0);
  const [currentCycle, setCurrentCycle] = useState(0);
  
  const { handleSubmit, watch, setValue } = useForm<Step6Data>({
    defaultValues: {
      contraryEvidences: data.contraryEvidences || []
    }
  });

  const watchedEvidences = watch('contraryEvidences') || [];

  const handleEvidenceToggle = (evidence: string) => {
    const current = watchedEvidences;
    const newList = current.includes(evidence)
      ? current.filter(e => e !== evidence)
      : [...current, evidence];
    setValue('contraryEvidences', newList);
  };

  const addCustomEvidence = () => {
    if (customEvidence.trim() && !watchedEvidences.includes(customEvidence)) {
      setValue('contraryEvidences', [...watchedEvidences, customEvidence]);
      setCustomEvidence('');
    }
  };

  const removeEvidence = (index: number) => {
    const current = watchedEvidences;
    setValue('contraryEvidences', current.filter((_, i) => i !== index));
  };

  // Breathing exercise timer
  useEffect(() => {
    let interval: number;
    
    if (breathingActive) {
      interval = setInterval(() => {
        setBreathingCount(prev => {
          const newCount = prev + 1;
          
          if (breathingPhase === 'inhale' && newCount >= 4) {
            setBreathingPhase('hold');
            return 0;
          } else if (breathingPhase === 'hold' && newCount >= 7) {
            setBreathingPhase('exhale');
            return 0;
          } else if (breathingPhase === 'exhale' && newCount >= 8) {
            setBreathingPhase('inhale');
            setCurrentCycle(prev => prev + 1);
            if (currentCycle >= 2) { // 3 cycles completed
              setBreathingActive(false);
              setCurrentCycle(0);
            }
            return 0;
          }
          
          return newCount;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [breathingActive, breathingPhase, currentCycle]);

  const startBreathing = () => {
    setBreathingActive(true);
    setBreathingPhase('inhale');
    setBreathingCount(0);
    setCurrentCycle(0);
  };

  const stopBreathing = () => {
    setBreathingActive(false);
    setBreathingPhase('inhale');
    setBreathingCount(0);
    setCurrentCycle(0);
  };

  const onSubmit = (formData: Step6Data) => {
    onNext(formData);
  };

  const getPhaseText = () => {
    switch (breathingPhase) {
      case 'inhale': return 'Inspire';
      case 'hold': return 'Segure';
      case 'exhale': return 'Expire';
    }
  };

  const getPhaseColor = () => {
    switch (breathingPhase) {
      case 'inhale': return 'text-devclub-primary';
      case 'hold': return 'text-devclub-accent';
      case 'exhale': return 'text-devclub-secondary';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto space-y-8"
    >
      {/* Header */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
          🚨 Protocolo de Emergência
        </h2>
        <p className="text-xl text-neutral-secondary max-w-2xl mx-auto">
          Ferramentas para usar quando o medo atacar com intensidade
        </p>
      </motion.div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Breathing Exercise */}
        <Card>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <Shield className="text-devclub-primary" size={24} />
              <h3 className="text-xl font-semibold text-text-primary">
                6.1 Respiração 4-7-8 (Técnica de Emergência)
              </h3>
            </div>
            <p className="text-neutral-secondary mb-6">
              Use esta técnica quando o medo estiver no pico para acalmar seu sistema nervoso.
            </p>

            {/* Example */}
            <div className="bg-gradient-to-r from-amber-500/5 to-orange-500/5 border border-amber-500/15 rounded-xl p-6 mb-6">
              <div className="flex items-center justify-center mb-4">
                <div className="bg-amber-500/10 px-4 py-2 rounded-full border border-amber-500/20">
                  <p className="text-amber-400/80 font-bold text-sm flex items-center">
                    <span className="text-lg mr-2">💡</span>
                    EXEMPLO PRÁTICO
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="text-4xl">⚡</div>
                <div className="flex-1">
                  <h4 className="text-amber-400/90 font-bold text-lg mb-2">
                    Carlos usando o protocolo de emergência
                  </h4>
                  
                  <div className="bg-orange-900/20 border border-orange-500/10 rounded-lg p-4">
                    <p className="text-neutral-secondary mb-3">
                      <strong className="text-orange-400/90">Situação:</strong> Carlos estava a 10 minutos de uma entrevista online quando o medo atingiu o pico: "Vou travar, não sei nada, vão descobrir que sou impostor!"
                    </p>
                    <p className="text-neutral-secondary text-sm mb-3">
                      <strong className="text-orange-400/90">O que fez:</strong> Usou a respiração 4-7-8 por 3 ciclos. Em 2 minutos estava visivelmente mais calmo, conseguiu organizar os pensamentos e entrou na call confiante.
                    </p>
                    <p className="text-neutral-secondary text-sm">
                      <strong className="text-orange-400/90">Resultado:</strong> "A respiração me salvou! Consegui responder às perguntas de forma clara e até recebi um elogio sobre minha tranquilidade."
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-devclub-primary/5 border border-devclub-primary/20 rounded-lg p-6 mb-6">
              <div className="text-center">
                <div className="mb-6">
                  <div className={`text-6xl font-bold ${getPhaseColor()} transition-colors duration-300`}>
                    {breathingActive ? breathingCount + 1 : '•'}
                  </div>
                  <div className={`text-xl font-semibold ${getPhaseColor()} mt-2`}>
                    {breathingActive ? getPhaseText() : 'Pronto para começar'}
                  </div>
                  {breathingActive && (
                    <div className="text-sm text-neutral-secondary mt-2">
                      Ciclo {currentCycle + 1} de 3
                    </div>
                  )}
                </div>

                <div className="flex justify-center space-x-4">
                  {!breathingActive ? (
                    <Button
                      type="button"
                      onClick={startBreathing}
                      className="bg-devclub-primary hover:bg-devclub-secondary text-dark-primary"
                    >
                      <Play size={16} className="mr-2" />
                      Iniciar Respiração
                    </Button>
                  ) : (
                    <Button
                      type="button"
                      onClick={stopBreathing}
                      variant="outline"
                    >
                      <Pause size={16} className="mr-2" />
                      Parar
                    </Button>
                  )}
                </div>
              </div>

              <div className="mt-6 text-center">
                <p className="text-sm text-neutral-secondary">
                  <strong>Como funciona:</strong> Inspire por 4 segundos → Segure por 7 segundos → Expire por 8 segundos
                </p>
              </div>
            </div>

            {/* Emergency Techniques */}
            <div className="grid md:grid-cols-2 gap-6">
              {emergencyTechniques.map((technique, index) => (
                <motion.div
                  key={index}
                  className="p-4 bg-dark-accent/20 rounded-lg border border-devclub-primary/20"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <h4 className="text-devclub-primary font-semibold mb-3">{technique.title}</h4>
                  <ul className="space-y-2">
                    {technique.steps.map((step, stepIndex) => (
                      <li key={stepIndex} className="text-sm text-neutral-secondary flex items-start">
                        <span className="text-devclub-primary mr-2">•</span>
                        {step}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </Card>

        {/* DevClub Mantra */}
        <Card>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <Zap className="text-devclub-accent" size={24} />
              <h3 className="text-xl font-semibold text-text-primary">
                6.2 Mantra DevClub
              </h3>
            </div>
            
            <div className="bg-gradient-to-r from-devclub-primary/10 to-devclub-accent/10 border border-devclub-primary/30 rounded-lg p-6 text-center">
              <p className="text-lg text-devclub-primary font-semibold leading-relaxed">
                "Sou um dev em evolução.<br/>
                Cada desafio me torna mais forte.<br/>
                Meu código melhora a cada linha.<br/>
                Minha carreira cresce a cada tentativa."
              </p>
              <p className="text-sm text-neutral-secondary mt-4">
                Repita este mantra 3 vezes quando se sentir dominado pelo medo
              </p>
            </div>
          </motion.div>
        </Card>

        {/* Contrary Evidences */}
        <Card>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <Shield className="text-devclub-secondary" size={24} />
              <h3 className="text-xl font-semibold text-text-primary">
                6.3 Lista de Evidências Contrárias
              </h3>
            </div>
            <p className="text-neutral-secondary mb-6">
              Mantenha uma lista de evidências que contradizem seu medo. Use quando precisar de lembretes concretos.
            </p>

            {/* Sample evidences */}
            <div className="grid md:grid-cols-2 gap-3 mb-6">
              {sampleEvidences.map((evidence, index) => (
                <motion.button
                  key={index}
                  type="button"
                  onClick={() => handleEvidenceToggle(evidence)}
                  className={`
                    text-left p-3 rounded-lg border transition-all duration-300
                    ${watchedEvidences.includes(evidence)
                      ? 'bg-devclub-primary/20 border-devclub-primary text-text-primary'
                      : 'bg-dark-accent/30 border-transparent hover:border-devclub-primary/30 text-neutral-secondary hover:text-text-primary'
                    }
                  `}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.05 }}
                >
                  <div className="flex items-center">
                    <div className={`
                      w-4 h-4 rounded border-2 mr-3 flex items-center justify-center
                      ${watchedEvidences.includes(evidence)
                        ? 'bg-devclub-primary border-devclub-primary'
                        : 'border-neutral-primary'
                      }
                    `}>
                      {watchedEvidences.includes(evidence) && (
                        <span className="text-dark-primary text-xs">✓</span>
                      )}
                    </div>
                    <span className="text-sm">{evidence}</span>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Custom evidence input */}
            <div className="flex space-x-3">
              <div className="flex-1">
                <Input
                  placeholder="Adicionar evidência personalizada..."
                  value={customEvidence}
                  onChange={setCustomEvidence}
                />
              </div>
              <Button
                type="button"
                onClick={addCustomEvidence}
                variant="secondary"
                disabled={!customEvidence.trim()}
              >
                <Plus size={16} className="mr-1" />
                Adicionar
              </Button>
            </div>

            {/* Selected evidences */}
            {watchedEvidences.length > 0 && (
              <motion.div
                className="mt-6 p-4 bg-devclub-primary/5 border border-devclub-primary/20 rounded-lg"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-sm font-medium text-text-primary mb-3">
                  🛡️ Suas evidências contrárias ({watchedEvidences.length}):
                </p>
                <div className="space-y-2">
                  {watchedEvidences.map((evidence, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-dark-accent/30 rounded">
                      <div className="flex items-center">
                        <span className="text-devclub-primary mr-2">✅</span>
                        <span className="text-neutral-secondary text-sm">{evidence}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeEvidence(index)}
                        className="text-red-400 hover:text-red-300 ml-2"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        </Card>

        {/* Emergency Kit Summary */}
        {watchedEvidences.length > 0 && (
          <motion.div
            className="bg-devclub-primary/5 border border-devclub-primary/20 rounded-xl p-6"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 }}
          >
            <h3 className="text-xl font-semibold text-devclub-primary mb-4">
              🚨 Seu Kit de Emergência Está Pronto!
            </h3>
            
            <div className="space-y-3">
              <p className="text-neutral-secondary">
                <strong>Quando o medo atacar, use nesta ordem:</strong>
              </p>
              <ol className="space-y-2 text-sm text-neutral-secondary ml-4">
                <li>1. 🫁 <strong>Respiração 4-7-8</strong> (3 ciclos para acalmar)</li>
                <li>2. 🧠 <strong>Técnicas de questionamento</strong> (zoom out ou questionamento socrático)</li>
                <li>3. 💪 <strong>Mantra DevClub</strong> (3 repetições para empoderamento)</li>
                <li>4. 🛡️ <strong>Evidências contrárias</strong> (lembre-se de suas conquistas)</li>
              </ol>
              <div className="mt-4 p-3 bg-dark-accent/20 rounded">
                <p className="text-xs text-neutral-secondary">
                  💡 <strong>Dica:</strong> Salve esta página nos favoritos ou tire uma screenshot 
                  para ter acesso rápido ao seu protocolo de emergência!
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Navigation */}
        <motion.div
          className="flex justify-between pt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <Button 
            type="button" 
            variant="outline" 
            onClick={onPrevious}
          >
            ← Etapa Anterior
          </Button>
          <Button type="submit" size="lg">
            Última Etapa →
          </Button>
        </motion.div>
      </form>
    </motion.div>
  );
}; 