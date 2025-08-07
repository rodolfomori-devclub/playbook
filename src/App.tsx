import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { HomePage } from './pages/home/HomePage';
import { PlaybookPage } from './pages/playbook/PlaybookPage';
import { ResultsPage } from './pages/results/ResultsPage';

function AppContent() {
  const navigate = useNavigate();

  const handleStartPlaybook = (playbookId: string) => {
    navigate(`/playbook/${playbookId}`);
  };

  return (
    <div className="min-h-screen bg-dark-primary">
      <Routes>
        <Route 
          path="/" 
          element={<HomePage onStartPlaybook={handleStartPlaybook} />} 
        />
        <Route 
          path="/playbook/:id" 
          element={<PlaybookPage />} 
        />
        <Route 
          path="/results" 
          element={<ResultsPage />} 
        />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
