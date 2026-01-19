import React, { createContext, useContext, useState, useEffect } from 'react';
import initialData from '../data/portfolioData.json';

const PortfolioContext = createContext();

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within PortfolioProvider');
  }
  return context;
};

export const PortfolioProvider = ({ children }) => {
  const [portfolioData, setPortfolioData] = useState(() => {
    // Try to load from localStorage first
    const savedData = localStorage.getItem('portfolioData');
    return savedData ? JSON.parse(savedData) : initialData;
  });

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem('portfolioData', JSON.stringify(portfolioData));
  }, [portfolioData]);

  const updatePersonalInfo = (newInfo) => {
    setPortfolioData(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, ...newInfo }
    }));
  };

  const updateStats = (newStats) => {
    setPortfolioData(prev => ({
      ...prev,
      stats: newStats
    }));
  };

  const addSkill = (skill) => {
    setPortfolioData(prev => ({
      ...prev,
      skills: [...prev.skills, { ...skill, id: Date.now() }]
    }));
  };

  const updateSkill = (id, updatedSkill) => {
    setPortfolioData(prev => ({
      ...prev,
      skills: prev.skills.map(skill => 
        skill.name === id ? { ...skill, ...updatedSkill } : skill
      )
    }));
  };

  const deleteSkill = (skillName) => {
    setPortfolioData(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill.name !== skillName)
    }));
  };

  const addExperience = (exp) => {
    setPortfolioData(prev => ({
      ...prev,
      experience: [...prev.experience, { ...exp, id: Date.now() }]
    }));
  };

  const updateExperience = (id, updatedExp) => {
    setPortfolioData(prev => ({
      ...prev,
      experience: prev.experience.map(exp => 
        exp.id === id ? { ...exp, ...updatedExp } : exp
      )
    }));
  };

  const deleteExperience = (id) => {
    setPortfolioData(prev => ({
      ...prev,
      experience: prev.experience.filter(exp => exp.id !== id)
    }));
  };

  const addProject = (project) => {
    setPortfolioData(prev => ({
      ...prev,
      projects: [...prev.projects, { ...project, id: Date.now() }]
    }));
  };

  const updateProject = (id, updatedProject) => {
    setPortfolioData(prev => ({
      ...prev,
      projects: prev.projects.map(proj => 
        proj.id === id ? { ...proj, ...updatedProject } : proj
      )
    }));
  };

  const deleteProject = (id) => {
    setPortfolioData(prev => ({
      ...prev,
      projects: prev.projects.filter(proj => proj.id !== id)
    }));
  };

  const addService = (service) => {
    setPortfolioData(prev => ({
      ...prev,
      services: [...prev.services, { ...service, id: Date.now() }]
    }));
  };

  const updateService = (id, updatedService) => {
    setPortfolioData(prev => ({
      ...prev,
      services: prev.services.map(serv => 
        serv.id === id ? { ...serv, ...updatedService } : serv
      )
    }));
  };

  const deleteService = (id) => {
    setPortfolioData(prev => ({
      ...prev,
      services: prev.services.filter(serv => serv.id !== id)
    }));
  };

  const addEducation = (edu) => {
    setPortfolioData(prev => ({
      ...prev,
      education: [...prev.education, { ...edu, id: Date.now() }]
    }));
  };

  const updateEducation = (id, updatedEdu) => {
    setPortfolioData(prev => ({
      ...prev,
      education: prev.education.map(edu => 
        edu.id === id ? { ...edu, ...updatedEdu } : edu
      )
    }));
  };

  const deleteEducation = (id) => {
    setPortfolioData(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
  };

  const value = {
    portfolioData,
    updatePersonalInfo,
    updateStats,
    addSkill,
    updateSkill,
    deleteSkill,
    addExperience,
    updateExperience,
    deleteExperience,
    addProject,
    updateProject,
    deleteProject,
    addService,
    updateService,
    deleteService,
    addEducation,
    updateEducation,
    deleteEducation
  };

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
};
