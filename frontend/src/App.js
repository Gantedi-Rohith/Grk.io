import React, { useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { PortfolioProvider } from "./context/PortfolioContext";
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
import AdminLogin from "./pages/AdminLogin";
import AdminPanel from "./pages/AdminPanel";
import DynamicBackground from "./components/DynamicBackground";
import EnhancedCursorFollower from "./components/EnhancedCursorFollower";
import { Toaster } from "./components/ui/toaster";

const Home = () => {
  useEffect(() => {
    // Set document title and meta tags for SEO
    document.title = "Rohith Gantedi | UI/UX Designer & Full Stack Developer";
    
    // Meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Rohith Gantedi - Experienced Full Stack Developer and UI/UX Designer specializing in web and mobile application development with expertise in Angular, React, Ionic, and modern web technologies.');
    }
    
    // Meta keywords
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'Full Stack Developer, UI/UX Designer, Web Developer, Mobile App Developer, Angular, React, Ionic, TypeScript, JavaScript, Hyderabad');
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-black relative">
      <DynamicBackground />
      <EnhancedCursorFollower />
      <div className="relative z-10">
        <Header />
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Services />
        <Contact />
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
