const Chip = ({ label, tone = "default" }) => {
  const tones = {
    default: "bg-slate-100 text-slate-600",
    accent: "bg-accentSoft text-accent",
    dark: "bg-primary/10 text-primary",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
        tones[tone]
      }`}
    >
      {label}
    </span>
  );
};

export default Chip;
