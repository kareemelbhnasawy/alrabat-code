import { useParams, Link } from "react-router-dom";
import projects from "../data/projects.json";
import divisions from "../data/divisions.json";
import SectionHeader from "../components/SectionHeader";
import Carousel from "../components/Carousel";
import ProjectCard from "../components/cards/ProjectCard";
import Button from "../components/Button";
import DivisionTag from "../components/DivisionTag";

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <div className="section-pad text-center">
        <p>Project not found.</p>
        <Link to="/projects" className="text-primary">
          Back to projects
        </Link>
      </div>
    );
  }

  const division = divisions.find((item) => item.slug === project.divisionSlug);
  const divisionName = division?.name || "Division";
  const related = projects
    .filter((item) => item.divisionSlug === project.divisionSlug)
    .filter((item) => item.slug !== project.slug)
    .slice(0, 3);

  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-slate-950">
        <img
          src={project.heroImage}
          alt={project.title}
          className="absolute inset-0 h-full w-full object-cover opacity-60"
        />
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
            {project.category}
          </p>
          <h1 className="mt-4 text-4xl font-semibold md:text-5xl">{project.title}</h1>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-white/80">
            <DivisionTag
              division={project.divisionSlug}
              label={divisionName}
              className="bg-white/10 text-white"
            />
            <span>{project.location}</span>
            <span>{project.year}</span>
          </div>
          <Button to="/contact" className="mt-8">
            Request Proposal
          </Button>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2">
          <div>
            <SectionHeader
              overline="Overview"
              title="Scope of work"
              subtitle={project.summary}
            />
            <ul className="mt-6 space-y-3 text-sm text-slate-600">
              {project.scope.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-2 h-2 w-2 rounded-full bg-accent"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[32px] border border-slate-200 bg-slate-50 p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
              Challenges & Solutions
            </p>
            <div className="mt-5 space-y-4">
              <div>
                <h4 className="text-sm font-semibold text-slate-900">Challenges</h4>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  {project.challenges.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-slate-900">Solutions</h4>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  {project.solutions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-ice">
        <div className="mx-auto grid max-w-5xl gap-6 px-6 md:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 text-center">
            <p className="text-3xl font-semibold text-primary">{project.metrics.pileCount}</p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              Piles Installed
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 text-center">
            <p className="text-3xl font-semibold text-primary">{project.metrics.maxDepth}</p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              Max Depth
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 text-center">
            <p className="text-3xl font-semibold text-primary">{project.metrics.rigs}</p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              Rigs Deployed
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            overline="Gallery"
            title="Project visuals"
          />
          <div className="mt-8">
            <Carousel>
              {project.gallery.map((image, index) => (
                <div key={image} className="min-w-[280px] md:min-w-[360px]">
                  <div className="overflow-hidden rounded-3xl">
                    <img
                      src={image}
                      alt={`${project.title} ${index + 1}`}
                      className="h-64 w-full object-cover"
                    />
                  </div>
                </div>
              ))}
            </Carousel>
          </div>
        </div>
      </section>

      {related.length ? (
        <section className="section-pad bg-ice">
          <div className="mx-auto max-w-7xl px-6">
            <SectionHeader
              overline="Related Projects"
              title="More work from this division"
            />
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {related.map((item) => (
                <ProjectCard key={item.id} project={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section-pad">
        <div className="mx-auto max-w-6xl rounded-[36px] bg-primary px-8 py-12 text-center text-white">
          <h2 className="text-3xl font-semibold">Ready to discuss your project?</h2>
          <p className="mt-4 text-sm text-white/80">
            Let our specialist teams propose a tailored ground solution.
          </p>
          <Button to="/contact" className="mt-6">
            Request Proposal
          </Button>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;
