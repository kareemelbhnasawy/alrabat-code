const StatsBand = ({ stats }) => {
  return (
    <section className="section-pad bg-white">
      <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-center"
          >
            <p className="text-3xl font-semibold text-primary">{stat.value}</p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsBand;
