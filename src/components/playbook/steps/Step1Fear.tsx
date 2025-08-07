import { motion } from 'framer-motion';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Card, Button, Input } from '../../ui';
import type { FormStepProps } from '../../../types';

interface Step1Data {
  specificFear: string;
  fearSituations: string[];
  fearFrequency: 'daily' | 'weekly' | 'monthly' | 'situational';
}

const commonFears = [
  'Medo de conseguir um emprego como dev e não dar conta',
  'Medo de largar profissão estável e descobrir que não sirvo para programação',
  'Medo de ser descoberto como impostor no primeiro dia de trabalho',
  'Medo de não conseguir resolver problemas reais de programação',
  'Medo de ser demitido na experiência por não entregar resultados',
  'Medo de fazer perguntas "bobas" e parecer incompetente',
  'Medo de não conseguir aprender na velocidade que o trabalho exige',
  'Medo de decepcionar a equipe que apostou em mim',
  'Medo de voltar para profissão anterior depois de falhar como dev'
];

const commonSituations = [
  'Quando imagino o primeiro dia de trabalho como dev',
  'Quando penso em avisar no emprego atual que vou sair',
  'Quando vejo uma vaga interessante e penso "e se eu conseguir?"',
  'Quando imagino não conseguir resolver um problema no trabalho',
  'Quando penso na equipe descobrindo que não sei tanto assim',
  'Quando imagino sendo chamado para fazer uma correção urgente',
  'Quando penso em trabalhar com códigos de outros desenvolvedores',
  'Quando imagino a primeira reunião técnica da equipe',
  'Quando penso: "e se eu conseguir o emprego e for um desastre?"'
];

export const Step1Fear: React.FC<FormStepProps<Step1Data>> = ({
  data,
  onNext,
  isFirstStep,
  isLastStep
}) => {
  const [customSituation, setCustomSituation] = useState('');
  const { handleSubmit, register, watch, setValue, formState: { errors } } = useForm<Step1Data>({
    defaultValues: {
      specificFear: data.specificFear || '',
      fearSituations: data.fearSituations || [],
      fearFrequency: data.fearFrequency || 'weekly'
    }
  });

  const watchedSituations = watch('fearSituations') || [];

  const handleSituationToggle = (situation: string) => {
    const current = watchedSituations;
    const newSituations = current.includes(situation)
      ? current.filter(s => s !== situation)
      : [...current, situation];
    setValue('fearSituations', newSituations);
  };

  const addCustomSituation = () => {
    if (customSituation.trim() && !watchedSituations.includes(customSituation)) {
      setValue('fearSituations', [...watchedSituations, customSituation]);
      setCustomSituation('');
    }
  };

  const onSubmit = (formData: Step1Data) => {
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
          🎯 Identificação do Medo
        </h2>
        <p className="text-xl text-neutral-secondary max-w-2xl mx-auto">
          Vamos identificar especificamente qual medo está limitando seu crescimento profissional
        </p>
      </motion.div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Specific Fear */}
        <Card>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-xl font-semibold text-text-primary mb-6">
              1.1 Qual é o seu medo específico?
            </h3>
            <p className="text-neutral-secondary mb-6">
              Seja o mais específico possível. Em vez de "medo de programar", identifique exatamente o que te paralisa.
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
                    Carlos, o Eletricista (29 anos)
                  </h4>
                  
                  <div className="bg-orange-900/20 border border-orange-500/10 rounded-lg p-4 mb-4">
                    <p className="text-neutral-secondary mb-3">
                      <strong className="text-devclub-primary">Medo específico:</strong> "Meu maior medo é conseguir um emprego como programador e não dar conta. Trabalho como eletricista há 8 anos, tenho uma renda estável, mas sonho em ser dev. Tenho pavor de largar tudo, conseguir uma vaga e descobrir que sou um impostor total."
                    </p>
                    
                    <p className="text-neutral-secondary mb-3">
                      <strong className="text-devclub-secondary">Situações gatilho:</strong> Quando vê vagas junior e pensa "se eu conseguir essa vaga e não souber nada?", quando imagina o primeiro dia de trabalho como dev, quando pensa em avisar no emprego atual que vai sair.
                    </p>
                    
                    <p className="text-neutral-secondary">
                      <strong className="text-devclub-accent">Frequência:</strong> Diário - principalmente quando chega do trabalho cansado e abre o notebook para estudar, pensando "será que vale a pena arriscar tudo isso?"
                    </p>
                  </div>
                  
                  <div className="bg-orange-500/10 border-l-4 border-orange-400/50 pl-4 py-2">
                    <p className="text-sm text-orange-400/90 font-semibold">
                      📈 <strong>Spoiler do final:</strong> Carlos vai superar esse medo, conseguir sua primeira vaga como dev Jr e descobrir que sua experiência como eletricista na verdade é um diferencial incrível! Acompanhe a jornada...
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Common fears */}
            <div className="space-y-3 mb-6">
              <p className="text-sm font-medium text-text-primary">Exemplos comuns no DevClub:</p>
              <div className="grid md:grid-cols-2 gap-3">
                {commonFears.map((fear, index) => (
                  <motion.button
                    key={index}
                    type="button"
                    onClick={() => setValue('specificFear', fear)}
                    className="text-left p-3 rounded-lg bg-dark-accent/30 hover:bg-devclub-primary/10 border border-transparent hover:border-devclub-primary/30 text-sm text-neutral-secondary hover:text-text-primary transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.05 }}
                  >
                    {fear}
                  </motion.button>
                ))}
              </div>
            </div>

            <Input
              label="SEU MEDO:"
              placeholder="Descreva seu medo específico..."
              type="textarea"
              value={watch('specificFear') || ''}
              onChange={(value) => setValue('specificFear', value)}
              error={errors.specificFear?.message}
              required
            />
          </motion.div>
        </Card>

        {/* Fear Situations */}
        <Card>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <h3 className="text-xl font-semibold text-text-primary mb-6">
              1.2 Em que situações específicas esse medo aparece?
            </h3>
            <p className="text-neutral-secondary mb-6">
              Identifique os gatilhos exatos que ativam esse medo.
            </p>

            {/* Situations Example */}
            <div className="bg-gradient-to-r from-amber-500/5 to-orange-500/5 border border-amber-500/15 rounded-lg p-4 mb-6">
              <h5 className="text-amber-400/90 font-semibold mb-3 flex items-center">
                <span className="text-2xl mr-2">🎯</span>
                Exemplo: Como identificar seus gatilhos
              </h5>
              
                                            <div className="grid md:grid-cols-2 gap-4">
                                 <div className="bg-orange-900/20 border border-orange-500/10 rounded p-3">
                  <h6 className="text-orange-400/90 font-semibold text-sm mb-2">❌ VAGO (não ajuda):</h6>
                   <p className="text-neutral-secondary text-sm">"Tenho medo de não dar conta"</p>
                </div>
                
                <div className="bg-orange-900/20 border border-orange-500/10 rounded p-3">
                  <h6 className="text-orange-400/90 font-semibold text-sm mb-2">✅ ESPECÍFICO (útil - como o Carlos):</h6>
                   <p className="text-neutral-secondary text-sm">"Quando imagino o primeiro dia de trabalho e não conseguir resolver o primeiro bug que me derem"</p>
                </div>
               </div>
              
                              <div className="mt-4 p-3 bg-orange-500/10 rounded border-l-4 border-orange-400/50">
                  <p className="text-xs text-neutral-secondary">
                    💡 <strong>Dica:</strong> Quanto mais específico, mais fácil será criar estratégias pontuais para vencer o medo.
                  </p>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-3 mb-6">
              {commonSituations.map((situation, index) => (
                <motion.button
                  key={index}
                  type="button"
                  onClick={() => handleSituationToggle(situation)}
                  className={`
                    text-left p-3 rounded-lg border transition-all duration-300
                    ${watchedSituations.includes(situation)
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
                      ${watchedSituations.includes(situation)
                        ? 'bg-devclub-primary border-devclub-primary'
                        : 'border-neutral-primary'
                      }
                    `}>
                      {watchedSituations.includes(situation) && (
                        <span className="text-dark-primary text-xs">✓</span>
                      )}
                    </div>
                    <span className="text-sm">{situation}</span>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Custom situation */}
            <div className="flex space-x-3">
              <div className="flex-1">
                <Input
                  placeholder="Adicionar situação personalizada..."
                  value={customSituation}
                  onChange={setCustomSituation}
                />
              </div>
              <Button
                type="button"
                onClick={addCustomSituation}
                variant="secondary"
                disabled={!customSituation.trim()}
              >
                Adicionar
              </Button>
            </div>

            {/* Selected situations */}
            {watchedSituations.length > 0 && (
              <motion.div
                className="mt-6 p-4 bg-devclub-primary/5 rounded-lg border border-devclub-primary/20"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-sm font-medium text-text-primary mb-3">
                  Situações selecionadas ({watchedSituations.length}):
                </p>
                <div className="space-y-2">
                  {watchedSituations.map((situation, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-dark-accent/30 rounded text-sm">
                      <span className="text-neutral-secondary">{situation}</span>
                      <button
                        type="button"
                        onClick={() => handleSituationToggle(situation)}
                        className="text-red-400 hover:text-red-300 ml-2"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        </Card>

        {/* Fear Frequency */}
        <Card>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <h3 className="text-xl font-semibold text-text-primary mb-6">
              1.3 Qual a frequência desse medo?
            </h3>

            {/* Frequency Example */}
            <div className="bg-gradient-to-r from-amber-500/5 to-orange-500/5 border border-amber-500/15 rounded-lg p-4 mb-6">
              <h5 className="text-amber-400/90 font-semibold mb-3 flex items-center">
                <span className="text-2xl mr-2">📊</span>
                Exemplo: Entendendo a frequência
              </h5>
              
                                            <div className="space-y-3 text-sm">
                 <div className="flex items-center space-x-3">
                   <span className="text-red-400 font-bold">⚡ Diário:</span>
                    <span className="text-neutral-secondary">"Toda noite quando chego cansado do trabalho de eletricista e abro o notebook para estudar, pensando 'será que vale a pena largar tudo isso?'"</span>
                 </div>
                 
                 <div className="flex items-center space-x-3">
                   <span className="text-orange-400 font-bold">📅 Semanal:</span>
                    <span className="text-neutral-secondary">"Quando vejo vagas junior interessantes e imagino: 'e se eu conseguir e não der conta no primeiro dia?'"</span>
                 </div>
                 
                 <div className="flex items-center space-x-3">
                   <span className="text-yellow-400 font-bold">📆 Mensal:</span>
                    <span className="text-neutral-secondary">"Quando penso em conversar com meu chefe sobre sair do emprego atual para tentar ser dev"</span>
                 </div>
                 
                 <div className="flex items-center space-x-3">
                   <span className="text-devclub-primary font-bold">🎯 Situacional:</span>
                    <span className="text-neutral-secondary">"Apenas quando vou aplicar para uma vaga ou imagino cenários de trabalho como programador"</span>
                 </div>
               </div>
              
                              <div className="mt-4 p-3 bg-orange-500/10 rounded border-l-4 border-orange-400/50">
                  <p className="text-xs text-neutral-secondary">
                    💡 <strong>Por que isso importa:</strong> A frequência define a urgência do protocolo. Medos diários precisam de ação imediata!
                  </p>
                </div>
            </div>

            <div className="grid md:grid-cols-4 gap-4">
              {[
                { value: 'daily', label: 'Diário', description: 'Aparece todos os dias' },
                { value: 'weekly', label: 'Semanal', description: 'Algumas vezes por semana' },
                { value: 'monthly', label: 'Mensal', description: 'Algumas vezes por mês' },
                { value: 'situational', label: 'Situacional', description: 'Apenas em situações específicas' }
              ].map((option, index) => (
                <motion.label
                  key={option.value}
                  className="cursor-pointer"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                >
                  <input
                    type="radio"
                    {...register('fearFrequency', { required: true })}
                    value={option.value}
                    className="sr-only"
                  />
                  <motion.div
                    className={`
                      p-4 rounded-lg border transition-all duration-300
                      ${watch('fearFrequency') === option.value
                        ? 'bg-devclub-primary/20 border-devclub-primary'
                        : 'bg-dark-accent/30 border-transparent hover:border-devclub-primary/30'
                      }
                    `}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="text-center">
                      <h4 className="font-semibold text-text-primary mb-2">{option.label}</h4>
                      <p className="text-sm text-neutral-secondary">{option.description}</p>
                    </div>
                  </motion.div>
                </motion.label>
              ))}
            </div>
          </motion.div>
        </Card>

        {/* Motivation Section */}
        {watch('specificFear') && watchedSituations.length > 0 && watch('fearFrequency') && (
          <motion.div
            className="bg-gradient-to-r from-devclub-primary/10 to-devclub-secondary/10 border-2 border-devclub-primary/30 rounded-xl p-8 text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9 }}
          >
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-2xl font-bold text-devclub-primary mb-4">
              Primeira Vitória Conquistada! 🎉
            </h3>
                         <p className="text-neutral-secondary leading-relaxed mb-4">
               Parabéns! Você deu o primeiro e mais importante passo: <strong className="text-devclub-primary">identificar especificamente o que te paralisa</strong>. 
               Esse medo de "conseguir emprego e não dar conta" é mais comum do que imagina - especialmente para quem tem emprego estável e está considerando a transição. Você acabou de transformar o invisível em visível.
             </p>
             <div className="bg-dark-primary/50 rounded-lg p-4">
               <p className="text-sm text-devclub-accent font-semibold">
                 💪 <strong>Próximo passo:</strong> Como o Carlos, vamos calcular exatamente quanto esse medo está custando para seu futuro - tanto financeiramente quanto profissionalmente.
               </p>
             </div>
          </motion.div>
        )}

        {/* Navigation */}
        <motion.div
          className="flex justify-between pt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <div>
            {/* Placeholder for back button in future steps */}
          </div>
          <Button type="submit" size="lg">
            Próxima Etapa →
          </Button>
        </motion.div>
      </form>
    </motion.div>
  );
}; 