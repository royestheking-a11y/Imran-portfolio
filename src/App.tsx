import React, { useState, useEffect } from 'react';
import { CMSProvider } from './context/CMSContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

// Public Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { GlobalRepPage } from './pages/GlobalRepPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { AwardsPage } from './pages/AwardsPage';
import { EducationPage } from './pages/EducationPage';
import { LeadershipPage } from './pages/LeadershipPage';
import { MediaPage } from './pages/MediaPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';

// Admin CMS Studio
import { AdminDashboard } from './pages/admin/AdminDashboard';

export const AppContent: React.FC = () => {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderRoute = () => {
    // Admin CMS Route
    if (currentPath.startsWith('/admin')) {
      return <AdminDashboard navigate={navigate} />;
    }

    switch (currentPath) {
      case '/':
        return <HomePage navigate={navigate} />;
      case '/about':
        return <AboutPage navigate={navigate} />;
      case '/experience':
        return <ExperiencePage />;
      case '/global-representation':
        return <GlobalRepPage />;
      case '/projects':
        return <ProjectsPage />;
      case '/awards-fellowships':
        return <AwardsPage />;
      case '/education-training':
        return <EducationPage />;
      case '/leadership-volunteering':
        return <LeadershipPage />;
      case '/media-publications':
        return <MediaPage />;
      case '/gallery':
        return <GalleryPage />;
      case '/contact':
        return <ContactPage />;
      default:
        // Graceful fallback for any sub-route to relevant section or home
        if (currentPath.startsWith('/experience/')) return <ExperiencePage />;
        if (currentPath.startsWith('/global-representation/')) return <GlobalRepPage />;
        if (currentPath.startsWith('/projects/')) return <ProjectsPage />;
        if (currentPath.startsWith('/awards/')) return <AwardsPage />;
        return <HomePage navigate={navigate} />;
    }
  };

  const isAdmin = currentPath.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col font-sans text-charcoal-800 bg-ivory-200">
      {!isAdmin && <Navbar currentPath={currentPath} navigate={navigate} />}
      
      <main className="flex-1">
        {renderRoute()}
      </main>

      {!isAdmin && <Footer navigate={navigate} />}
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <CMSProvider>
      <AppContent />
    </CMSProvider>
  );
};

export default App;
