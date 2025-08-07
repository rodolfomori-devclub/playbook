import { motion } from 'framer-motion';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Users, Target, Award, Plus, Trash2 } from 'lucide-react';
import { Card, Button, Input } from '../../ui';
import type { FormStepProps } from '../../../types';

interface Step5Data {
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
}

const sampleMetrics = [
  'Número de aplicações enviadas por semana',
  'Quantidade de perguntas feitas em fóruns',
  'Projetos commitados no GitHub',
  'Conversas de networking iniciadas',
  'Entrevistas realizadas',
  'Feedbacks solicitados',
  'Cursos ou tutoriais completados',
  'Apresentações técnicas feitas'
];

const sampleRewards = [
  'Jantar especial no restaurante favorito',
  'Comprar aquele curso que queria',
  'Viagem de fim de semana',
  'Comprar um livro técnico novo',
  'Sessão de cinema',
  'Comprar aquele gadget tech',
  'Dia de spa ou autocuidado',
  'Encontro com amigos'
];

export const Step5Fear: React.FC<FormStepProps<Step5Data>> = ({
  data,
  onNext,
  onPrevious,
  isFirstStep,
  isLastStep
}) => {
  const [customMetric, setCustomMetric] = useState('');
  
  const { handleSubmit, watch, setValue, formState: { errors } } = useForm<Step5Data>({
    defaultValues: {
      accountabilityPartner: data.accountabilityPartner || {
        name: '',
        howWillHelp: ''
      },
      progressMetrics: data.progressMetrics || [],
      rewards: data.rewards || {
        milestone1: '',
        milestone2: '',
        milestone3: ''
      }
    }
  });

  const watchedMetrics = watch('progressMetrics') || [];

  const handleMetricToggle = (metric: string) => {
    const current = watchedMetrics;
    const newList = current.includes(metric)
      ? current.filter(m => m !== metric)
      : [...current, metric];
    setValue('progressMetrics', newList);
  };

  const addCustomMetric = () => {
    if (customMetric.trim() && !watchedMetrics.includes(customMetric)) {
      setValue('progressMetrics', [...watchedMetrics, customMetric]);
      setCustomMetric('');
    }
  };

  const removeMetric = (index: number) => {
    const current = watchedMetrics;
    setValue('progressMetrics', current.filter((_, i) => i !== index));
  };

  const onSubmit = (formData: Step5Data) => {
    onNext(formData);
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
          🤝 Sistema de Suporte
        </h2>
        <p className="text-xl text-neutral-secondary max-w-2xl mx-auto">
          Construa sua rede de apoio e defina métricas para acompanhar seu progresso
        </p>
      </motion.div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Accountability Partner */}
        <Card>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <Users className="text-devclub-primary" size={24} />
              <h3 className="text-xl font-semibold text-text-primary">
                5.1 Accountability Partner
              </h3>
            </div>
            <p className="text-neutral-secondary mb-6">
              Escolha um sócio DevClub ou pessoa próxima para te acompanhar nesse processo.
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
                    O sistema de suporte do Carlos
                  </h4>
                  
                  <div className="bg-orange-900/20 border border-orange-500/10 rounded-lg p-4">
                    <p className="text-neutral-secondary mb-3">
                      <strong className="text-orange-400/90">Parceiro escolhido:</strong> Rafael, colega do DevClub que também está em transição de carreira (vem do marketing)
                    </p>
                    <p className="text-neutral-secondary text-sm mb-3">
                      <strong className="text-orange-400/90">Como o Rafael ajuda:</strong> Check-in semanal aos domingos via WhatsApp. Compartilhamos quantas vagas aplicamos, que feedback recebemos, e nos motivamos mutuamente nos dias difíceis.
                    </p>
                    <p className="text-neutral-secondary text-sm">
                      <strong className="text-orange-400/90">Resultado:</strong> "Ter o Rafael me ajudou muito! Nos domingos que eu queria desistir, ele me lembrava do progresso que já fiz. E vice-versa!"
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-devclub-primary/5 border border-devclub-primary/20 rounded-lg p-4 mb-6">
              <p className="text-sm text-devclub-primary mb-2">
                💡 <strong>Dicas para escolher seu parceiro:</strong>
              </p>
              <ul className="text-sm text-neutral-secondary space-y-1">
                <li>• Alguém que você confia e se sente confortável compartilhando</li>
                <li>• Pessoa que também está em jornada de crescimento</li>
                <li>• Alguém que pode te dar feedback honesto</li>
                <li>• Disponível para check-ins regulares</li>
              </ul>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Input
                label="Nome do parceiro:"
                placeholder="Ex: João Silva"
                value={watch('accountabilityPartner.name') || ''}
                onChange={(value) => setValue('accountabilityPartner.name', value)}
                required
              />
              
              <Input
                label="Como ele vai te ajudar:"
                placeholder="Ex: Check-ins semanais via WhatsApp"
                type="textarea"
                value={watch('accountabilityPartner.howWillHelp') || ''}
                onChange={(value) => setValue('accountabilityPartner.howWillHelp', value)}
                required
              />
            </div>
          </motion.div>
        </Card>

        {/* Progress Metrics */}
        <Card>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <Target className="text-devclub-secondary" size={24} />
              <h3 className="text-xl font-semibold text-text-primary">
                5.2 Métricas de Progresso
              </h3>
            </div>
            <p className="text-neutral-secondary mb-6">
              Defina como vai medir seu avanço no combate ao medo.
            </p>

            {/* Sample metrics */}
            <div className="grid md:grid-cols-2 gap-3 mb-6">
              {sampleMetrics.map((metric, index) => (
                <motion.button
                  key={index}
                  type="button"
                  onClick={() => handleMetricToggle(metric)}
                  className={`
                    text-left p-3 rounded-lg border transition-all duration-300
                    ${watchedMetrics.includes(metric)
                      ? 'bg-devclub-primary/20 border-devclub-primary text-text-primary'
                      : 'bg-dark-accent/30 border-transparent hover:border-devclub-primary/30 text-neutral-secondary hover:text-text-primary'
                    }
                  `}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + index * 0.05 }}
                >
                  <div className="flex items-center">
                    <div className={`
                      w-4 h-4 rounded border-2 mr-3 flex items-center justify-center
                      ${watchedMetrics.includes(metric)
                        ? 'bg-devclub-primary border-devclub-primary'
                        : 'border-neutral-primary'
                      }
                    `}>
                      {watchedMetrics.includes(metric) && (
                        <span className="text-dark-primary text-xs">✓</span>
                      )}
                    </div>
                    <span className="text-sm">{metric}</span>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Custom metric input */}
            <div className="flex space-x-3">
              <div className="flex-1">
                <Input
                  placeholder="Adicionar métrica personalizada..."
                  value={customMetric}
                  onChange={setCustomMetric}
                />
              </div>
              <Button
                type="button"
                onClick={addCustomMetric}
                variant="secondary"
                disabled={!customMetric.trim()}
              >
                <Plus size={16} className="mr-1" />
                Adicionar
              </Button>
            </div>

            {/* Selected metrics */}
            {watchedMetrics.length > 0 && (
              <motion.div
                className="mt-6 p-4 bg-devclub-primary/5 border border-devclub-primary/20 rounded-lg"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-sm font-medium text-text-primary mb-3">
                  Métricas selecionadas ({watchedMetrics.length}):
                </p>
                <div className="space-y-2">
                  {watchedMetrics.map((metric, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-dark-accent/30 rounded text-sm">
                      <span className="text-neutral-secondary">{metric}</span>
                      <button
                        type="button"
                        onClick={() => removeMetric(index)}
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

        {/* Rewards System */}
        <Card>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <Award className="text-devclub-accent" size={24} />
              <h3 className="text-xl font-semibold text-text-primary">
                5.3 Recompensas por Progresso
              </h3>
            </div>
            <p className="text-neutral-secondary mb-6">
              Defina recompensas para cada marco alcançado. Celebrar as vitórias é fundamental!
            </p>

            {/* Sample rewards */}
            <div className="mb-6">
              <p className="text-sm font-medium text-text-primary mb-4">
                🎁 Exemplos de recompensas:
              </p>
              <div className="grid md:grid-cols-2 gap-3">
                {sampleRewards.map((reward, index) => (
                  <motion.div
                    key={index}
                    className="p-3 bg-dark-accent/20 rounded-lg border border-devclub-accent/20"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + index * 0.05 }}
                  >
                    <p className="text-sm text-neutral-secondary">{reward}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
              >
                <Input
                  label="🥉 Marco 1 (pequenas vitórias):"
                  placeholder="Ex: Jantar especial após 5 aplicações"
                  value={watch('rewards.milestone1') || ''}
                  onChange={(value) => setValue('rewards.milestone1', value)}
                  required
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
              >
                <Input
                  label="🥈 Marco 2 (progresso significativo):"
                  placeholder="Ex: Comprar aquele curso após 1 entrevista"
                  value={watch('rewards.milestone2') || ''}
                  onChange={(value) => setValue('rewards.milestone2', value)}
                  required
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 }}
              >
                <Input
                  label="🥇 Marco 3 (grande conquista):"
                  placeholder="Ex: Viagem de fim de semana após aprovação"
                  value={watch('rewards.milestone3') || ''}
                  onChange={(value) => setValue('rewards.milestone3', value)}
                  required
                />
              </motion.div>
            </div>
          </motion.div>
        </Card>

        {/* Support System Preview */}
        {watch('accountabilityPartner.name') && watchedMetrics.length > 0 && (
          <motion.div
            className="bg-devclub-primary/5 border border-devclub-primary/20 rounded-xl p-6"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2 }}
          >
            <h3 className="text-xl font-semibold text-devclub-primary mb-4">
              🤝 Seu Sistema de Suporte
            </h3>
            
            <div className="space-y-4">
              <div>
                <h4 className="text-devclub-primary font-semibold">Parceiro de Accountability:</h4>
                <p className="text-neutral-secondary">{watch('accountabilityPartner.name')}</p>
                {watch('accountabilityPartner.howWillHelp') && (
                  <p className="text-sm text-neutral-secondary mt-1">
                    📞 {watch('accountabilityPartner.howWillHelp')}
                  </p>
                )}
              </div>
              
              <div>
                <h4 className="text-devclub-primary font-semibold">Métricas Principais:</h4>
                <div className="flex flex-wrap gap-2 mt-2">
                  {watchedMetrics.slice(0, 3).map((metric, index) => (
                    <span key={index} className="text-xs bg-devclub-primary/10 text-devclub-primary px-2 py-1 rounded">
                      {metric}
                    </span>
                  ))}
                  {watchedMetrics.length > 3 && (
                    <span className="text-xs text-neutral-secondary">
                      +{watchedMetrics.length - 3} mais
                    </span>
                  )}
                </div>
              </div>

              {watch('rewards.milestone1') && (
                <div>
                  <h4 className="text-devclub-primary font-semibold">Próxima Recompensa:</h4>
                  <p className="text-neutral-secondary">🎁 {watch('rewards.milestone1')}</p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Navigation */}
        <motion.div
          className="flex justify-between pt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
        >
          <Button 
            type="button" 
            variant="outline" 
            onClick={onPrevious}
          >
            ← Etapa Anterior
          </Button>
          <Button type="submit" size="lg">
            Próxima Etapa →
          </Button>
        </motion.div>
      </form>
    </motion.div>
  );
}; 