import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Chip from "../Chip";

const NewsCard = ({ article }) => {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={article.heroImage}
          alt={article.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4">
          <Chip label={article.category} tone="dark" />
        </div>
      </div>
      <div className="space-y-3 p-6">
        <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          <span>{article.date}</span>
          <span>{article.readingTime}</span>
        </div>
        <h3 className="text-lg font-semibold text-slate-900">
          {article.title}
        </h3>
        <p className="text-sm text-slate-600">{article.excerpt}</p>
        <Link
          to={`/news/${article.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
        >
          Read article
          <span className="transition group-hover:translate-x-1">-&gt;</span>
        </Link>
      </div>
    </motion.article>
  );
};

export default NewsCard;
