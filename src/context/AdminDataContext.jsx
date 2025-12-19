import { createContext, useContext, useMemo, useState } from "react";
import projectsData from "../data/projects.json";
import newsData from "../data/news.json";

const AdminDataContext = createContext(null);

export const AdminDataProvider = ({ children }) => {
  const [projects, setProjects] = useState(projectsData);
  const [news, setNews] = useState(newsData);

  const addProject = (project) => {
    setProjects((prev) => [...prev, project]);
  };

  const updateProject = (id, updates) => {
    setProjects((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  };

  const deleteProject = (id) => {
    setProjects((prev) => prev.filter((item) => item.id !== id));
  };

  const addNews = (article) => {
    setNews((prev) => [...prev, article]);
  };

  const updateNews = (id, updates) => {
    setNews((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  };

  const deleteNews = (id) => {
    setNews((prev) => prev.filter((item) => item.id !== id));
  };

  const value = useMemo(
    () => ({
      projects,
      news,
      addProject,
      updateProject,
      deleteProject,
      addNews,
      updateNews,
      deleteNews,
    }),
    [projects, news]
  );

  return (
    <AdminDataContext.Provider value={value}>
      {children}
    </AdminDataContext.Provider>
  );
};

export const useAdminData = () => {
  const context = useContext(AdminDataContext);
  if (!context) {
    throw new Error("useAdminData must be used within AdminDataProvider");
  }
  return context;
};
