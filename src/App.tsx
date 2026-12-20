import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Header/Header';
import Seo from './components/Seo';
import Footer from './components/Footer/Footer';
import { Chatbot } from './components/Chatbot';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Blog from './pages/Blog';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import CookiePolicy from './pages/CookiePolicy';
import Security from './pages/Security';
import ServiceDetail from './pages/ServiceDetail';
import BlogArticle from './pages/BlogArticle';
import Pricing from './pages/Pricing';
import Work from './pages/Work';
import Showcase from './pages/Showcase';
import NotFound from './pages/NotFound';
import Preloader from './components/ui/preloader';
import PageTransition from './components/ui/page-transition';
import './styles/globals.css';
import { getRouterBasename } from './utils/routerBasename';

function App() {
  return (
    <ThemeProvider>
      <Router basename={getRouterBasename()}>
        <div className="min-h-screen bg-paper text-ink font-body transition-colors duration-300">
          <Seo />
          <Preloader />
          <PageTransition />
          <Header />
          <main className="pt-16">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:slug" element={<ServiceDetail />} />
              <Route path="/work" element={<Work />} />
              <Route path="/portfolio" element={<Work />} />
              <Route path="/showcase" element={<Showcase />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogArticle />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsOfService />} />
              <Route path="/cookies" element={<CookiePolicy />} />
              <Route path="/security" element={<Security />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
          <Chatbot />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;