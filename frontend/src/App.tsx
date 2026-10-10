import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AnalyzerApp from './pages/AnalyzerApp';
import HistoryPage from './pages/HistoryPage';
import Chatbot from './components/Chatbot';
import './index.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/analyze" element={<AnalyzerApp />} />
          <Route path="/history" element={<HistoryPage />} />
        </Routes>
        <Chatbot />
      </div>
    </Router>
  );
}

export default App;
