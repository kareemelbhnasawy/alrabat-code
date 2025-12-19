import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { DivisionDot } from "../DivisionTag";
import { getDivisionStyle } from "../../utils/divisions";

const DivisionCard = ({ division }) => {
  const divisionStyle = getDivisionStyle(division.slug);

  return (
    <motion.article
      whileHover={{ y: -6 }}
      className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
    >
      <div className="relative h-44 overflow-hidden">
        <img
          src={division.heroImage}
          alt={division.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent"></div>
        <h3 className="absolute bottom-4 left-4 text-lg font-semibold text-white">
          {division.name}
        </h3>
      </div>
      <div className="space-y-4 p-6">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          <DivisionDot division={division.slug} />
          Division
        </div>
        <p className="text-sm text-slate-600">{division.summary}</p>
        <Link
          to={`/divisions/${division.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
        >
          Explore division
          <span className="transition group-hover:translate-x-1">-&gt;</span>
        </Link>
      </div>
      <div className={`h-1 w-full ${divisionStyle.bg}`}></div>
    </motion.article>
  );
};

export default DivisionCard;
