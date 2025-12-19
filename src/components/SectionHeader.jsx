const SectionHeader = ({ overline, title, subtitle, align = "left" }) => {
  const alignClass = align === "center" ? "text-center items-center" : "items-start";

  return (
    <div className={`flex flex-col gap-4 ${alignClass}`}>
      {overline ? (
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
          {overline}
        </span>
      ) : null}
      <h2 className="text-3xl font-bold md:text-4xl">{title}</h2>
      {subtitle ? <p className="max-w-2xl text-base">{subtitle}</p> : null}
    </div>
  );
};

export default SectionHeader;
