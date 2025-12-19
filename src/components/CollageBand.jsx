import { motion } from "framer-motion";
import Button from "./Button";
import ParallaxImage from "./ParallaxImage";

const CollageBand = ({ tiles = [], pillars = [], strip = [] }) => {
  return (
    <section className="section-pad bg-ice">
      <div className="mx-auto max-w-7xl space-y-8 px-6">
        {strip.length ? (
          <div className="flex gap-3 overflow-hidden">
            {strip.map((image, index) => (
              <motion.img
                key={image}
                src={image}
                alt=""
                className="h-16 w-1/3 rounded-2xl object-cover"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              />
            ))}
          </div>
        ) : null}
        <div className="grid gap-6 lg:grid-cols-3">
          {tiles.map((tile, index) => (
            <motion.div
              key={tile.label}
              className="group relative h-56 overflow-hidden rounded-3xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.15 }}
            >
              <ParallaxImage
                src={tile.image}
                alt={tile.label}
                className="transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent"></div>
              <span className="absolute bottom-4 left-4 text-xs font-semibold uppercase tracking-[0.3em] text-white">
                {tile.label}
              </span>
            </motion.div>
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              className={`rounded-[32px] p-8 text-white shadow-lift ${
                pillar.tone === "accent" ? "bg-accent" : "bg-primary"
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.2 }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
                {pillar.overline}
              </p>
              <h3 className="mt-4 text-2xl font-semibold">{pillar.title}</h3>
              <p className="mt-3 text-sm text-white/80">{pillar.description}</p>
              <Button
                to={pillar.cta}
                variant="outline"
                className="mt-6 border-white/50 text-white hover:border-white"
              >
                Explore
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollageBand;
