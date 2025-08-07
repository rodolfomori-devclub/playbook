import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Search, Lightbulb, Target } from 'lucide-react';
import { Card, Button, Input } from '../../ui';
import type { FormStepProps } from '../../../types';

interface Step3Data {
  factOrAssumption: string;
  worstScenarioRealistic: string;
  bestScenarioPossible: string;
}

const reflectionQuestions = [
  'Quantas vezes esse medo se confirmou na prática?',
  'Que evidências concretas eu tenho de que isso vai dar errado?',
  'Estou generalizando uma experiência passada?',
  'Esse medo é meu ou foi "instalado" por outras pessoas?',
  'Que outras explicações existem para esta situação?',
  'Como uma pessoa confiante veria esta situação?'
];

export const Step3Fear: React.FC<FormStepProps<Step3Data>> = ({
  data,
  onNext,
  onPrevious,
  isFirstStep,
  isLastStep
}) => {
  const { handleSubmit, watch, setValue, formState: { errors } } = useForm<Step3Data>({
    defaultValues: {
      factOrAssumption: data.factOrAssumption || '',
      worstScenarioRealistic: data.worstScenarioRealistic || '',
      bestScenarioPossible: data.bestScenarioPossible || ''
    }
  });

  const onSubmit = (formData: Step3Data) => {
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
          🔍 Desconstrução do Medo
        </h2>
        <p className="text-xl text-neutral-secondary max-w-2xl mx-auto">
          Vamos questionar e desconstruir as crenças por trás deste medo
        </p>
      </motion.div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Fact or Assumption */}
        <Card>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <Search className="text-devclub-primary" size={24} />
              <h3 className="text-xl font-semibold text-text-primary">
                3.1 Esse medo é baseado em fatos ou suposições?
              </h3>
            </div>
            <p className="text-neutral-secondary mb-6">
              Analise se há evidências reais que sustentem esse medo ou se são apenas suposições.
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
                    Carlos desconstruindo seu medo
                  </h4>
                  
                  <div className="bg-orange-900/20 border border-orange-500/10 rounded-lg p-4 mb-4">
                    <p className="text-neutral-secondary mb-3">
                      <strong className="text-orange-400/90">Reflexão de Carlos:</strong>
                    </p>
                    <p className="text-neutral-secondary text-sm mb-3">
                      "Percebi que meu medo de 'não dar conta' é baseado em 0 evidências concretas. Nunca trabalhei como dev, então não tenho como saber se vou dar conta ou não. Na verdade, como eletricista, já resolvi problemas técnicos complexos, aprendi sistemas elétricos complicados, e sempre me adaptei bem."
                    </p>
                    <p className="text-neutral-secondary text-sm">
                      "O medo foi 'instalado' por comentários que ouvi: 'programação é muito difícil', 'só para gênios', etc. Mas essas pessoas nem sequer tentaram programar!"
                    </p>
                  </div>
                  
                  <div className="bg-orange-500/10 border-l-4 border-orange-400/50 pl-4 py-2">
                    <p className="text-sm text-orange-400/90 font-semibold">
                      🎯 <strong>Conclusão de Carlos:</strong> "Meu medo é 90% suposição e 10% realidade. A verdade é que só vou saber se dou conta tentando!"
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Reflection questions */}
            <div className="mb-6">
              <p className="text-sm font-medium text-text-primary mb-4">
                💭 Perguntas para reflexão:
              </p>
              <div className="grid md:grid-cols-2 gap-3">
                {reflectionQuestions.map((question, index) => (
                  <motion.div
                    key={index}
                    className="p-3 bg-dark-accent/20 rounded-lg border border-devclub-primary/20"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    <p className="text-sm text-neutral-secondary">{question}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <Input
              label="SUA ANÁLISE:"
              placeholder="Reflita sobre as perguntas acima e analise se seu medo é baseado em fatos concretos ou em suposições..."
              type="textarea"
              value={watch('factOrAssumption') || ''}
              onChange={(value) => setValue('factOrAssumption', value)}
              required
            />
          </motion.div>
        </Card>

        {/* Worst Case Scenario */}
        <Card>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-red-500/10 rounded-lg">
                <Target className="text-red-400" size={20} />
              </div>
              <h3 className="text-xl font-semibold text-text-primary">
                3.2 Qual seria o pior cenário realista?
              </h3>
            </div>
            <p className="text-neutral-secondary mb-6">
              Se o medo se concretizasse, qual seria o resultado real (não catastrófico)?
            </p>

            {/* Example */}
            <div className="bg-gradient-to-r from-amber-500/5 to-orange-500/5 border border-amber-500/15 rounded-lg p-4 mb-6">
              <div className="flex items-center mb-3">
                <div className="text-2xl mr-3">⚡</div>
                <p className="text-amber-400/90 font-semibold">Exemplo do Carlos:</p>
              </div>
              <div className="bg-orange-900/20 border border-orange-500/10 rounded p-3">
                <p className="text-neutral-secondary text-sm">
                  <strong className="text-orange-400/90">Pior cenário que Carlos imagina:</strong> "Consigo um emprego como dev jr, mas no primeiro dia não sei nem por onde começar, travo completamente, a equipe percebe que sou um impostor e sou demitido na primeira semana."<br/><br/>
                  <strong className="text-orange-400/90">Cenário realista:</strong> "Consigo um emprego, preciso de tempo para me adaptar (como em qualquer emprego novo), faço perguntas, aprendo com a equipe, e gradualmente vou evoluindo. Mesmo se tiver dificuldades, posso conversar com o gestor e pedir mais tempo ou treinamento."
                </p>
              </div>
            </div>

            <Input
              label="SEU PIOR CENÁRIO REALISTA:"
              placeholder="Descreva o que realmente aconteceria no pior caso, sem catastrofizar..."
              type="textarea"
              value={watch('worstScenarioRealistic') || ''}
              onChange={(value) => setValue('worstScenarioRealistic', value)}
              required
            />
          </motion.div>
        </Card>

        {/* Best Case Scenario */}
        <Card>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-devclub-primary/10 rounded-lg">
                <Lightbulb className="text-devclub-primary" size={20} />
              </div>
              <h3 className="text-xl font-semibold text-text-primary">
                3.3 Qual seria o melhor cenário possível?
              </h3>
            </div>
            <p className="text-neutral-secondary mb-6">
              Se você agisse apesar do medo, qual seria o melhor resultado possível?
            </p>

            {/* Example */}
            <div className="bg-gradient-to-r from-amber-500/5 to-orange-500/5 border border-amber-500/15 rounded-lg p-6 mb-6">
              <div className="flex items-center mb-3">
                <div className="text-2xl mr-3">⚡</div>
                <p className="text-amber-400/90 font-semibold">Melhor cenário do Carlos:</p>
              </div>
              <div className="bg-orange-900/20 border border-orange-500/10 rounded p-4">
                <p className="text-neutral-secondary text-sm">
                  "Consigo meu primeiro emprego como dev jr, me adapto bem nos primeiros meses, a equipe valoriza minha experiência com resolução de problemas técnicos. Em 1 ano já estou confiante, ganhando bem mais que como eletricista, trabalhando de casa 2x por semana, aprendendo tecnologias novas todos os dias. Em 2 anos posso virar pleno e talvez até ensinar outros que estão fazendo a transição de carreira, como eu fiz."
                </p>
              </div>
            </div>

            <div className="bg-devclub-primary/5 border border-devclub-primary/20 rounded-lg p-4 mb-6">
              <p className="text-sm text-devclub-primary mb-2">
                🌟 <strong>Dicas para visualizar:</strong>
              </p>
              <ul className="text-sm text-neutral-secondary space-y-1">
                <li>• Como você se sentiria se desse certo?</li>
                <li>• Que portas se abririam?</li>
                <li>• Como isso impactaria sua carreira?</li>
                <li>• Que pessoas você inspiraria?</li>
              </ul>
            </div>

            <Input
              label="SEU MELHOR CENÁRIO:"
              placeholder="Descreva o melhor resultado possível se você enfrentasse esse medo..."
              type="textarea"
              value={watch('bestScenarioPossible') || ''}
              onChange={(value) => setValue('bestScenarioPossible', value)}
              required
            />
          </motion.div>
        </Card>

        {/* Comparison Analysis */}
        {watch('worstScenarioRealistic') && watch('bestScenarioPossible') && (
          <motion.div
            className="bg-devclub-primary/5 border border-devclub-primary/20 rounded-xl p-6"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9 }}
          >
            <h3 className="text-xl font-semibold text-devclub-primary mb-4">
              ⚖️ Análise Comparativa
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-4 bg-red-500/5 border border-red-500/20 rounded-lg">
                <h4 className="text-red-400 font-semibold mb-2">Pior Cenário</h4>
                <p className="text-sm text-neutral-secondary line-clamp-3">
                  {watch('worstScenarioRealistic')}
                </p>
              </div>
              
              <div className="p-4 bg-devclub-primary/5 border border-devclub-primary/20 rounded-lg">
                <h4 className="text-devclub-primary font-semibold mb-2">Melhor Cenário</h4>
                <p className="text-sm text-neutral-secondary line-clamp-3">
                  {watch('bestScenarioPossible')}
                </p>
              </div>
            </div>
            
            <div className="mt-4 p-3 bg-dark-accent/20 rounded-lg">
              <p className="text-sm text-neutral-secondary">
                💡 <strong>Reflexão:</strong> Compare os dois cenários. Vale a pena deixar o medo do "pior caso" 
                impedir você de alcançar o "melhor caso"? Lembre-se: o pior cenário raramente é tão ruim 
                quanto imaginamos, e o melhor cenário pode ser ainda melhor do que sonhamos.
              </p>
            </div>
          </motion.div>
        )}

        {/* Navigation */}
        <motion.div
          className="flex justify-between pt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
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