import React, { useState, useEffect, lazy, Suspense } from 'react';
import { CMSProvider, useCMS } from './context/CMSContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

// Public Pages
import { HomePage } from './pages/HomePage';
const AboutPage = lazy(() => import('./pages/AboutPage').then(module => ({ default: module.AboutPage })));
const ExperiencePage = lazy(() => import('./pages/ExperiencePage').then(module => ({ default: module.ExperiencePage })));
const GlobalRepPage = lazy(() => import('./pages/GlobalRepPage').then(module => ({ default: module.GlobalRepPage })));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage').then(module => ({ default: module.ProjectsPage })));
const AwardsPage = lazy(() => import('./pages/AwardsPage').then(module => ({ default: module.AwardsPage })));
const EducationPage = lazy(() => import('./pages/EducationPage').then(module => ({ default: module.EducationPage })));
const LeadershipPage = lazy(() => import('./pages/LeadershipPage').then(module => ({ default: module.LeadershipPage })));
const MediaPage = lazy(() => import('./pages/MediaPage').then(module => ({ default: module.MediaPage })));
const GalleryPage = lazy(() => import('./pages/GalleryPage').then(module => ({ default: module.GalleryPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then(module => ({ default: module.ContactPage })));

// Admin CMS Studio
const AdminAccess = lazy(() => import('./pages/admin/AdminAccess').then(module => ({ default: module.AdminAccess })));

import { pageMetadata } from './pageMetadata';
import { projectMetadata, projectPath } from './projectRoutes';

const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage').then(module => ({ default: module.ProjectDetailPage })));

const readPath = () => window.location.pathname.replace(/\/+$/, '') || '/';

export const AppContent: React.FC = () => {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return readPath();
  });

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(readPath());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.getElementById('main-content')?.focus({ preventScroll: true });
  };

  const { projects, settings, contentLoading } = useCMS();
  const project = currentPath.startsWith('/projects/')
    ? projects.find(candidate => projectPath(candidate) === currentPath)
    : undefined;

  useEffect(() => {
    const [pageTitle, pageDescription] = (project ? projectMetadata(project) : pageMetadata[currentPath]) ?? pageMetadata['/404'];
    const title = currentPath === '/' ? settings.metaTitle || settings.siteName || pageTitle : pageTitle;
    const description = currentPath === '/' ? settings.metaDescription || pageDescription : pageDescription;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [currentPath, project, settings]);

  const renderRoute = () => {
    // Admin CMS Route
    if (currentPath === '/admin') {
      return <AdminAccess navigate={navigate} />;
    }

    if (project) return <ProjectDetailPage project={project} />;
    if (contentLoading && currentPath.startsWith('/projects/')) return <p role="status" className="p-8">Loading project…</p>;

    switch (currentPath) {
      case '/':
        return <HomePage navigate={navigate} />;
      case '/about':
        return <AboutPage />;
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
        return (
          <section className="mx-auto max-w-site px-6 py-24">
            <h1 className="font-serif text-5xl text-forest-900">Page not found</h1>
            <p className="mt-4 text-charcoal-700">The page you requested may have moved.</p>
            <a className="mt-6 inline-block font-semibold text-forest-800 underline" href={currentPath.startsWith('/projects/') ? '/projects' : '/'}>
              {currentPath.startsWith('/projects/') ? 'Back to all projects' : 'Back to the homepage'}
            </a>
          </section>
        );
    }
  };

  const isAdmin = currentPath === '/admin';

  return (
    <div className="min-h-screen flex flex-col font-sans text-charcoal-800 bg-ivory-200">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
      {!isAdmin && <Navbar currentPath={currentPath} navigate={navigate} />}
      
      <main id="main-content" tabIndex={-1} className="flex-1">
        <Suspense fallback={<p role="status" className="p-8">Loading page…</p>}>
          {renderRoute()}
        </Suspense>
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
