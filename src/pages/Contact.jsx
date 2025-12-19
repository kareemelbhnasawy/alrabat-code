import SectionHeader from "../components/SectionHeader";
import Button from "../components/Button";
import Accordion from "../components/Accordion";

const Contact = () => {
  const faqs = [
    {
      title: "How quickly can you mobilize?",
      content:
        "Mobilization timelines vary by scope, but our fleet and teams are structured to respond quickly for major projects.",
    },
    {
      title: "Do you support design coordination?",
      content:
        "Yes. Our consulting division provides design review, value engineering, and technical coordination support.",
    },
  ];

  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-primary">
        <div className="absolute inset-0 opacity-30">
          <img
            src="https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1600&q=80"
            alt="Contact"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
            Contact & Careers
          </p>
          <h1 className="mt-4 text-4xl font-semibold md:text-5xl">
            Let us support your next ground solution.
          </h1>
          <p className="mt-6 max-w-2xl text-base text-white/80">
            Reach out for project enquiries or explore opportunities to join our specialist teams.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHeader
              overline="Contact"
              title="Dubai Headquarters"
              subtitle="Established in 2007 in Dubai, UAE. Subsidiary of Rabat Business Group."
            />
            <div className="mt-6 space-y-4 text-sm text-slate-600">
              <p>Office: Business Bay, Dubai, UAE</p>
              <p>Phone: +971 4 000 0000</p>
              <p>Email: enquiries@alrabatse.ae</p>
            </div>
            <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-sm text-slate-500">
              Map Placeholder
            </div>
          </div>
          <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
            <h3 className="text-xl font-semibold text-slate-900">Project Enquiry</h3>
            <form className="mt-6 space-y-4">
              <input className="input-base" placeholder="Name" />
              <input className="input-base" placeholder="Company" />
              <input className="input-base" placeholder="Email" type="email" />
              <select className="input-base">
                <option>Scope of Work</option>
                <option>Foundations</option>
                <option>Ground Improvement</option>
                <option>Infrastructure</option>
                <option>Marine</option>
                <option>Equipment</option>
                <option>Consulting</option>
              </select>
              <textarea className="input-base min-h-[140px]" placeholder="Message"></textarea>
              <Button type="submit">Submit Enquiry</Button>
            </form>
          </div>
        </div>
      </section>

      <section className="section-pad bg-ice">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionHeader
              overline="Careers"
              title="Build your career in specialist engineering."
              subtitle="We foster a culture of safety, innovation, and collaboration across every site."
            />
            <ul className="mt-6 space-y-3 text-sm text-slate-600">
              <li>Senior Piling Engineer</li>
              <li>Marine Project Manager</li>
              <li>Ground Improvement Supervisor</li>
              <li>QA/QC Engineer</li>
            </ul>
            <a
              href="mailto:careers@alrabatse.ae"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary"
            >
              Submit CV -&gt;
            </a>
          </div>
          <div>
            <SectionHeader overline="FAQ" title="Hiring & enquiries" />
            <div className="mt-6">
              <Accordion items={faqs} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
