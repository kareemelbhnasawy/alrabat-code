const Marquee = ({ items }) => {
  const loopItems = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-slate-200 bg-white py-6">
      <div className="flex w-[200%] animate-marquee items-center gap-10">
        {loopItems.map((item, index) => (
          <div
            key={`${item}-${index}`}
            className="flex h-12 min-w-[180px] items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-500"
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
