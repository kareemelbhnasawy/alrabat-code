import divisions from "../data/divisions.json";

export const divisionStyles = {
  foundations: {
    border: "border-division-foundations",
    bg: "bg-division-foundations",
    text: "text-division-foundations",
  },
  "ground-improvement": {
    border: "border-division-ground",
    bg: "bg-division-ground",
    text: "text-division-ground",
  },
  infrastructure: {
    border: "border-division-infrastructure",
    bg: "bg-division-infrastructure",
    text: "text-division-infrastructure",
  },
  marine: {
    border: "border-division-marine",
    bg: "bg-division-marine",
    text: "text-division-marine",
  },
  equipment: {
    border: "border-division-equipment",
    bg: "bg-division-equipment",
    text: "text-division-equipment",
  },
  consulting: {
    border: "border-division-consulting",
    bg: "bg-division-consulting",
    text: "text-division-consulting",
  },
  default: {
    border: "border-slate-200",
    bg: "bg-slate-200",
    text: "text-slate-500",
  },
};

const divisionMap = divisions.reduce((acc, division) => {
  acc[division.slug] = division;
  return acc;
}, {});

export const getDivisionStyle = (slug) =>
  divisionStyles[slug] || divisionStyles.default;

export const getDivisionName = (slug) => divisionMap[slug]?.name || slug;
