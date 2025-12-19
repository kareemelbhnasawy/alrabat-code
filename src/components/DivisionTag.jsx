import { getDivisionName, getDivisionStyle } from "../utils/divisions";

export const DivisionDot = ({ division, className = "" }) => {
  const style = getDivisionStyle(division);

  return (
    <span
      className={`relative inline-flex h-3 w-3 items-center justify-center rounded-full ${
        style.bg
      } ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-primary"></span>
    </span>
  );
};

const DivisionTag = ({ division, label, className = "" }) => {
  const style = getDivisionStyle(division);
  const text = label || getDivisionName(division);

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary ${
        style.border
      } ${className}`}
    >
      <DivisionDot division={division} />
      {text}
    </span>
  );
};

export default DivisionTag;
