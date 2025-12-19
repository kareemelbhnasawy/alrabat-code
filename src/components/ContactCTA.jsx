import Button from "./Button";

const ContactCTA = ({ title, description }) => {
  return (
    <section className="section-pad">
      <div className="mx-auto max-w-6xl rounded-[36px] bg-primary px-8 py-12 text-white md:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
              Let us collaborate
            </p>
            <h2 className="mt-3 text-3xl font-semibold">{title}</h2>
            <p className="mt-3 text-sm text-white/80 max-w-2xl">{description}</p>
          </div>
          <Button to="/contact" variant="outline" className="border-white/40 text-white">
            Request Proposal
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
