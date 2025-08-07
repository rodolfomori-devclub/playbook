import { motion } from 'framer-motion';
import { Shield, Zap } from 'lucide-react';
import { PlaybookCard } from './PlaybookCard';
import { reactPlaybooks, actPlaybooks } from '../../data/playbooks';

interface PlaybooksSectionProps {
  onStartPlaybook: (playbookId: string) => void;
}

export const PlaybooksSection: React.FC<PlaybooksSectionProps> = ({ 
  onStartPlaybook 
}) => {
  return (
    <section className="py-24 px-6 bg-dark-primary">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
            Escolha Seu{' '}
            <span className="text-gradient bg-gradient-to-r from-devclub-primary to-devclub-accent bg-clip-text text-transparent">
              Protocolo
            </span>
          </h2>
          <p className="text-xl text-neutral-secondary max-w-3xl mx-auto">
            Transforme desafios em oportunidades com nossos playbooks estruturados
          </p>
        </motion.div>

        {/* ReAct explanation */}
        <motion.div
          className="grid md:grid-cols-2 gap-12 mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* RE (Reagir) */}
          <div className="text-center">
            <motion.div
              className="inline-flex items-center justify-center w-20 h-20 bg-red-500/10 border border-red-500/30 rounded-full mb-6"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <Shield className="w-10 h-10 text-red-400" />
            </motion.div>
            <h3 className="text-2xl font-bold text-text-primary mb-4">
              <span className="text-red-400">Re</span>agir
            </h3>
            <p className="text-neutral-secondary leading-relaxed">
              Protocolos para enfrentar e transformar sentimentos limitantes que 
              impedem seu crescimento profissional e pessoal.
            </p>
          </div>

          {/* ACT (Agir) */}
          <div className="text-center">
            <motion.div
              className="inline-flex items-center justify-center w-20 h-20 bg-devclub-primary/10 border border-devclub-primary/30 rounded-full mb-6"
              whileHover={{ scale: 1.1, rotate: -5 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <Zap className="w-10 h-10 text-devclub-primary" />
            </motion.div>
            <h3 className="text-2xl font-bold text-text-primary mb-4">
              <span className="text-devclub-primary">A</span>gir
            </h3>
            <p className="text-neutral-secondary leading-relaxed">
              Estratégias práticas e passos concretos para construir e acelerar 
              sua carreira na área de tecnologia.
            </p>
          </div>
        </motion.div>

        {/* REAGIR Playbooks */}
        <div className="mb-20">
          <motion.div
            className="flex items-center mb-12"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-red-400" />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-text-primary">
                  <span className="text-red-400">Re</span>agir
                </h3>
                <p className="text-neutral-secondary">Transforme limitações em fortalezas</p>
              </div>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reactPlaybooks.map((playbook, index) => (
              <PlaybookCard
                key={playbook.id}
                playbook={playbook}
                onStart={() => onStartPlaybook(playbook.id)}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* AGIR Playbooks */}
        <div>
          <motion.div
            className="flex items-center mb-12"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-devclub-primary/10 border border-devclub-primary/30 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-devclub-primary" />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-text-primary">
                  <span className="text-devclub-primary">A</span>gir
                </h3>
                <p className="text-neutral-secondary">Construa sua carreira dos sonhos</p>
              </div>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {actPlaybooks.map((playbook, index) => (
              <PlaybookCard
                key={playbook.id}
                playbook={playbook}
                onStart={() => onStartPlaybook(playbook.id)}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}; 