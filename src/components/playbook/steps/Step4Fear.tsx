/* eslint-disable @typescript-eslint/no-explicit-any */
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Target, Calendar, Lightbulb, TrendingUp } from 'lucide-react';
import { Card, Button, Input } from '../../ui';
import type { FormStepProps } from '../../../types';

interface Step4Data {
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
}

const sampleActions = [
  'Aplicar para várias vagas de dev junior por dia',
  'Finalizar 1 projeto para o portfólio este mês',
  'Fazer 1 pergunta técnica por semana no Discord DevClub',
  'Atualizar LinkedIn com perfil de desenvolvedor',
  'Conversar com 1 pessoa sobre programação por semana',
  'Participar de 1 evento tech online por mês',
  'Compartilhar 1 projeto no GitHub e pedir feedback'
];

const sampleReprogramming = [
  { negative: 'Não sou bom o suficiente', positive: 'Estou em constante evolução' },
  { negative: 'Vão descobrir que sou impostor', positive: 'Meu conhecimento é válido e útil' },
  { negative: 'Nunca vou conseguir', positive: 'Cada tentativa me aproxima do sucesso' },
  { negative: 'Não tenho experiência suficiente', positive: 'Cada projeto aumenta minha experiência' },
  { negative: 'Vou ser rejeitado', positive: 'Cada não me aproxima do sim' }
];

export const Step4Fear: React.FC<FormStepProps<Step4Data>> = ({
  data,
  onNext,
  onPrevious
}) => {
  const { handleSubmit, watch, setValue } = useForm<Step4Data>({
    defaultValues: {
      minimumViableAction: data.minimumViableAction || '',
      gradualExposureProtocol: data.gradualExposureProtocol || {
        week1: '',
        week2: '',
        week3: '',
        week4: '',
        week5: ''
      },
      mentalReprogramming: data.mentalReprogramming || {
        negative1: '',
        positive1: '',
        negative2: '',
        positive2: '',
        negative3: '',
        positive3: ''
      }
    }
  });

  const onSubmit = (formData: Step4Data) => {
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
          🎯 Plano de Ação Anti-Medo
        </h2>
        <p className="text-xl text-neutral-secondary max-w-2xl mx-auto">
          Hora de criar seu protocolo personalizado para enfrentar e vencer este medo
        </p>
      </motion.div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Minimum Viable Action */}
        <Card>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <Target className="text-devclub-primary" size={24} />
              <h3 className="text-xl font-semibold text-text-primary">
                4.1 Ação Mínima Viável (AMV)
              </h3>
            </div>
            <p className="text-neutral-secondary mb-6">
              Qual a menor ação possível que você pode tomar para enfrentar esse medo?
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
                    A Ação Mínima Viável do Carlos
                  </h4>
                  
                  <div className="bg-orange-900/20 border border-orange-500/10 rounded-lg p-4 mb-4">
                    <p className="text-neutral-secondary mb-3">
                      <strong className="text-orange-400/90">AMV escolhida por Carlos:</strong>
                    </p>
                    <p className="text-neutral-secondary text-sm mb-3">
                      "Aplicar para várias vagas de dev junior por dia, independentemente de me sentir 'pronto' ou não. Mesmo que seja rejeitado, vou aprender com cada processo."
                    </p>
                    <p className="text-neutral-secondary text-sm">
                      <strong className="text-orange-400/90">Por que essa AMV?</strong> É pequena o suficiente para não me paralisar, mas grande o suficiente para gerar momentum e feedback real do mercado.
                    </p>
                  </div>
                  
                  <div className="bg-orange-500/10 border-l-4 border-orange-400/50 pl-4 py-2">
                    <p className="text-sm text-orange-400/90 font-semibold">
                      🎯 <strong>Resultado:</strong> Em 2 semanas Carlos já tinha aplicado para mais de 20 vagas, foi chamado para 5 entrevistas, e percebeu que sabia mais do que imaginava!
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sample actions */}
            <div className="mb-6">
              <p className="text-sm font-medium text-text-primary mb-4">
                💡 Exemplos de ações mínimas:
              </p>
              <div className="grid md:grid-cols-2 gap-3">
                {sampleActions.map((action, index) => (
                  <motion.button
                    key={index}
                    type="button"
                    onClick={() => setValue('minimumViableAction', action)}
                    className="text-left p-3 bg-dark-accent/20 hover:bg-devclub-primary/10 border border-transparent hover:border-devclub-primary/30 rounded-lg text-sm text-neutral-secondary hover:text-text-primary transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.05 }}
                  >
                    {action}
                  </motion.button>
                ))}
              </div>
            </div>

            <Input
              label="SUA AMV:"
              placeholder="Ex: Aplicar para 1 vaga por semana..."
              value={watch('minimumViableAction') || ''}
              onChange={(value) => setValue('minimumViableAction', value)}
              required
            />
          </motion.div>
        </Card>

        {/* Gradual Exposure Protocol */}
        <Card>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <Calendar className="text-devclub-secondary" size={24} />
              <h3 className="text-xl font-semibold text-text-primary">
                4.2 Protocolo de Exposição Gradual
              </h3>
            </div>
            <p className="text-neutral-secondary mb-6">
              Crie uma sequência de ações progressivas para dessensibilizar o medo.
            </p>

            {/* Example protocol */}
            <div className="bg-devclub-primary/5 border border-devclub-primary/20 rounded-lg p-4 mb-6">
              <p className="text-sm text-devclub-primary mb-2">
                📋 <strong>Exemplo para "medo de entrevistas técnicas":</strong>
              </p>
              <div className="space-y-1 text-sm text-neutral-secondary">
                <p><strong>Semana 1:</strong> Assistir entrevistas técnicas no YouTube</p>
                <p><strong>Semana 2:</strong> Resolver 1 exercício de algoritmo por dia</p>
                <p><strong>Semana 3:</strong> Fazer mock interview com colega DevClub</p>
                <p><strong>Semana 4:</strong> Aplicar para 1 vaga de teste</p>
                <p><strong>Semana 5:</strong> Aplicar para vaga que realmente quero</p>
              </div>
            </div>

            <div className="grid gap-4">
              {[1, 2, 3, 4, 5].map((week) => (
                <motion.div
                  key={week}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + week * 0.1 }}
                >
                  <Input
                    label={`Semana ${week}:`}
                    placeholder={`O que você vai fazer na semana ${week}?`}
                    value={watch(`gradualExposureProtocol.week${week}` as any) || ''}
                    onChange={(value) => setValue(`gradualExposureProtocol.week${week}` as any, value)}
                    required
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </Card>

        {/* Mental Reprogramming */}
        <Card>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <Lightbulb className="text-devclub-accent" size={24} />
              <h3 className="text-xl font-semibold text-text-primary">
                4.3 Frases de Reprogramação Mental
              </h3>
            </div>
            <p className="text-neutral-secondary mb-6">
              Substitua pensamentos limitantes por afirmações empoderadoras.
            </p>

            {/* Sample reprogramming */}
            <div className="mb-6">
              <p className="text-sm font-medium text-text-primary mb-4">
                🔄 Exemplos de reprogramação:
              </p>
              <div className="space-y-2">
                {sampleReprogramming.map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center space-x-4 p-3 bg-dark-accent/20 rounded-lg"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                  >
                    <div className="flex-1">
                      <span className="text-red-400 text-sm">❌ "{item.negative}"</span>
                    </div>
                    <div className="text-neutral-secondary">→</div>
                    <div className="flex-1">
                      <span className="text-devclub-primary text-sm">✅ "{item.positive}"</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              {[1, 2, 3].map((num) => (
                <motion.div
                  key={num}
                  className="grid md:grid-cols-2 gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 + num * 0.1 }}
                >
                  <Input
                    label={`❌ Pensamento Limitante ${num}:`}
                    placeholder="Ex: Não sou bom o suficiente..."
                    value={watch(`mentalReprogramming.negative${num}` as any) || ''}
                    onChange={(value) => setValue(`mentalReprogramming.negative${num}` as any, value)}
                    required
                  />
                  <Input
                    label={`✅ Afirmação Empoderadora ${num}:`}
                    placeholder="Ex: Estou em constante evolução..."
                    value={watch(`mentalReprogramming.positive${num}` as any) || ''}
                    onChange={(value) => setValue(`mentalReprogramming.positive${num}` as any, value)}
                    required
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </Card>

        {/* Progress Preview */}
        {watch('minimumViableAction') && watch('gradualExposureProtocol.week1') && (
          <motion.div
            className="bg-devclub-primary/5 border border-devclub-primary/20 rounded-xl p-6"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.3 }}
          >
            <div className="flex items-center space-x-3 mb-4">
              <TrendingUp className="text-devclub-primary" size={24} />
              <h3 className="text-xl font-semibold text-devclub-primary">
                📈 Preview do Seu Plano
              </h3>
            </div>
            
            <div className="space-y-3">
              <div>
                <h4 className="text-devclub-primary font-semibold">Ação Imediata:</h4>
                <p className="text-neutral-secondary">{watch('minimumViableAction')}</p>
              </div>
              
              <div>
                <h4 className="text-devclub-primary font-semibold">Primeira Semana:</h4>
                <p className="text-neutral-secondary">{watch('gradualExposureProtocol.week1')}</p>
              </div>
              
              {watch('mentalReprogramming.negative1') && watch('mentalReprogramming.positive1') && (
                <div>
                  <h4 className="text-devclub-primary font-semibold">Reprogramação Mental:</h4>
                  <div className="flex items-center space-x-2 text-sm">
                    <span className="text-red-400">❌ {watch('mentalReprogramming.negative1')}</span>
                    <span className="text-neutral-secondary">→</span>
                    <span className="text-devclub-primary">✅ {watch('mentalReprogramming.positive1')}</span>
                  </div>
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
          transition={{ delay: 1.5 }}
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