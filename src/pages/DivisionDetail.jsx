import { useParams, Link } from "react-router-dom";
import divisions from "../data/divisions.json";
import projects from "../data/projects.json";
import SectionHeader from "../components/SectionHeader";
import Carousel from "../components/Carousel";
import ProjectCard from "../components/cards/ProjectCard";
import Button from "../components/Button";
import ContactCTA from "../components/ContactCTA";

const DivisionDetail = () => {
  const { slug } = useParams();
  const division = divisions.find((item) => item.slug === slug);

  if (!division) {
    return (
      <div className="section-pad text-center">
        <p>Division not found.</p>
        <Link to="/divisions" className="text-primary">
          Back to divisions
        </Link>
      </div>
    );
  }

  const relatedProjects = projects.filter((project) =>
    division.relatedProjectSlugs.includes(project.slug)
  );

  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-slate-950">
        <img
          src={division.heroImage}
          alt={division.name}
          className="absolute inset-0 h-full w-full object-cover opacity-60"
        />
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
            Division
          </p>
          <h1 className="mt-4 text-4xl font-semibold md:text-5xl">{division.name}</h1>
          <p className="mt-5 max-w-2xl text-base text-white/80">{division.summary}</p>
          <Button to="/contact" className="mt-8">
            Discuss this scope
          </Button>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-2">
          <div>
            <SectionHeader
              overline="Capabilities"
              title="Technical capabilities"
              subtitle="Our specialist teams apply proven methods alongside rigorous QA to deliver certainty."
            />
            <ul className="mt-6 space-y-3 text-sm text-slate-600">
              {division.capabilities.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-2 h-2 w-2 rounded-full bg-accent"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[32px] border border-slate-200 bg-slate-50 p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
              Key Services
            </p>
            <div className="mt-6 grid gap-4">
              {division.keyServices.map((service) => (
                <div
                  key={service}
                  className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-600"
                >
                  {service}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-ice">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            overline="Related Projects"
            title="Recent delivery in this division"
          />
          <div className="mt-10">
            <Carousel>
              {relatedProjects.map((project) => (
                <div key={project.id} className="min-w-[280px] md:min-w-[340px]">
                  <ProjectCard project={project} />
                </div>
              ))}
            </Carousel>
          </div>
        </div>
      </section>

      <ContactCTA
        title="Need tailored ground solutions?"
        description="Our division teams can scope, plan, and execute integrated ground packages for complex sites."
      />
    </div>
  );
};

export default DivisionDetail;
