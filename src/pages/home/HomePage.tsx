import { HeroSection } from '../../components/layout/HeroSection';
import { PlaybooksSection } from '../../components/layout/PlaybooksSection';

interface HomePageProps {
  onStartPlaybook: (playbookId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onStartPlaybook }) => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <PlaybooksSection onStartPlaybook={onStartPlaybook} />
    </div>
  );
}; 