import { motion } from 'framer-motion';
import { Zap, Target, Rocket } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-primary via-dark-secondary to-dark-accent">
        {/* Animated gradient overlay */}
        <motion.div
          className="absolute inset-0 opacity-30"
          style={{
            background: 'linear-gradient(135deg, rgba(55, 227, 89, 0.3) 0%, rgba(43, 195, 72, 0.2) 50%, rgba(82, 255, 116, 0.3) 100%)'
          }}
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear'
          }}
        />
        
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-devclub-primary rounded-full opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        {/* Badge */}
        <motion.div
          className="inline-block mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="bg-devclub-primary/10 border border-devclub-primary/30 rounded-full px-6 py-2 backdrop-blur-sm">
            <span className="text-devclub-primary font-semibold text-sm">
              ✨ Transforme sua carreira tech agora
            </span>
          </div>
        </motion.div>

        {/* Main title */}
        <motion.h1
          className="text-6xl md:text-8xl font-bold mb-6 leading-tight"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <span className="text-gradient bg-gradient-to-r from-devclub-primary via-devclub-secondary to-devclub-accent bg-clip-text text-transparent">
            DevClub
          </span>
          <br />
          <span className="text-text-primary">ReAct</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-xl md:text-2xl text-neutral-secondary mb-12 max-w-4xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          Playbooks estruturados para{' '}
          <span className="text-devclub-primary font-semibold">Reagir</span> aos desafios e{' '}
          <span className="text-devclub-accent font-semibold">Agir</span> com propósito.
          <br />
          Transforme inseguranças em fortalezas e construa a carreira dos seus sonhos.
        </motion.p>

        {/* Action icons */}
        <motion.div
          className="flex justify-center space-x-8 mb-16"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {[
            { icon: Target, label: 'Foco', color: 'text-devclub-primary' },
            { icon: Zap, label: 'Ação', color: 'text-devclub-secondary' },
            { icon: Rocket, label: 'Evolução', color: 'text-devclub-accent' }
          ].map((item, index) => (
            <motion.div
              key={item.label}
              className="flex flex-col items-center space-y-2"
              whileHover={{ scale: 1.1, y: -5 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <div className={`p-4 rounded-full bg-dark-accent/30 backdrop-blur-sm border border-white/10 ${item.color}`}>
                <item.icon size={32} />
              </div>
              <span className="text-sm font-medium text-neutral-secondary">{item.label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Scroll indicator */}
        <motion.div
          className="flex flex-col items-center space-y-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <span className="text-neutral-secondary text-sm">Explore os Playbooks</span>
          <motion.div
            className="w-6 h-10 border-2 border-devclub-primary rounded-full flex justify-center"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <motion.div
              className="w-1 h-2 bg-devclub-primary rounded-full mt-2"
              animate={{ scaleY: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-primary to-transparent" />
    </section>
  );
}; 