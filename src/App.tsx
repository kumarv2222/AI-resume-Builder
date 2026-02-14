import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { BuildLayout } from './layouts/BuildLayout';
import { MainLayout } from './layouts/MainLayout';
import { StepPage } from './pages/StepPage';
import { ProofPage } from './pages/ProofPage';
import { HomePage } from './pages/HomePage';
import { BuilderPage } from './pages/BuilderPage';
import { PreviewPage } from './pages/PreviewPage';
import { ProofPlaceholder } from './pages/ProofPlaceholder';
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="builder" element={<BuilderPage />} />
          <Route path="preview" element={<PreviewPage />} />
          <Route path="proof" element={<ProofPlaceholder />} />
        </Route>

        {/* Build Track Routes (Project Setup) */}
        <Route path="/rb" element={<BuildLayout />}>
          <Route index element={<Navigate to="/rb/01-problem" replace />} />
          <Route path="01-problem" element={<StepPage step={1} title="Define the Problem" />} />
          <Route path="02-market" element={<StepPage step={2} title="Market Analysis" />} />
          <Route path="03-architecture" element={<StepPage step={3} title="System Architecture" />} />
          <Route path="04-hld" element={<StepPage step={4} title="High-Level Design" />} />
          <Route path="05-lld" element={<StepPage step={5} title="Low-Level Design" />} />
          <Route path="06-build" element={<StepPage step={6} title="Core Build" />} />
          <Route path="07-test" element={<StepPage step={7} title="Testing & QA" />} />
          <Route path="08-ship" element={<StepPage step={8} title="Deployment" />} />
          <Route path="proof" element={<ProofPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
