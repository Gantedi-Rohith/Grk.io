import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { portfolioAPI, skillsAPI, experienceAPI, projectsAPI, servicesAPI, educationAPI } from '../services/api';

const PortfolioContext = createContext();

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within PortfolioProvider');
  }
  return context;
};

export const PortfolioProvider = ({ children }) => {
  const [portfolioData, setPortfolioData] = useState({
    personalInfo: {},
    stats: [],
    skills: [],
    experience: [],
    projects: [],
    services: [],
    education: []
  });
  const [loading, setLoading] = useState(true);

  // Fetch all portfolio data
  const fetchPortfolioData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await portfolioAPI.getAll();
      setPortfolioData(response.data);
    } catch (error) {
      console.error('Error fetching portfolio data:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPortfolioData();
  }, [fetchPortfolioData]);

  const updatePersonalInfo = async (newInfo) => {
    try {
      const response = await portfolioAPI.updatePersonalInfo(newInfo);
      setPortfolioData(prev => ({
        ...prev,
        personalInfo: response.data.data
      }));
    } catch (error) {
      console.error('Error updating personal info:', error);
      throw error;
    }
  };

  const updateStats = async (newStats) => {
    try {
      const response = await portfolioAPI.updateStats(newStats);
      setPortfolioData(prev => ({
        ...prev,
        stats: response.data.data
      }));
    } catch (error) {
      console.error('Error updating stats:', error);
      throw error;
    }
  };

  const addSkill = async (skill) => {
    try {
      const response = await skillsAPI.create(skill);
      await fetchPortfolioData(); // Refresh all data
    } catch (error) {
      console.error('Error adding skill:', error);
      throw error;
    }
  };

  const updateSkill = async (name, updatedSkill) => {
    try {
      await skillsAPI.update(name, updatedSkill);
      await fetchPortfolioData();
    } catch (error) {
      console.error('Error updating skill:', error);
      throw error;
    }
  };

  const deleteSkill = async (skillName) => {
    try {
      await skillsAPI.delete(skillName);
      await fetchPortfolioData();
    } catch (error) {
      console.error('Error deleting skill:', error);
      throw error;
    }
  };

  const addExperience = async (exp) => {
    try {
      await experienceAPI.create(exp);
      await fetchPortfolioData();
    } catch (error) {
      console.error('Error adding experience:', error);
      throw error;
    }
  };

  const updateExperience = async (id, updatedExp) => {
    try {
      await experienceAPI.update(id, updatedExp);
      await fetchPortfolioData();
    } catch (error) {
      console.error('Error updating experience:', error);
      throw error;
    }
  };

  const deleteExperience = async (id) => {
    try {
      await experienceAPI.delete(id);
      await fetchPortfolioData();
    } catch (error) {
      console.error('Error deleting experience:', error);
      throw error;
    }
  };

  const addProject = async (project) => {
    try {
      await projectsAPI.create(project);
      await fetchPortfolioData();
    } catch (error) {
      console.error('Error adding project:', error);
      throw error;
    }
  };

  const updateProject = async (id, updatedProject) => {
    try {
      await projectsAPI.update(id, updatedProject);
      await fetchPortfolioData();
    } catch (error) {
      console.error('Error updating project:', error);
      throw error;
    }
  };

  const deleteProject = async (id) => {
    try {
      await projectsAPI.delete(id);
      await fetchPortfolioData();
    } catch (error) {
      console.error('Error deleting project:', error);
      throw error;
    }
  };

  const addService = async (service) => {
    try {
      await servicesAPI.create(service);
      await fetchPortfolioData();
    } catch (error) {
      console.error('Error adding service:', error);
      throw error;
    }
  };

  const updateService = async (id, updatedService) => {
    try {
      await servicesAPI.update(id, updatedService);
      await fetchPortfolioData();
    } catch (error) {
      console.error('Error updating service:', error);
      throw error;
    }
  };

  const deleteService = async (id) => {
    try {
      await servicesAPI.delete(id);
      await fetchPortfolioData();
    } catch (error) {
      console.error('Error deleting service:', error);
      throw error;
    }
  };

  const addEducation = async (edu) => {
    try {
      await educationAPI.create(edu);
      await fetchPortfolioData();
    } catch (error) {
      console.error('Error adding education:', error);
      throw error;
    }
  };

  const updateEducation = async (id, updatedEdu) => {
    try {
      await educationAPI.update(id, updatedEdu);
      await fetchPortfolioData();
    } catch (error) {
      console.error('Error updating education:', error);
      throw error;
    }
  };

  const deleteEducation = async (id) => {
    try {
      await educationAPI.delete(id);
      await fetchPortfolioData();
    } catch (error) {
      console.error('Error deleting education:', error);
      throw error;
    }
  };

  const value = {
    portfolioData,
    loading,
    fetchPortfolioData,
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
