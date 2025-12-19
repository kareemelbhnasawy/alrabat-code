import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Chip from "../Chip";
import DivisionTag from "../DivisionTag";
import { getDivisionName, getDivisionStyle } from "../../utils/divisions";

const ProjectCard = ({ project }) => {
  const divisionName = getDivisionName(project.divisionSlug);
  const divisionStyle = getDivisionStyle(project.divisionSlug);

  return (
    <motion.article
      whileHover={{ y: -6 }}
      className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition"
    >
      <div className="relative h-52 overflow-hidden">
        <img
          src={project.heroImage}
          alt={project.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="space-y-3 p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Chip label={project.category} tone="accent" />
          <DivisionTag division={project.divisionSlug} label={divisionName} />
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          <span>{project.location}</span>
          <span>-</span>
          <span>{project.year}</span>
        </div>
        <h3 className="text-xl font-semibold text-slate-900">
          {project.title}
        </h3>
        <p className="text-sm text-slate-600">{project.summary}</p>
        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
        >
          View project
          <span className="transition group-hover:translate-x-1">-&gt;</span>
        </Link>
      </div>
      <div className={`h-1 w-full ${divisionStyle.bg}`}></div>
    </motion.article>
  );
};

export default ProjectCard;
