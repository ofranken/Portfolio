import React from 'react';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from "./components/Navbar";
import SplashPage from "./components/SplashPage";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectSection from "./components/ProjectSection";
import ProjectCards from "./components/ProjectCards";
import PublicationsSection from "./components/PublicationsSection";
import ProfessionalSection from "./components/ProfessionalSection";
import { scrollToSection } from "./utils/scrollToSection";
import ContactMeSection from "./components/ContactMeSection";
import Footer from "./components/Footer";
import ProjectDetailPage from "./components/ProjectDetailPage";

// Main homepage component
function HomePage() {
  const location = useLocation();

  useEffect(() => {
    // Handle scrolling when arriving at the home page with a hash (e.g. "Back to Projects").
    // Positions are measured from the live layout, and re-checked once images have loaded.
    const name = location.hash.replace("#", "");
    if (!name) return;
    const go = () => scrollToSection(name);
    const timer = setTimeout(go, 100);
    window.addEventListener("load", go);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", go);
    };
  }, [location]);

  return (
    <>
      <SplashPage/>
      <AboutSection/>
      <SkillsSection/>
      <ProjectSection/>
      <PublicationsSection/>
      <ProfessionalSection/>
      <ContactMeSection/>
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-purple-900">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/project/:projectId" element={<ProjectDetailPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;