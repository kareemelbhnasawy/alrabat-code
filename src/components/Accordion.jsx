import { useState } from "react";

const AccordionItem = ({ id, title, content }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <button
        type="button"
        className="flex w-full items-center justify-between text-left text-sm font-semibold text-slate-900"
        aria-expanded={open}
        aria-controls={`${id}-content`}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>{title}</span>
        <span className="text-xl">{open ? "-" : "+"}</span>
      </button>
      <div
        id={`${id}-content`}
        className={`mt-3 text-sm text-slate-600 ${open ? "block" : "hidden"}`}
      >
        {content}
      </div>
    </div>
  );
};

const Accordion = ({ items = [] }) => {
  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <AccordionItem key={item.title} id={`accordion-${index}`} {...item} />
      ))}
    </div>
  );
};

export default Accordion;
