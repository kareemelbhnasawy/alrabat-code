const Pagination = ({ current = 1, total = 5 }) => {
  const pages = Array.from({ length: total }, (_, index) => index + 1);

  return (
    <div className="flex items-center justify-center gap-2">
      {pages.map((page) => (
        <button
          key={page}
          type="button"
          className={`h-10 w-10 rounded-full border text-sm font-semibold ${
            page === current
              ? "border-primary bg-primary text-white"
              : "border-slate-200 text-slate-600"
          }`}
        >
          {page}
        </button>
      ))}
    </div>
  );
};

export default Pagination;
