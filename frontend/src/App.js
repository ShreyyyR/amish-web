import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';
import './App.css';

const HomePage = lazy(() => import('./pages/HomePage'));
const WorkPage = lazy(() => import('./pages/WorkPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const OngoingProjectsPage = lazy(() => import('./pages/OngoingProjectsPage'));
const CompletedProjectsPage = lazy(() => import('./pages/CompletedProjectsPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const AboutUsPage = lazy(() => import('./pages/AboutUsPage'));
const CareersPage = lazy(() => import('./pages/CareersPage'));
// const BlogPage = lazy(() => import('./pages/BlogPage'));
const PageNotFound = lazy(() => import('./pages/PageNotFound'));

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <ErrorBoundary>
            <Suspense fallback={<div>Loading...</div>}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutUsPage />} />
                <Route path="/work" element={<WorkPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/ongoing-projects" element={<OngoingProjectsPage />} />
                <Route path="/completed-projects" element={<CompletedProjectsPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/careers" element={<CareersPage />} />
                {/* <Route path="/blog" element={<BlogPage />} /> */}
                {/* Catch-all route for frontend routes only - API routes are handled by backend */}
                <Route path="*" element={<PageNotFound />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
