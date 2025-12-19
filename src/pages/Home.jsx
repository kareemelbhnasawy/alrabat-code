import { motion } from "framer-motion";
import Marquee from "../components/Marquee";
import CollageBand from "../components/CollageBand";
import SectionHeader from "../components/SectionHeader";
import Button from "../components/Button";
import ProjectCard from "../components/cards/ProjectCard";
import NewsCard from "../components/cards/NewsCard";
import Carousel from "../components/Carousel";
import StatsBand from "../components/StatsBand";
import Reveal from "../components/Reveal";
import divisions from "../data/divisions.json";
import projects from "../data/projects.json";
import news from "../data/news.json";

const Home = () => {
  const marqueeItems = [
    "Emaar",
    "Nakheel",
    "Dubai Holding",
    "Meraas",
    "Besix",
    "ASGC",
    "AECOM",
    "WSP",
  ];

  const collageTiles = [
    {
      label: "Piling Rigs",
      image:
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    },
    {
      label: "Marine Works",
      image:
        "https://images.unsplash.com/photo-1475090169767-40ed8d18f67d?auto=format&fit=crop&w=1200&q=80",
    },
    {
      label: "Site Prep",
      image:
        "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  const collagePillars = [
    {
      overline: "Division",
      title: "Foundations",
      description: "Deep foundations, shoring, and specialist piling systems.",
      tone: "primary",
      cta: "/divisions/foundations",
    },
    {
      overline: "Division",
      title: "Marine",
      description: "Marine piling and coastal structures engineered to last.",
      tone: "accent",
      cta: "/divisions/marine",
    },
    {
      overline: "Division",
      title: "Ground Improvement",
      description: "Tailored soil improvement for resilient platforms.",
      tone: "primary",
      cta: "/divisions/ground-improvement",
    },
  ];

  const stats = [
    { label: "Years Since 2007", value: "18" },
    { label: "Divisions", value: "6" },
    { label: "Projects Delivered", value: "240+" },
    { label: "Specialist Rigs", value: "45" },
  ];

  return (
    <div className="bg-white">
      <section className="relative min-h-[85vh] overflow-hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=80"
        >
          {/* Placeholder hero footage; replace with ALRABAT SE brand reel. */}
          <source
            src="https://cdn.coverr.co/videos/coverr-construction-site-5175/1080p.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-900/50 to-transparent"></div>

        <div className="relative z-10 mx-auto flex min-h-[85vh] max-w-7xl items-center px-6 py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
              Dubai - United Arab Emirates
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-tight md:text-5xl">
              Your foundation experts in piling, shoring & ground engineering.
            </h1>
            <div className="mt-6 inline-flex items-center rounded-full bg-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em]">
              THE BOND OF SUCCESS
            </div>
            <p className="mt-6 text-base text-white/80">
              Established in 2007 in Dubai, ALRABAT SE is a subsidiary of Rabat Business
              Group. We deliver turnkey ground solutions with a legacy of trust, unity,
              and technical excellence.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button to="/divisions">Explore Divisions</Button>
              <Button to="/projects" variant="outline" className="border-white/40 text-white">
                View Projects
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Marquee items={marqueeItems} />

      <CollageBand
        tiles={collageTiles}
        pillars={collagePillars}
        strip={divisions.slice(0, 3).map((item) => item.heroImage)}
      />

      <section className="section-pad">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <div className="space-y-4">
              <SectionHeader
                overline="Company Overview"
                title="Specialized engineering with integrated ground solutions."
                subtitle="ALRABAT SE draws from Rabat Business Group's legacy in real estate development and construction to deliver precision piling, soil improvement, and infrastructure works across the UAE."
              />
              <p>
                Our name reflects unity and integration, backed by rigorous standards and
                successful completion of complex projects. We craft tailored solutions that
                balance speed, quality, and enduring partnerships.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button to="/about" variant="outline">
                  About Us
                </Button>
                <Button to="/divisions">Our Divisions</Button>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="rounded-[36px] border border-slate-200 bg-white p-8 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                Enabling Works
              </p>
              <h3 className="mt-4 text-2xl font-semibold text-slate-900">
                Site preparation and groundwork packages.
              </h3>
              <ul className="mt-6 space-y-3 text-sm text-slate-600">
                <li>Fencing, hoarding, signboards, port cabins</li>
                <li>Vegetation removal and leveling</li>
                <li>Excavation and earthworks</li>
                <li>Temporary access roads</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-ice">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            overline="Recent Projects"
            title="Signature piling and infrastructure delivery."
            subtitle="A selection of major projects and precision ground solutions across Dubai and beyond."
          />
          <div className="mt-10">
            <Carousel>
              {projects.slice(0, 4).map((project) => (
                <div key={project.id} className="min-w-[280px] md:min-w-[340px]">
                  <ProjectCard project={project} />
                </div>
              ))}
            </Carousel>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            overline="Latest News"
            title="Insights, updates, and site milestones."
            subtitle="Stay informed with the latest achievements and technical highlights from our divisions."
          />
          <div className="mt-10">
            <Carousel>
              {news.slice(0, 4).map((article) => (
                <div key={article.id} className="min-w-[280px] md:min-w-[340px]">
                  <NewsCard article={article} />
                </div>
              ))}
            </Carousel>
          </div>
        </div>
      </section>

      <StatsBand stats={stats} />
    </div>
  );
};

export default Home;
