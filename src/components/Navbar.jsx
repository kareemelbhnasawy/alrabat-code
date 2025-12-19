import { NavLink } from "react-router-dom";
import { useState } from "react";
import Button from "./Button";

const navLinks = [
  { name: "About", path: "/about" },
  { name: "Divisions", path: "/divisions" },
  { name: "Clients", path: "/clients" },
  { name: "Projects", path: "/projects" },
  { name: "News", path: "/news" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <NavLink to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white text-sm font-bold">
            AS
          </div>
          <div className="leading-tight">
            <span className="block text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              ALRABAT SE
            </span>
            <span className="block text-[11px] uppercase tracking-[0.25em] text-slate-500">
              Specialized Engineering
            </span>
          </div>
        </NavLink>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-semibold transition ${
                  isActive ? "text-primary" : "text-slate-600 hover:text-primary"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button to="/contact">Request Proposal</Button>
        </div>

        <button
          type="button"
          className="flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 lg:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Toggle navigation"
        >
          Menu
          <span className="text-lg">{open ? "x" : "|||"}</span>
        </button>
      </div>

      {open ? (
        <div className="border-t border-slate-200/70 bg-white px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `text-sm font-semibold ${
                    isActive ? "text-primary" : "text-slate-600"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <Button to="/contact" className="w-full justify-center">
              Request Proposal
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
};

export default Navbar;
