import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppLayout from '@/components/layout/AppLayout';
import HomePage from '@/pages/HomePage';
import MapPage from '@/pages/MapPage';
import SceneDetailPage from '@/pages/SceneDetailPage';
import AITaskPage from '@/pages/AITaskPage';
import WorkbenchPage from '@/pages/WorkbenchPage';
import AnalysisPage from '@/pages/AnalysisPage';
import ProposalCenterPage from '@/pages/ProposalCenterPage';
import ProposalEditPage from '@/pages/ProposalEditPage';
import TeacherReviewPage from '@/pages/TeacherReviewPage';
import CouncilPage from '@/pages/CouncilPage';
import TrackingPage from '@/pages/TrackingPage';
import PortfolioPage from '@/pages/PortfolioPage';
import CurriculumPage from '@/pages/CurriculumPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/explore/map" element={<MapPage />} />
          <Route path="/explore/scene/:sceneId" element={<SceneDetailPage />} />
          <Route path="/explore/ai-task" element={<AITaskPage />} />
          <Route path="/explore/workbench" element={<WorkbenchPage />} />
          <Route path="/explore/analysis" element={<AnalysisPage />} />
          <Route path="/proposal/center" element={<ProposalCenterPage />} />
          <Route path="/proposal/edit" element={<ProposalEditPage />} />
          <Route path="/proposal/edit/:proposalId" element={<ProposalEditPage />} />
          <Route path="/proposal/review" element={<TeacherReviewPage />} />
          <Route path="/proposal/council" element={<CouncilPage />} />
          <Route path="/proposal/tracking" element={<TrackingPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/curriculum" element={<CurriculumPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
