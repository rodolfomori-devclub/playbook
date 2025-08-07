import { motion } from 'framer-motion';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Calendar, Trophy, Target, CheckCircle, Star } from 'lucide-react';
import { Card, Button, Input } from '../../ui';
import type { FormStepProps } from '../../../types';

interface Step7Data {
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

const commitmentPromises = [
  'Aplicar este protocolo por pelo menos 30 dias',
  'Fazer revisões semanais honestas',
  'Buscar ajuda quando necessário',
  'Celebrar cada vitória, por menor que seja',
  'Compartilhar meu progresso com a comunidade DevClub'
];

const successIndicators = [
  'Aplica para vagas mesmo sentindo medo de ser rejeitado',
  'O medo da síndrome do impostor diminui gradualmente',
  'Questiona automaticamente pensamentos como "não sou bom o suficiente"',
  'Busca vagas e oportunidades em vez de evitá-las',
  'Celebra pequenos progressos como primeira entrevista ou projeto finalizado',
  'Consegue conversar sobre programação sem se sentir "falso dev"',
  'Participa de discussões técnicas com mais confiança',
  'Usa o protocolo de emergência quando o medo ataca'
];

export const Step7Fear: React.FC<FormStepProps<Step7Data>> = ({
  data,
  onNext,
  onPrevious,
  isFirstStep,
  isLastStep
}) => {
  const [userCommitment, setUserCommitment] = useState({
    name: '',
    commitmentDate: new Date().toISOString().split('T')[0],
    promises: [] as string[]
  });
  
  const { handleSubmit, watch, setValue } = useForm<Step7Data>({
    defaultValues: {
      weeklyReviews: data.weeklyReviews || [],
      victories: data.victories || [],
      commitment: data.commitment || {
        name: '',
        commitmentDate: '',
        promises: []
      }
    }
  });

  const handlePromiseToggle = (promise: string) => {
    const current = userCommitment.promises;
    const newPromises = current.includes(promise)
      ? current.filter(p => p !== promise)
      : [...current, promise];
    setUserCommitment(prev => ({ ...prev, promises: newPromises }));
    setValue('commitment.promises', newPromises);
  };

  const onSubmit = (formData: Step7Data) => {
    const finalData = {
      ...formData,
      commitment: {
        ...userCommitment,
        commitmentDate: userCommitment.commitmentDate || new Date().toISOString().split('T')[0]
      }
    };
    setValue('commitment', finalData.commitment);
    onNext(finalData);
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
          🎯 Revisão e Evolução
        </h2>
        <p className="text-xl text-neutral-secondary max-w-2xl mx-auto">
          Estabeleça o compromisso final e prepare-se para acompanhar sua jornada de crescimento
        </p>
      </motion.div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Success Indicators */}
        <Card>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <CheckCircle className="text-devclub-primary" size={24} />
              <h3 className="text-xl font-semibold text-text-primary">
                7.1 Sinais de que o Protocolo Está Funcionando
              </h3>
            </div>
            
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
                    O progresso do Carlos após 3 meses
                  </h4>
                  
                  <div className="bg-orange-900/20 border border-orange-500/10 rounded-lg p-4 mb-4">
                    <p className="text-neutral-secondary mb-3">
                      <strong className="text-orange-400/90">Transformação real de Carlos:</strong>
                    </p>
                    <ul className="space-y-2 text-neutral-secondary text-sm">
                      <li>• Aplicou para mais de 80 vagas sem travar de ansiedade</li>
                                              <li>• Participou de 12 entrevistas (foi aprovado em uma!)</li>
                      <li>• Postou 4 projetos no GitHub sem medo de julgamento</li>
                      <li>• Contribuiu com discussões no Discord do DevClub</li>
                      <li>• Está trabalhando como dev junior há 1 mês</li>
                    </ul>
                  </div>
                  
                  <div className="bg-orange-500/10 border-l-4 border-orange-400/50 pl-4 py-2">
                    <p className="text-sm text-orange-400/90 font-semibold">
                      🎯 <strong>Palavras do Carlos hoje:</strong> "O medo não sumiu 100%, mas agora eu tenho as ferramentas para lidar com ele. Descobri que minha experiência como eletricista é um diferencial gigante na área tech!"
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-devclub-primary/5 border border-devclub-primary/20 rounded-lg p-6 mb-6">
              <p className="text-devclub-primary font-semibold mb-4">
                🎯 Fique atento a estes indicadores de progresso:
              </p>
              <div className="space-y-3">
                {successIndicators.map((indicator, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center space-x-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    <CheckCircle className="text-devclub-primary flex-shrink-0" size={16} />
                    <span className="text-neutral-secondary text-sm">{indicator}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </Card>

        {/* Weekly Review Framework */}
        <Card>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <Calendar className="text-devclub-secondary" size={24} />
              <h3 className="text-xl font-semibold text-text-primary">
                7.2 Estrutura para Revisão Semanal
              </h3>
            </div>
            <p className="text-neutral-secondary mb-6">
              Toda sexta-feira, reserve 10 minutos para responder estas perguntas e acompanhar seu progresso.
            </p>

            <div className="bg-dark-accent/20 border border-devclub-secondary/20 rounded-lg p-6">
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-devclub-primary/5 rounded-lg">
                    <h4 className="text-devclub-primary font-semibold mb-2">
                      ✅ O que funcionou bem essa semana?
                    </h4>
                    <p className="text-xs text-neutral-secondary">
                      Celebre suas vitórias, mesmo as pequenas
                    </p>
                  </div>
                  
                  <div className="p-4 bg-orange-500/5 rounded-lg">
                    <h4 className="text-orange-400 font-semibold mb-2">
                      ⚠️ Onde ainda senti o medo?
                    </h4>
                    <p className="text-xs text-neutral-secondary">
                      Identifique padrões e gatilhos persistentes
                    </p>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-blue-500/5 rounded-lg">
                    <h4 className="text-blue-400 font-semibold mb-2">
                      🔧 Que ajustes preciso fazer?
                    </h4>
                    <p className="text-xs text-neutral-secondary">
                      Refine estratégias que não estão funcionando
                    </p>
                  </div>
                  
                  <div className="p-4 bg-purple-500/5 rounded-lg">
                    <h4 className="text-purple-400 font-semibold mb-2">
                      🎯 Foco para próxima semana?
                    </h4>
                    <p className="text-xs text-neutral-secondary">
                      Defina prioridades específicas
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 p-3 bg-devclub-primary/5 rounded text-center">
                <p className="text-xs text-neutral-secondary">
                  💡 <strong>Dica:</strong> Use seu celular para fazer essas revisões ou crie um lembrete semanal
                </p>
              </div>
            </div>
          </motion.div>
        </Card>

        {/* Victory Celebration */}
        <Card>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <Trophy className="text-devclub-accent" size={24} />
              <h3 className="text-xl font-semibold text-text-primary">
                7.3 Celebração de Vitórias
              </h3>
            </div>
            <p className="text-neutral-secondary mb-6">
              É fundamental registrar e celebrar cada conquista, por menor que seja.
            </p>

            <div className="bg-gradient-to-r from-devclub-accent/10 to-devclub-primary/10 border border-devclub-accent/30 rounded-lg p-6">
              <div className="text-center mb-4">
                <Trophy className="text-devclub-accent mx-auto mb-2" size={32} />
                <h4 className="text-devclub-accent font-semibold">
                  Template para Registrar Vitórias
                </h4>
              </div>
              
              <div className="space-y-3 text-sm">
                <div className="p-3 bg-dark-accent/20 rounded">
                  <strong className="text-devclub-primary">Data:</strong> ___/___/____
                </div>
                <div className="p-3 bg-dark-accent/20 rounded">
                  <strong className="text-devclub-primary">Vitória:</strong> 
                  <span className="text-neutral-secondary ml-2">Ex: Enviei minha primeira aplicação para vaga senior</span>
                </div>
                <div className="p-3 bg-dark-accent/20 rounded">
                  <strong className="text-devclub-primary">Como celebrei:</strong> 
                  <span className="text-neutral-secondary ml-2">Ex: Jantar especial e compartilhei no Discord do DevClub</span>
                </div>
              </div>
            </div>
          </motion.div>
        </Card>

        {/* Final Commitment */}
        <Card>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <Star className="text-devclub-primary" size={24} />
              <h3 className="text-xl font-semibold text-text-primary">
                🤝 Compromisso Final
              </h3>
            </div>
            <p className="text-neutral-secondary mb-6">
              Finalize seu protocolo assumindo um compromisso público consigo mesmo.
            </p>

            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  label="Seu nome completo:"
                  placeholder="Ex: João Silva"
                  value={userCommitment.name}
                  onChange={(value) => {
                    setUserCommitment(prev => ({ ...prev, name: value }));
                    setValue('commitment.name', value);
                  }}
                  required
                />
                
                <Input
                  label="Data do compromisso:"
                  type="text"
                  value={userCommitment.commitmentDate}
                  onChange={(value) => {
                    setUserCommitment(prev => ({ ...prev, commitmentDate: value }));
                    setValue('commitment.commitmentDate', value);
                  }}
                  required
                />
              </div>

              <div>
                <p className="text-sm font-medium text-text-primary mb-4">
                  Eu me comprometo a:
                </p>
                <div className="space-y-3">
                  {commitmentPromises.map((promise, index) => (
                    <motion.label
                      key={index}
                      className="flex items-center space-x-3 cursor-pointer"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1 + index * 0.1 }}
                    >
                      <input
                        type="checkbox"
                        checked={userCommitment.promises.includes(promise)}
                        onChange={() => handlePromiseToggle(promise)}
                        className="rounded border-neutral-primary text-devclub-primary focus:ring-devclub-primary"
                      />
                      <span className="text-neutral-secondary text-sm">{promise}</span>
                    </motion.label>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </Card>

        {/* Final Commitment Preview */}
        {userCommitment.name && userCommitment.promises.length > 0 && (
          <motion.div
            className="bg-gradient-to-r from-devclub-primary/10 to-devclub-accent/10 border-2 border-devclub-primary/30 rounded-xl p-8"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.3 }}
          >
            <div className="text-center mb-6">
              <Star className="text-devclub-primary mx-auto mb-2" size={40} />
              <h3 className="text-2xl font-bold text-devclub-primary">
                Certificado de Compromisso DevClub
              </h3>
            </div>
            
            <div className="bg-dark-primary/50 rounded-lg p-6 border border-devclub-primary/20">
              <p className="text-text-primary text-center leading-relaxed">
                Eu, <strong className="text-devclub-primary">{userCommitment.name}</strong>, me comprometo nesta data de{' '}
                <strong className="text-devclub-primary">{userCommitment.commitmentDate}</strong> a aplicar o protocolo 
                DevClub de Combate ao Medo e a:
              </p>
              
              <ul className="mt-4 space-y-2">
                {userCommitment.promises.map((promise, index) => (
                  <li key={index} className="flex items-center text-neutral-secondary text-sm">
                    <CheckCircle className="text-devclub-primary mr-2 flex-shrink-0" size={16} />
                    {promise}
                  </li>
                ))}
              </ul>
              
              <div className="mt-6 text-center">
                <div className="inline-block">
                  <div className="border-t border-devclub-primary/30 pt-2">
                    <p className="text-devclub-primary font-semibold">{userCommitment.name}</p>
                    <p className="text-xs text-neutral-secondary">Protocolo DevClub - Combate ao Medo</p>
                  </div>
                </div>
              </div>
            </div>
            
            <p className="text-center text-xs text-neutral-secondary mt-4">
              💡 <strong>Dica:</strong> Tire uma screenshot deste compromisso e salve como lembrete!
            </p>
          </motion.div>
        )}

        {/* Motivational Quote */}
        <motion.div
          className="text-center py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <div className="bg-gradient-to-r from-devclub-primary to-devclub-accent bg-clip-text text-transparent">
            <p className="text-xl md:text-2xl font-bold italic">
              "O medo é um bug no seu sistema operacional mental.<br/>
              Este protocolo é o patch que vai corrigir esse bug<br/>
              e liberar sua verdadeira performance."
            </p>
          </div>
          <p className="text-neutral-secondary mt-4 font-semibold">
            - DevClub Protocol Team
          </p>
        </motion.div>

        {/* Navigation */}
        <motion.div
          className="flex justify-between pt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7 }}
        >
          <Button 
            type="button" 
            variant="outline" 
            onClick={onPrevious}
          >
            ← Etapa Anterior
          </Button>
          <Button 
            type="submit" 
            size="lg"
            className="bg-gradient-to-r from-devclub-primary to-devclub-accent"
          >
            🎉 Finalizar Protocolo
          </Button>
        </motion.div>
      </form>
    </motion.div>
  );
}; 