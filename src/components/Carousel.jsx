import { useRef } from "react";

const Carousel = ({ children }) => {
  const ref = useRef(null);

  const scrollBy = (direction) => {
    if (!ref.current) return;
    ref.current.scrollBy({
      left: direction * 380,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative">
      <div
        ref={ref}
        className="flex gap-6 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none]"
      >
        {children}
      </div>
      <div className="absolute -top-16 right-0 hidden gap-3 md:flex">
        <button
          type="button"
          onClick={() => scrollBy(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-sm text-slate-600 shadow-sm"
        >
          &lt;
        </button>
        <button
          type="button"
          onClick={() => scrollBy(1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-sm text-slate-600 shadow-sm"
        >
          &gt;
        </button>
      </div>
    </div>
  );
};

export default Carousel;
