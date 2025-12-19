import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";
import Accordion from "../components/Accordion";

const About = () => {
  const cards = [
    {
      title: "Mission",
      description:
        "Deliver fully tailored integrated ground solutions with the highest quality and exceptional customer satisfaction.",
    },
    {
      title: "Vision",
      description:
        "Lead the region in ground solutions by integrating cutting-edge technologies, attention to detail, and a legacy of trust.",
    },
    {
      title: "Values",
      description: "Safety, quality, and innovative solutions guide every project we deliver.",
    },
  ];

  const timeline = [
    {
      year: "1980",
      event:
        "Rabat Business Group founded in Egypt, focusing on real estate, contracting, property management, and architectural design.",
    },
    {
      year: "2007",
      event: "ALRABAT SE established in Dubai, UAE to specialize in piling and foundations.",
    },
    {
      year: "Today",
      event:
        "Six divisions delivering integrated ground solutions and turnkey enabling works across the UAE.",
    },
  ];

  const team = [
    {
      name: "Aman Lashin",
      role: "Co-Founder & Managing Director of Rabat Foundation",
    },
    {
      name: "Mohamed Ahmed Ghalwash",
      role: "Co-Founder & Chairman of Alrabat Business Group",
    },
    { name: "Ibrahim Ghalwash", role: "Board Member" },
    { name: "Hussein Ghalwash", role: "Board Member" },
  ];

  const faqs = [
    {
      title: "What makes ALRABAT SE different?",
      content:
        "We blend specialist engineering with integrated delivery. Our teams bring the agility of a boutique specialist with the scale of a diversified business group.",
    },
    {
      title: "Do you support design-assist or early contractor involvement?",
      content:
        "Yes. We provide design review, value engineering, and early planning to optimize scope, schedule, and risk.",
    },
    {
      title: "How do you ensure safety and quality?",
      content:
        "Safety and quality are core values. We follow rigorous QA protocols, continuous training, and real-time monitoring across every project.",
    },
  ];

  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80"
            alt="About Alrabat"
            className="h-full w-full object-cover opacity-60"
          />
        </div>
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
            About Us
          </p>
          <h1 className="mt-5 text-4xl font-semibold md:text-5xl">
            Specialized engineering with unity at the core.
          </h1>
          <p className="mt-6 max-w-2xl text-base text-white/80">
            ALRABAT means unity and integration. We combine the strength of Rabat Business
            Group with a focused mission to deliver world-class piling, ground improvement,
            and infrastructure solutions across the UAE.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-3">
          {cards.map((card, index) => (
            <Reveal key={card.title} delay={index * 0.1}>
              <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                <h3 className="text-xl font-semibold text-slate-900">{card.title}</h3>
                <p className="mt-4 text-sm text-slate-600">{card.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-pad bg-ice">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            overline="Our Story"
            title="A legacy rooted in trust and technical excellence."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {timeline.map((item) => (
              <div
                key={item.year}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
                  {item.year}
                </p>
                <p className="mt-4 text-sm text-slate-600">{item.event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            overline="Our Team"
            title="Leadership committed to detail and delivery."
            subtitle="A board-level focus on safety, quality, and client success across every division."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {team.map((member) => (
              <div
                key={member.name}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-slate-900">{member.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{member.role}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">
            Board Message: "Our commitment to unity and integration drives us to deliver
            the highest standards in every project we undertake."
          </div>
        </div>
      </section>

      <section className="section-pad bg-ice">
        <div className="mx-auto max-w-4xl px-6">
          <SectionHeader
            overline="FAQs"
            title="Answers to common client questions."
          />
          <div className="mt-8">
            <Accordion items={faqs} />
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
