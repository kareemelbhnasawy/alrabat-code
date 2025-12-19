import SectionHeader from "../components/SectionHeader";
import DivisionCard from "../components/cards/DivisionCard";
import CollageBand from "../components/CollageBand";
import divisions from "../data/divisions.json";

const Divisions = () => {
  const collageTiles = divisions.slice(0, 3).map((division) => ({
    label: division.name,
    image: division.heroImage,
  }));

  const collagePillars = divisions.slice(3, 6).map((division) => ({
    overline: "Division",
    title: division.name,
    description: division.summary,
    tone: "primary",
    cta: `/divisions/${division.slug}`,
  }));

  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-primary">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80"
            alt="Divisions"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
            Our Divisions
          </p>
          <h1 className="mt-5 text-4xl font-semibold md:text-5xl">
            Integrated ground solutions across six specialist divisions.
          </h1>
          <p className="mt-6 max-w-2xl text-base text-white/80">
            We deliver turnkey solutions across site preparation, soil improvement, piling,
            and infrastructure development, supported by consulting and equipment expertise.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            overline="Divisions"
            title="Specialist teams, unified delivery."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {divisions.map((division) => (
              <DivisionCard key={division.id} division={division} />
            ))}
          </div>
        </div>
      </section>

      <CollageBand tiles={collageTiles} pillars={collagePillars} />
    </div>
  );
};

export default Divisions;
