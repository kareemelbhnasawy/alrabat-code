import { useMemo, useState } from "react";
import SectionHeader from "../components/SectionHeader";
import NewsCard from "../components/cards/NewsCard";
import Pagination from "../components/Pagination";
import news from "../data/news.json";

const News = () => {
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");

  const categories = ["all", ...new Set(news.map((item) => item.category))];

  const filtered = useMemo(() => {
    let list = [...news];
    if (category !== "all") {
      list = list.filter((item) => item.category === category);
    }
    if (search.trim()) {
      const query = search.toLowerCase();
      list = list.filter((item) => item.title.toLowerCase().includes(query));
    }
    return list;
  }, [category, search]);

  const featured = news[0];
  const secondary = filtered.filter((item) => item.id !== featured.id);

  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-slate-950">
        <img
          src={featured.heroImage}
          alt={featured.title}
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
            Featured Article
          </p>
          <h1 className="mt-4 text-4xl font-semibold md:text-5xl">
            {featured.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base text-white/80">
            {featured.excerpt}
          </p>
          <div className="mt-6 text-sm text-white/70">
            {featured.date} - {featured.readingTime}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            overline="News"
            title="Latest updates from our divisions."
          />

          <div className="mt-8 flex flex-wrap gap-3">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] ${
                  category === item
                    ? "bg-primary text-white"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {item}
              </button>
            ))}
            <input
              type="text"
              placeholder="Search news"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="input-base max-w-xs"
            />
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {secondary.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>

          <div className="mt-10">
            <Pagination />
          </div>
        </div>
      </section>
    </div>
  );
};

export default News;
