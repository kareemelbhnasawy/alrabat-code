const ClientCategoryCard = ({ category }) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h3 className="text-xl font-semibold text-slate-900">{category.name}</h3>
      <p className="mt-3 text-sm text-slate-600">{category.description}</p>
      <div className="mt-5 space-y-2 text-sm text-slate-600">
        {category.typicalNeeds.map((need) => (
          <div key={need} className="flex items-start gap-2">
            <span className="mt-1 h-2 w-2 rounded-full bg-accent"></span>
            <span>{need}</span>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {category.exampleLogos.map((logo) => (
          <span
            key={logo}
            className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-500"
          >
            {logo}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ClientCategoryCard;
