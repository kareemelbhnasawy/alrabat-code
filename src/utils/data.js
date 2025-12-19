import divisions from "../data/divisions.json";
import projects from "../data/projects.json";
import news from "../data/news.json";

export const getDivisionBySlug = (slug) =>
  divisions.find((item) => item.slug === slug);

export const getProjectBySlug = (slug) =>
  projects.find((item) => item.slug === slug);

export const getNewsBySlug = (slug) => news.find((item) => item.slug === slug);

export const sortProjects = (list, sort) => {
  if (sort === "A-Z") {
    return [...list].sort((a, b) => a.title.localeCompare(b.title));
  }
  return [...list].sort((a, b) => b.year - a.year);
};
