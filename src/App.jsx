import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import RegionsPage from './pages/RegionsPage';
import VehiclesPage from './pages/VehiclesPage';
import DynamicPage from './pages/DynamicPage';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <HelmetProvider>
      <Router>
        <div className="App">
          <ScrollToTop />
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/hakkimizda" element={<AboutPage />} />
            <Route path="/hizmetler" element={<ServicesPage />} />
            <Route path="/bolgeler" element={<RegionsPage />} />
            <Route path="/araclarimiz" element={<VehiclesPage />} />
            {/* Dinamik sayfalar - tüm sitemap URL'lerini yakalar */}
            <Route path="/:slug" element={<DynamicPage />} />
            <Route path="/:category/:slug" element={<DynamicPage />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;
