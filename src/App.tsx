import React, { Suspense, lazy, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Header/Header';
import Seo from './components/Seo';
import Footer from './components/Footer/Footer';
import { Chatbot } from './components/Chatbot';
import CookieConsent from './components/ui/cookie-consent';
import Preloader from './components/ui/preloader';
import PageTransition from './components/ui/page-transition';
import { initAnalytics, trackEvent, trackPageview } from './utils/analytics';
import './styles/globals.css';
import { getRouterBasename } from './utils/routerBasename';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Blog = lazy(() => import('./pages/Blog'));
const Careers = lazy(() => import('./pages/Careers'));
const Contact = lazy(() => import('./pages/Contact'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsOfService = lazy(() => import('./pages/TermsOfService'));
const CookiePolicy = lazy(() => import('./pages/CookiePolicy'));
const Security = lazy(() => import('./pages/Security'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const BlogArticle = lazy(() => import('./pages/BlogArticle'));
const Pricing = lazy(() => import('./pages/Pricing'));
const Work = lazy(() => import('./pages/Work'));
const CaseStudy = lazy(() => import('./pages/CaseStudy'));
const Showcase = lazy(() => import('./pages/Showcase'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Landing = lazy(() => import('./pages/Landing'));

function AnalyticsTracker() {
  const { pathname, hash } = useLocation();
  const lastPath = useRef<string | null>(null);
  useEffect(() => {
    initAnalytics();
    if (lastPath.current !== pathname) {
      lastPath.current = pathname;
      trackPageview(pathname);
    }
    if (hash) {
      let tries = 0;
      const t = window.setInterval(() => {
        tries += 1;
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'auto' });
          window.clearInterval(t);
        } else if (tries > 20) {
          window.clearInterval(t);
        }
      }, 250);
      return () => window.clearInterval(t);
    }
  }, [pathname, hash]);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a');
      if (!a) return;
      const href = a.getAttribute('href') || '';
      if (href.includes('calendly.com')) trackEvent('booking_click', { href });
      else if (href.startsWith('/contact') || href.includes('/contact?')) trackEvent('cta_click', { href });
      else if (href.includes('wa.me')) trackEvent('cta_click', { href: 'whatsapp' });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  return null;
}

function App() {
  return (
    <ThemeProvider>
      <Router basename={getRouterBasename()}>
        <div className="min-h-screen bg-paper text-ink font-body transition-colors duration-300">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:font-kicker focus:text-[12px] focus:uppercase focus:tracking-[0.14em] focus:text-paper"
          >
            Skip to content
          </a>
          <Seo />
          <AnalyticsTracker />
          <Preloader />
          <PageTransition />
          <Header />
          <main id="main-content" className="pt-16">
            <Suspense fallback={<div className="min-h-[60vh] bg-paper" aria-busy="true" />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/services/:slug" element={<ServiceDetail />} />
                <Route path="/work" element={<Work />} />
                <Route path="/portfolio" element={<Work />} />
                <Route path="/work/:slug" element={<CaseStudy />} />
                <Route path="/showcase" element={<Showcase />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<BlogArticle />} />
                <Route path="/industries/:slug" element={<Landing kind="industry" />} />
                <Route path="/compare/:slug" element={<Landing kind="compare" />} />
                <Route path="/careers" element={<Careers />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/privacy" element={<PrivacyPolicy />} />
                <Route path="/terms" element={<TermsOfService />} />
                <Route path="/cookies" element={<CookiePolicy />} />
                <Route path="/security" element={<Security />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <Chatbot />
          <CookieConsent />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
