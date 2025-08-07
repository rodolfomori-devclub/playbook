import { motion } from 'framer-motion';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Plus, Trash2, DollarSign, Briefcase, Heart } from 'lucide-react';
import { Card, Button, Input } from '../../ui';
import type { FormStepProps } from '../../../types';

interface Step2Data {
  negativeConsequences: string[];
  lostOpportunities: string[];
  fearCost: {
    financial: string;
    professional: string;
    personal: string;
  };
}

const commonConsequences = [
  'Não aplico para vagas de programador por medo de não dar conta',
  'Continuo no emprego atual mesmo querendo sair',
  'Procrastino terminar projetos do portfólio',
  'Evito conversar sobre programação com colegas',
  'Não busco ajuda ou mentoria por vergonha',
  'Evito eventos e meetups da área tech',
  'Não compartilho meus projetos com medo de críticas',
  'Deixo de fazer cursos mais avançados',
  'Aceito continuar ganhando menos por "segurança"'
];

const commonOpportunities = [
  'Deixo de aplicar para vagas de dev junior',
  'Não aceito convites para projetos colaborativos',
  'Evito networking em eventos tech da região',
  'Não busco mentoria gratuita disponível',
  'Não participo de comunidades de programadores',
  'Perco oportunidades de estágio ou freelas',
  'Não faço certificações que poderiam ajudar',
  'Evito hackathons e desafios de código',
  'Não construo presença no GitHub e LinkedIn'
];

export const Step2Fear: React.FC<FormStepProps<Step2Data>> = ({
  data,
  onNext,
  onPrevious,
  isFirstStep,
  isLastStep
}) => {
  const [customConsequence, setCustomConsequence] = useState('');
  const [customOpportunity, setCustomOpportunity] = useState('');
  
  const { handleSubmit, watch, setValue, register, formState: { errors } } = useForm<Step2Data>({
    defaultValues: {
      negativeConsequences: data.negativeConsequences || [],
      lostOpportunities: data.lostOpportunities || [],
      fearCost: data.fearCost || {
        financial: '',
        professional: '',
        personal: ''
      }
    }
  });

  const watchedConsequences = watch('negativeConsequences') || [];
  const watchedOpportunities = watch('lostOpportunities') || [];

  const handleConsequenceToggle = (consequence: string) => {
    const current = watchedConsequences;
    const newList = current.includes(consequence)
      ? current.filter(c => c !== consequence)
      : [...current, consequence];
    setValue('negativeConsequences', newList);
  };

  const handleOpportunityToggle = (opportunity: string) => {
    const current = watchedOpportunities;
    const newList = current.includes(opportunity)
      ? current.filter(o => o !== opportunity)
      : [...current, opportunity];
    setValue('lostOpportunities', newList);
  };

  const addCustomConsequence = () => {
    if (customConsequence.trim() && !watchedConsequences.includes(customConsequence)) {
      setValue('negativeConsequences', [...watchedConsequences, customConsequence]);
      setCustomConsequence('');
    }
  };

  const addCustomOpportunity = () => {
    if (customOpportunity.trim() && !watchedOpportunities.includes(customOpportunity)) {
      setValue('lostOpportunities', [...watchedOpportunities, customOpportunity]);
      setCustomOpportunity('');
    }
  };

  const removeConsequence = (index: number) => {
    const current = watchedConsequences;
    setValue('negativeConsequences', current.filter((_, i) => i !== index));
  };

  const removeOpportunity = (index: number) => {
    const current = watchedOpportunities;
    setValue('lostOpportunities', current.filter((_, i) => i !== index));
  };

  const onSubmit = (formData: Step2Data) => {
    onNext(formData);
  };

  const totalImpactScore = watchedConsequences.length + watchedOpportunities.length;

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
          🔍 Análise do Impacto
        </h2>
        <p className="text-xl text-neutral-secondary max-w-2xl mx-auto">
          Vamos quantificar o verdadeiro custo deste medo na sua vida profissional
        </p>
      </motion.div>

      {/* Impact Score */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
      >
        <div className="inline-flex items-center space-x-4 bg-devclub-primary/10 border border-devclub-primary/30 rounded-xl px-6 py-3">
          <span className="text-devclub-primary font-semibold">Score de Impacto:</span>
          <motion.span 
            className="text-2xl font-bold text-devclub-primary"
            key={totalImpactScore}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
          >
            {totalImpactScore}
          </motion.span>
          <span className="text-neutral-secondary">pontos</span>
        </div>
      </motion.div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Negative Consequences */}
        <Card>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-xl font-semibold text-text-primary mb-6">
              2.1 O que de ruim acontece quando você sente esse medo?
            </h3>
            <p className="text-neutral-secondary mb-6">
              Liste as consequências negativas concretas que este medo causa na sua vida.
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
                    Carlos descobrindo o custo do seu medo
                  </h4>
                  
                  <div className="bg-orange-900/20 border border-orange-500/10 rounded-lg p-4 mb-4">
                    <p className="text-neutral-secondary mb-3">
                      <strong className="text-orange-400/90">Consequências que Carlos identificou:</strong>
                    </p>
                    <ul className="space-y-2 text-neutral-secondary text-sm">
                      <li>• "Não aplico para vagas de programador há 6 meses, mesmo vendo várias interessantes"</li>
                      <li>• "Evito conversar sobre programação com colegas que sabem que estudo"</li>
                      <li>• "Procrastino terminar projetos do portfólio com medo de não ficarem bons"</li>
                      <li>• "Continuo no emprego de eletricista mesmo querendo sair"</li>
                    </ul>
                  </div>
                  
                  <div className="bg-orange-500/10 border-l-4 border-orange-400/50 pl-4 py-2">
                    <p className="text-sm text-orange-400/90 font-semibold">
                      💰 <strong>O impacto real:</strong> Carlos calculou que perdeu pelo menos R$ 2.400/mês (diferença entre salário de eletricista e dev jr) nos últimos 6 meses = R$ 14.400 que deixou de ganhar por causa do medo!
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Common consequences */}
            <div className="grid md:grid-cols-2 gap-3 mb-6">
              {commonConsequences.map((consequence, index) => (
                <motion.button
                  key={index}
                  type="button"
                  onClick={() => handleConsequenceToggle(consequence)}
                  className={`
                    text-left p-3 rounded-lg border transition-all duration-300
                    ${watchedConsequences.includes(consequence)
                      ? 'bg-red-500/20 border-red-500 text-text-primary'
                      : 'bg-dark-accent/30 border-transparent hover:border-red-500/30 text-neutral-secondary hover:text-text-primary'
                    }
                  `}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.05 }}
                >
                  <div className="flex items-center">
                    <div className={`
                      w-4 h-4 rounded border-2 mr-3 flex items-center justify-center
                      ${watchedConsequences.includes(consequence)
                        ? 'bg-red-500 border-red-500'
                        : 'border-neutral-primary'
                      }
                    `}>
                      {watchedConsequences.includes(consequence) && (
                        <span className="text-white text-xs">✓</span>
                      )}
                    </div>
                    <span className="text-sm">{consequence}</span>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Custom consequence input */}
            <div className="flex space-x-3">
              <div className="flex-1">
                <Input
                  placeholder="Adicionar consequência personalizada..."
                  value={customConsequence}
                  onChange={setCustomConsequence}
                />
              </div>
              <Button
                type="button"
                onClick={addCustomConsequence}
                variant="secondary"
                disabled={!customConsequence.trim()}
              >
                <Plus size={16} className="mr-1" />
                Adicionar
              </Button>
            </div>

            {/* Selected consequences */}
            {watchedConsequences.length > 0 && (
              <motion.div
                className="mt-6 p-4 bg-red-500/5 border border-red-500/20 rounded-lg"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-sm font-medium text-text-primary mb-3">
                  Consequências selecionadas ({watchedConsequences.length}):
                </p>
                <div className="space-y-2">
                  {watchedConsequences.map((consequence, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-dark-accent/30 rounded text-sm">
                      <span className="text-neutral-secondary">{consequence}</span>
                      <button
                        type="button"
                        onClick={() => removeConsequence(index)}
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

        {/* Lost Opportunities */}
        <Card>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <h3 className="text-xl font-semibold text-text-primary mb-6">
              2.2 O que de bom deixa de acontecer quando você acredita nesse medo?
            </h3>
            <p className="text-neutral-secondary mb-6">
              Identifique as oportunidades perdidas por causa deste medo.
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
                    Oportunidades que Carlos está perdendo
                  </h4>
                  
                  <div className="bg-orange-900/20 border border-orange-500/10 rounded-lg p-4 mb-4">
                    <p className="text-neutral-secondary mb-3">
                      <strong className="text-orange-400/90">O que Carlos deixou de aproveitar por causa do medo:</strong>
                    </p>
                    <ul className="space-y-2 text-neutral-secondary text-sm">
                      <li>• 3 vagas de dev junior que apareceram na região e ele não aplicou</li>
                      <li>• Convite para participar de um projeto open source (um colega chamou)</li>
                      <li>• Evento de networking da comunidade tech local (teve medo de não saber responder perguntas)</li>
                      <li>• Mentoria gratuita oferecida por um dev senior do DevClub</li>
                    </ul>
                  </div>
                  
                  <div className="bg-orange-500/10 border-l-4 border-orange-400/50 pl-4 py-2">
                    <p className="text-sm text-orange-400/90 font-semibold">
                      📈 <strong>O que Carlos perdeu:</strong> Networking, experiência prática, possível primeiro emprego, crescimento técnico e autoconfiança. Cada oportunidade perdida aumenta o distanciamento do sonho de ser dev.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Common opportunities */}
            <div className="grid md:grid-cols-2 gap-3 mb-6">
              {commonOpportunities.map((opportunity, index) => (
                <motion.button
                  key={index}
                  type="button"
                  onClick={() => handleOpportunityToggle(opportunity)}
                  className={`
                    text-left p-3 rounded-lg border transition-all duration-300
                    ${watchedOpportunities.includes(opportunity)
                      ? 'bg-orange-500/20 border-orange-500 text-text-primary'
                      : 'bg-dark-accent/30 border-transparent hover:border-orange-500/30 text-neutral-secondary hover:text-text-primary'
                    }
                  `}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.05 }}
                >
                  <div className="flex items-center">
                    <div className={`
                      w-4 h-4 rounded border-2 mr-3 flex items-center justify-center
                      ${watchedOpportunities.includes(opportunity)
                        ? 'bg-orange-500 border-orange-500'
                        : 'border-neutral-primary'
                      }
                    `}>
                      {watchedOpportunities.includes(opportunity) && (
                        <span className="text-white text-xs">✓</span>
                      )}
                    </div>
                    <span className="text-sm">{opportunity}</span>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Custom opportunity input */}
            <div className="flex space-x-3">
              <div className="flex-1">
                <Input
                  placeholder="Adicionar oportunidade perdida..."
                  value={customOpportunity}
                  onChange={setCustomOpportunity}
                />
              </div>
              <Button
                type="button"
                onClick={addCustomOpportunity}
                variant="secondary"
                disabled={!customOpportunity.trim()}
              >
                <Plus size={16} className="mr-1" />
                Adicionar
              </Button>
            </div>

            {/* Selected opportunities */}
            {watchedOpportunities.length > 0 && (
              <motion.div
                className="mt-6 p-4 bg-orange-500/5 border border-orange-500/20 rounded-lg"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-sm font-medium text-text-primary mb-3">
                  Oportunidades perdidas ({watchedOpportunities.length}):
                </p>
                <div className="space-y-2">
                  {watchedOpportunities.map((opportunity, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-dark-accent/30 rounded text-sm">
                      <span className="text-neutral-secondary">{opportunity}</span>
                      <button
                        type="button"
                        onClick={() => removeOpportunity(index)}
                        className="text-orange-400 hover:text-orange-300 ml-2"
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

        {/* Fear Cost */}
        <Card>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <h3 className="text-xl font-semibold text-text-primary mb-6">
              2.3 Quanto esse medo já te custou?
            </h3>
            <p className="text-neutral-secondary mb-6">
              Calcule o impacto financeiro, profissional e pessoal deste medo.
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
                    O cálculo real do custo para Carlos
                  </h4>
                  
                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    <div className="bg-orange-900/20 border border-orange-500/10 rounded-lg p-4">
                      <h5 className="text-green-400/90 font-semibold mb-2 flex items-center">
                        <DollarSign size={16} className="mr-1" />
                        Financeiro
                      </h5>
                      <p className="text-neutral-secondary text-sm">
                        "R$ 14.400 perdidos nos últimos 6 meses. Em 1 ano = R$ 28.800 que deixei de ganhar como dev jr."
                      </p>
                    </div>
                    
                    <div className="bg-orange-900/20 border border-orange-500/10 rounded-lg p-4">
                      <h5 className="text-blue-400/90 font-semibold mb-2 flex items-center">
                        <Briefcase size={16} className="mr-1" />
                        Profissional
                      </h5>
                      <p className="text-neutral-secondary text-sm">
                        "0 experiência como dev. Enquanto isso, outros que começaram quando eu poderiam já ter 6 meses de experiência."
                      </p>
                    </div>
                    
                    <div className="bg-orange-900/20 border border-orange-500/10 rounded-lg p-4">
                      <h5 className="text-pink-400/90 font-semibold mb-2 flex items-center">
                        <Heart size={16} className="mr-1" />
                        Pessoal
                      </h5>
                      <p className="text-neutral-secondary text-sm">
                        "Frustração diária. Sinto que estou 'preso' no trabalho atual. Insônia pensando no futuro."
                      </p>
                    </div>
                  </div>
                  
                  <div className="bg-orange-500/10 border-l-4 border-orange-400/50 pl-4 py-2">
                    <p className="text-sm text-orange-400/90 font-semibold">
                      💸 <strong>Conclusão de Carlos:</strong> "O medo já me custou quase R$ 30.000 anuais + desenvolvimento de carreira + bem-estar emocional. O custo de NÃO agir é maior que o risco de tentar!"
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Financial Cost */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-green-400">
                  <DollarSign size={20} />
                  <h4 className="font-semibold">Impacto Financeiro</h4>
                </div>
                <Input
                  placeholder="Ex: R$ 50.000 em salários perdidos..."
                  value={watch('fearCost.financial') || ''}
                  onChange={(value) => setValue('fearCost.financial', value)}
                  type="textarea"
                />
              </div>

              {/* Professional Cost */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-blue-400">
                  <Briefcase size={20} />
                  <h4 className="font-semibold">Impacto Profissional</h4>
                </div>
                <Input
                  placeholder="Ex: 3 promoções perdidas..."
                  value={watch('fearCost.professional') || ''}
                  onChange={(value) => setValue('fearCost.professional', value)}
                  type="textarea"
                />
              </div>

              {/* Personal Cost */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-pink-400">
                  <Heart size={20} />
                  <h4 className="font-semibold">Impacto Pessoal</h4>
                </div>
                <Input
                  placeholder="Ex: Stress, ansiedade, baixa autoestima..."
                  value={watch('fearCost.personal') || ''}
                  onChange={(value) => setValue('fearCost.personal', value)}
                  type="textarea"
                />
              </div>
            </div>
          </motion.div>
        </Card>

        {/* Summary */}
        {(watchedConsequences.length > 0 || watchedOpportunities.length > 0) && (
          <motion.div
            className="bg-devclub-primary/5 border border-devclub-primary/20 rounded-xl p-6"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 }}
          >
            <h3 className="text-xl font-semibold text-devclub-primary mb-4">
              💡 Reflexão sobre o Impacto
            </h3>
            <p className="text-neutral-secondary leading-relaxed">
              Você identificou <span className="text-devclub-primary font-semibold">{watchedConsequences.length} consequências negativas</span> e{' '}
              <span className="text-devclub-primary font-semibold">{watchedOpportunities.length} oportunidades perdidas</span>.
              {totalImpactScore > 5 && (
                <span className="block mt-2 text-orange-400">
                  ⚠️ O impacto total de {totalImpactScore} pontos indica que este medo está causando danos significativos na sua carreira.
                </span>
              )}
            </p>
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
            Próxima Etapa →
          </Button>
        </motion.div>
      </form>
    </motion.div>
  );
}; 