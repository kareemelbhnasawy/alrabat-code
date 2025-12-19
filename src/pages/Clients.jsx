import SectionHeader from "../components/SectionHeader";
import ClientCategoryCard from "../components/cards/ClientCategoryCard";
import Button from "../components/Button";
import clients from "../data/clients.json";

const Clients = () => {
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-primary">
        <div className="absolute inset-0 opacity-30">
          <img
            src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80"
            alt="Clients"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
            Clients
          </p>
          <h1 className="mt-4 text-4xl font-semibold md:text-5xl">
            Trusted by leading developers, contractors, and consultants.
          </h1>
          <p className="mt-5 max-w-2xl text-base text-white/80">
            We partner closely with stakeholders to de-risk ground solutions and accelerate
            delivery across major construction programs.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            overline="Client Categories"
            title="Understanding the needs of every stakeholder."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {clients.categories.map((category) => (
              <ClientCategoryCard key={category.name} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-ice">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <SectionHeader
            overline="Partner with ALRABAT SE"
            title="Explore our project portfolio."
            subtitle="See how our specialist teams deliver piling and ground solutions across the UAE."
            align="center"
          />
          <div className="mt-8">
            <Button to="/projects">View Projects</Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Clients;
