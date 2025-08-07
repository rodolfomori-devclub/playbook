import type { PlaybookInfo } from '../types';

export const reactPlaybooks: PlaybookInfo[] = [
  {
    id: 'medo',
    type: 'react',
    title: 'Combate ao Medo',
    description: 'Protocolo completo para identificar, analisar e neutralizar medos que impedem seu crescimento técnico e profissional.',
    icon: '🎯',
    estimatedTime: '45-60 min',
    color: 'from-red-500 to-pink-500',
    steps: 7
  },
  {
    id: 'inseguranca',
    type: 'react',
    title: 'Transformando Insegurança',
    description: '🚧 Em breve - Estratégias para converter inseguranças em pontos de força e confiança técnica.',
    icon: '🛡️',
    estimatedTime: 'Em breve',
    color: 'from-orange-500 to-red-500',
    steps: 6
  },
  {
    id: 'comparacao',
    type: 'react',
    title: 'Fim da Comparação',
    description: '🚧 Em breve - Como parar de se comparar com outros devs e focar na sua própria jornada de evolução.',
    icon: '⚖️',
    estimatedTime: 'Em breve',
    color: 'from-yellow-500 to-orange-500',
    steps: 5
  },
  {
    id: 'procrastinacao',
    type: 'react',
    title: 'Vencendo a Procrastinação',
    description: '🚧 Em breve - Sistema anti-procrastinação para manter consistência nos estudos e projetos.',
    icon: '⏰',
    estimatedTime: 'Em breve',
    color: 'from-blue-500 to-purple-500',
    steps: 6
  },
  {
    id: 'desanimo',
    type: 'react',
    title: 'Recuperando o Ânimo',
    description: '🚧 Em breve - Protocolo para superar momentos de desânimo e recuperar a motivação para programar.',
    icon: '🚀',
    estimatedTime: 'Em breve',
    color: 'from-purple-500 to-pink-500',
    steps: 5
  },
  {
    id: 'duvida',
    type: 'react',
    title: 'Clareza na Dúvida',
    description: '🚧 Em breve - Como transformar dúvidas paralisantes em ferramentas de aprendizado e crescimento.',
    icon: '🤔',
    estimatedTime: 'Em breve',
    color: 'from-green-500 to-blue-500',
    steps: 5
  }
];

export const actPlaybooks: PlaybookInfo[] = [
  {
    id: 'negociar-salario',
    type: 'act',
    title: 'Negociar Salário (Passo a Passo)',
    description: '🚧 Em breve - Guia completo para negociar aumentos e salários em entrevistas com estratégias comprovadas.',
    icon: '💰',
    estimatedTime: 'Em breve',
    color: 'from-emerald-500 to-green-500',
    steps: 8
  },
  {
    id: 'networking-efetivo',
    type: 'act',
    title: 'Networking Efetivo',
    description: '🚧 Em breve - Como construir uma rede de contatos sólida na área tech que realmente gere oportunidades.',
    icon: '🤝',
    estimatedTime: 'Em breve',
    color: 'from-cyan-500 to-blue-500',
    steps: 7
  },
  {
    id: 'preparar-entrevistas',
    type: 'act',
    title: 'Preparação para Entrevistas',
    description: '🚧 Em breve - Sistema completo para se preparar e dominar entrevistas técnicas e comportamentais.',
    icon: '🎤',
    estimatedTime: 'Em breve',
    color: 'from-indigo-500 to-purple-500',
    steps: 9
  },
  {
    id: 'construir-portfolio',
    type: 'act',
    title: 'Portfólio que Vende',
    description: '🚧 Em breve - Como construir um portfólio que impressiona recrutadores e gera oportunidades de emprego.',
    icon: '🎨',
    estimatedTime: 'Em breve',
    color: 'from-pink-500 to-red-500',
    steps: 7
  }
];

export const allPlaybooks = [...reactPlaybooks, ...actPlaybooks];

export const getPlaybookById = (id: string): PlaybookInfo | undefined => {
  return allPlaybooks.find(playbook => playbook.id === id);
};

export const getPlaybooksByType = (type: 'react' | 'act'): PlaybookInfo[] => {
  return type === 'react' ? reactPlaybooks : actPlaybooks;
}; 