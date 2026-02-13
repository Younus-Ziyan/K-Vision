import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop'; 
import Navigation from './components/Navigation';
import LandingPage from './pages/LandingPage';
import ResearchPage from './pages/ResearchPage';
import InsightMakerPage from './pages/InsightMakerPage';
import ModelsPage from './pages/ModelsPage';
import ComparisonPage from './pages/ComparisonPage'; // The new addition
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      {/* ScrollToTop ensures the user starts at the top of the screen on page change */}
      <ScrollToTop /> 
      
      <div className="min-h-screen bg-black text-white font-inter">
        <Navigation />
        
        <main>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/research" element={<ResearchPage />} />
            <Route path="/simulation" element={<InsightMakerPage />} />
            <Route path="/models" element={<ModelsPage />} />
            <Route path="/comparison" element={<ComparisonPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;