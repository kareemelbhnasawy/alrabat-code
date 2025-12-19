import { useMemo, useState } from "react";
import SectionHeader from "../components/SectionHeader";
import Chip from "../components/Chip";
import DivisionTag, { DivisionDot } from "../components/DivisionTag";
import ProjectCard from "../components/cards/ProjectCard";
import Pagination from "../components/Pagination";
import divisions from "../data/divisions.json";
import projects from "../data/projects.json";
import { sortProjects } from "../utils/data";
import { getDivisionStyle } from "../utils/divisions";

const Projects = () => {
  const [divisionFilter, setDivisionFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("Latest");

  const divisionLabel =
    divisionFilter === "all"
      ? "All Divisions"
      : divisions.find((division) => division.slug === divisionFilter)?.name ||
        divisionFilter;

  const filteredProjects = useMemo(() => {
    let list = [...projects];

    if (divisionFilter !== "all") {
      list = list.filter((project) => project.divisionSlug === divisionFilter);
    }

    if (categoryFilter !== "all") {
      list = list.filter((project) => project.category === categoryFilter);
    }

    if (search.trim()) {
      const query = search.toLowerCase();
      list = list.filter((project) => project.title.toLowerCase().includes(query));
    }

    return sortProjects(list, sort === "A-Z" ? "A-Z" : "Latest");
  }, [divisionFilter, categoryFilter, search, sort]);

  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-primary">
        <div className="absolute inset-0 opacity-30">
          <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=80"
            alt="Projects"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
            Projects
          </p>
          <h1 className="mt-4 text-4xl font-semibold md:text-5xl">
            Proven delivery across major projects.
          </h1>
          <p className="mt-5 max-w-2xl text-base text-white/80">
            Explore signature piling, marine, and infrastructure packages delivered across
            the UAE with precision and trust.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            overline="Filter Projects"
            title="Find the right scope for your needs."
          />

          <div className="mt-8 flex flex-col gap-6 rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setDivisionFilter("all")}
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] ${
                  divisionFilter === "all"
                    ? "bg-primary text-white"
                    : "bg-white text-slate-500"
                }`}
              >
                All Divisions
              </button>
              {divisions.map((division) => {
                const active = divisionFilter === division.slug;
                const style = getDivisionStyle(division.slug);

                return (
                  <button
                    key={division.slug}
                    type="button"
                    onClick={() => setDivisionFilter(division.slug)}
                    className={`flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition ${
                      active
                        ? `${style.border} bg-white text-primary`
                        : "border-slate-200 bg-white text-slate-500"
                    }`}
                  >
                    <DivisionDot division={division.slug} />
                    {division.name}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Category
                </span>
                {["Major Projects", "Projects"].map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() =>
                      setCategoryFilter((prev) =>
                        prev === category ? "all" : category
                      )
                    }
                    className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] ${
                      categoryFilter === category
                        ? "border-accent bg-accentSoft text-accent"
                        : "border-transparent bg-white text-slate-500"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
              <div className="flex flex-1 flex-wrap items-center gap-4">
                <input
                  type="text"
                  placeholder="Search projects"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className="input-base max-w-xs"
                />
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  className="input-base max-w-[180px]"
                >
                  <option>Latest</option>
                  <option>A-Z</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            <span>Active Filters:</span>
            {divisionFilter === "all" ? (
              <Chip label={divisionLabel} />
            ) : (
              <DivisionTag division={divisionFilter} label={divisionLabel} />
            )}
            <Chip label={categoryFilter === "all" ? "All Categories" : categoryFilter} />
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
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

export default Projects;
