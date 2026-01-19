import React, { useEffect, useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { PortfolioProvider, usePortfolio } from "./context/PortfolioContext";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Education from "./components/Education";
import AdminLogin from "./pages/AdminLogin";
import AdminPanel from "./pages/AdminPanel";
import DynamicBackground from "./components/DynamicBackground";
import EnhancedCursorFollower from "./components/EnhancedCursorFollower";
import { Toaster } from "./components/ui/toaster";

const Home = () => {
  const { portfolioData } = usePortfolio();
  const [config, setConfig] = useState(null);
  
  useEffect(() => {
    // Get config from portfolio data or fetch separately
    if (portfolioData?.config) {
      setConfig(portfolioData.config);
    }
  }, [portfolioData]);

  const visibility = config?.sectionVisibility || {
    about: true,
    skills: true,
    experience: true,
    projects: true,
    services: true,
    education: true,
    contact: true
  };

  const accentColor = config?.theme?.accentColor || 'cyan';

  useEffect(() => {
    const name = portfolioData?.personalInfo?.name || "Portfolio";
    const title = portfolioData?.personalInfo?.title || "Developer";
    document.title = `${name} | ${title}`;
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription && portfolioData?.personalInfo?.bio) {
      metaDescription.setAttribute('content', portfolioData.personalInfo.bio.substring(0, 160));
    }
  }, [portfolioData]);

  // Apply theme accent color via CSS variables
  useEffect(() => {
    const colors = {
      cyan: { primary: '6, 182, 212', secondary: '20, 184, 166' },
      purple: { primary: '168, 85, 247', secondary: '236, 72, 153' },
      green: { primary: '34, 197, 94', secondary: '16, 185, 129' },
      orange: { primary: '249, 115, 22', secondary: '245, 158, 11' },
      blue: { primary: '59, 130, 246', secondary: '99, 102, 241' },
      rose: { primary: '244, 63, 94', secondary: '239, 68, 68' }
    };
    const theme = colors[accentColor] || colors.cyan;
    document.documentElement.style.setProperty('--accent-primary', theme.primary);
    document.documentElement.style.setProperty('--accent-secondary', theme.secondary);
  }, [accentColor]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-black relative">
      <DynamicBackground />
      <EnhancedCursorFollower />
      <div className="relative z-10">
        <Header />
        <Hero />
        {visibility.about && <About />}
        {visibility.skills && <Skills />}
        {visibility.experience && <Experience />}
        {visibility.projects && <Projects />}
        {visibility.services && <Services />}
        {visibility.education && <Education />}
        {visibility.contact && <Contact />}
        <Footer />
      </div>
      <Toaster />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <PortfolioProvider>
        <div className="App">
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/admin-login" element={<AdminLogin />} />
              <Route 
                path="/admin" 
                element={
                  <ProtectedRoute>
                    <AdminPanel />
                  </ProtectedRoute>
                } 
              />
            </Routes>
          </BrowserRouter>
        </div>
      </PortfolioProvider>
    </AuthProvider>
  );
}

export default App;
