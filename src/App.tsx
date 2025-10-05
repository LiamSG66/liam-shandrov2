import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Academy from './pages/Academy';
import CoachingPage from './pages/Coaching';

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/academy" element={<Academy />} />
          <Route path="/coaching" element={<CoachingPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
