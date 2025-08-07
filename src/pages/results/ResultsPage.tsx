import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Download, Home, Trophy, CheckCircle, ArrowLeft, Share2 } from 'lucide-react';
import { Card, Button } from '../../components/ui';
import { getPlaybookById } from '../../data/playbooks';
import { generatePDF } from '../../utils/pdfGenerator';
import type { PlaybookInfo, FearPlaybookData } from '../../types';

export const ResultsPage: React.FC = () => {
  const { playbookId } = useParams<{ playbookId: string }>();
  const navigate = useNavigate();
  const [playbook, setPlaybook] = useState<PlaybookInfo | null>(null);
  const [playbookData, setPlaybookData] = useState<Partial<FearPlaybookData>>({});
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  useEffect(() => {
    if (playbookId) {
      const foundPlaybook = getPlaybookById(playbookId);
      if (foundPlaybook) {
        setPlaybook(foundPlaybook);
        
        // Load saved data from localStorage
        const savedData = localStorage.getItem(`playbook_${playbookId}`);
        if (savedData) {
          try {
            setPlaybookData(JSON.parse(savedData));
          } catch (error) {
            console.error('Erro ao carregar dados salvos:', error);
          }
        }
      } else {
        navigate('/');
      }
    }
  }, [playbookId, navigate]);

  const handleGeneratePDF = async () => {
    if (!playbook) return;
    
    setIsGeneratingPDF(true);
    try {
      await generatePDF({
        playbook,
        responses: playbookData,
        generatedAt: new Date().toISOString(),
        userName: playbookData.commitment?.name
      });
    } catch (error) {
      console.error('Erro ao gerar PDF:', error);
      alert('Erro ao gerar PDF. Tente novamente.');
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const handleShare = async () => {
    const shareText = `Acabei de completar o protocolo "${playbook?.title}" do DevClub! 🚀 
    
Um sistema completo para transformar medos em conquistas na carreira tech. 

#DevClub #CarreiraTech #Crescimento`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `DevClub ReAct - ${playbook?.title}`,
          text: shareText,
          url: window.location.origin
        });
      } catch (error) {
        // User cancelled or share failed, fallback to clipboard
        copyToClipboard(shareText);
      }
    } else {
      copyToClipboard(shareText);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      alert('Texto copiado para a área de transferência!');
    }).catch(() => {
      alert('Erro ao copiar texto. Tente novamente.');
    });
  };

  const getCompletedSections = () => {
    const sections = [];
    
    if (playbookData.specificFear) sections.push('Identificação do Medo');
    if (playbookData.negativeConsequences?.length || playbookData.fearCost) sections.push('Análise do Impacto');
    if (playbookData.factOrAssumption) sections.push('Desconstrução do Medo');
    if (playbookData.minimumViableAction) sections.push('Plano de Ação');
    if (playbookData.accountabilityPartner?.name) sections.push('Sistema de Suporte');
    if (playbookData.contraryEvidences?.length) sections.push('Protocolo de Emergência');
    if (playbookData.commitment?.name) sections.push('Compromisso Final');
    
    return sections;
  };

  if (!playbook) {
    return (
      <div className="min-h-screen bg-gradient-dark flex items-center justify-center">
        <div className="text-text-primary">Carregando...</div>
      </div>
    );
  }

  const completedSections = getCompletedSections();
  const completionRate = Math.round((completedSections.length / 7) * 100);

  return (
    <div className="min-h-screen bg-gradient-dark">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Protocolo Completo!
          </h1>
          <h2 className="text-2xl md:text-3xl text-devclub-primary mb-6">
            {playbook.icon} {playbook.title}
          </h2>
          <p className="text-xl text-neutral-secondary max-w-2xl mx-auto">
            Parabéns! Você concluiu seu protocolo de transformação. Agora é hora de colocar em prática!
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* Progress Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <div className="text-center">
                <Trophy className="text-devclub-primary mx-auto mb-4" size={48} />
                <h3 className="text-2xl font-bold text-text-primary mb-4">
                  Resumo da Jornada
                </h3>
                
                <div className="grid md:grid-cols-3 gap-6 mb-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-devclub-primary">{completionRate}%</div>
                    <p className="text-neutral-secondary">Completude</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-devclub-secondary">{completedSections.length}</div>
                    <p className="text-neutral-secondary">Etapas Concluídas</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-devclub-accent">1</div>
                    <p className="text-neutral-secondary">Medo Conquistado</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-text-primary">Etapas Completadas:</h4>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {completedSections.map((section, index) => (
                      <span
                        key={index}
                        className="bg-devclub-primary/20 text-devclub-primary px-3 py-1 rounded-full text-sm flex items-center"
                      >
                        <CheckCircle size={14} className="mr-1" />
                        {section}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Key Insights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <h3 className="text-xl font-bold text-text-primary mb-6 flex items-center">
                <CheckCircle className="text-devclub-primary mr-3" size={24} />
                Principais Conquistas
              </h3>
              
              <div className="space-y-4">
                {playbookData.specificFear && (
                  <div className="p-4 bg-devclub-primary/5 border border-devclub-primary/20 rounded-lg">
                    <h4 className="font-semibold text-devclub-primary mb-2">🎯 Medo Identificado:</h4>
                    <p className="text-neutral-secondary">{playbookData.specificFear}</p>
                  </div>
                )}
                
                {playbookData.minimumViableAction && (
                  <div className="p-4 bg-devclub-secondary/5 border border-devclub-secondary/20 rounded-lg">
                    <h4 className="font-semibold text-devclub-secondary mb-2">🚀 Ação Mínima Viável:</h4>
                    <p className="text-neutral-secondary">{playbookData.minimumViableAction}</p>
                  </div>
                )}
                
                {playbookData.accountabilityPartner?.name && (
                  <div className="p-4 bg-devclub-accent/5 border border-devclub-accent/20 rounded-lg">
                    <h4 className="font-semibold text-devclub-accent mb-2">🤝 Parceiro de Accountability:</h4>
                    <p className="text-neutral-secondary">{playbookData.accountabilityPartner.name}</p>
                  </div>
                )}
              </div>
            </Card>
          </motion.div>

          {/* Next Steps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card>
              <h3 className="text-xl font-bold text-text-primary mb-6">
                🎯 Próximos Passos
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-devclub-primary text-dark-primary rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">1</div>
                  <div>
                    <h4 className="font-semibold text-text-primary">Baixe seu Protocolo em PDF</h4>
                    <p className="text-neutral-secondary text-sm">Tenha sempre à mão todo o trabalho que você fez aqui.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="bg-devclub-secondary text-dark-primary rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">2</div>
                  <div>
                    <h4 className="font-semibold text-text-primary">Comece Hoje Mesmo</h4>
                    <p className="text-neutral-secondary text-sm">Execute sua Ação Mínima Viável nas próximas 24 horas.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="bg-devclub-accent text-dark-primary rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">3</div>
                  <div>
                    <h4 className="font-semibold text-text-primary">Compartilhe sua Jornada</h4>
                    <p className="text-neutral-secondary text-sm">Inspire outros devs compartilhando sua transformação na comunidade.</p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Actions */}
          <motion.div
            className="grid md:grid-cols-2 gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Button
              onClick={handleGeneratePDF}
              disabled={isGeneratingPDF}
              size="lg"
              className="bg-devclub-primary hover:bg-devclub-secondary text-dark-primary"
            >
              <Download size={20} className="mr-2" />
              {isGeneratingPDF ? 'Gerando PDF...' : 'Baixar Protocolo PDF'}
            </Button>
            
            <Button
              onClick={handleShare}
              variant="outline"
              size="lg"
            >
              <Share2 size={20} className="mr-2" />
              Compartilhar Conquista
            </Button>
          </motion.div>

          {/* Final Message */}
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <div className="bg-gradient-to-r from-devclub-primary/10 to-devclub-accent/10 border border-devclub-primary/30 rounded-xl p-8">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold text-devclub-primary mb-4">
                Sua Jornada de Transformação Começa Agora!
              </h3>
              <p className="text-neutral-secondary leading-relaxed mb-6">
                Lembre-se: o medo não desaparece da noite para o dia, mas agora você tem as ferramentas 
                para transformá-lo em combustível para seu crescimento. Cada ação que você tomar a partir 
                de agora é uma vitória contra a estagnação.
              </p>
              <p className="text-devclub-primary font-semibold italic">
                "Coragem não é ausência de medo, é ação na presença do medo."
              </p>
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div
            className="flex justify-center space-x-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <Button
              onClick={() => navigate('/')}
              variant="outline"
            >
              <Home size={20} className="mr-2" />
              Voltar ao Início
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}; 