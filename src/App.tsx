import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { ProjectItem } from './types/portfolio';
import {
  KineticAuroraBackground,
  ScrollProgressBar,
} from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BlueprintModal } from './components/BlueprintModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { HackathonsPage } from './pages/HackathonsPage';
import { FreelancingPage } from './pages/FreelancingPage';
import { SkillsPage } from './pages/SkillsPage';
import { ContactPage } from './pages/ContactPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
};

const AnimatedRoutes: React.FC<{
  onInspectProject: (project: ProjectItem) => void;
}> = ({ onInspectProject }) => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage onInspectProject={onInspectProject} />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route
          path="/projects"
          element={<ProjectsPage onInspectProject={onInspectProject} />}
        />
        <Route
          path="/hackathons"
          element={<HackathonsPage onInspectProject={onInspectProject} />}
        />
        <Route path="/freelancing" element={<FreelancingPage />} />
        <Route path="/skills" element={<SkillsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<HomePage onInspectProject={onInspectProject} />} />
      </Routes>
    </AnimatePresence>
  );
};

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <ScrollProgressBar />
        <KineticAuroraBackground />
        <div className="relative flex min-h-screen flex-col">
          <Navbar />
          <div className="flex-1">
            <AnimatedRoutes onInspectProject={setSelectedProject} />
          </div>
          <Footer />
        </div>
        <BlueprintModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
