import { NavLink, Outlet } from "react-router-dom";
import { AdminDataProvider } from "../context/AdminDataContext";

const navLinks = [
  { name: "Projects", path: "/admin/projects" },
  { name: "News", path: "/admin/news" },
];

const AdminLayout = () => {
  return (
    <AdminDataProvider>
      <div className="min-h-screen bg-slate-100">
        <div className="flex">
          <aside className="hidden min-h-screen w-64 flex-col border-r border-slate-200 bg-white px-6 py-8 md:flex">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white text-sm font-bold">
                AS
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                  Admin Panel
                </p>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                  ALRABAT SE
                </p>
              </div>
            </div>
            <nav className="mt-10 flex flex-col gap-3">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-sm font-semibold transition ${
                      isActive
                        ? "bg-accentSoft text-accent"
                        : "text-slate-600 hover:bg-slate-50"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>
          </aside>

          <main className="flex-1 p-6 md:p-10">
            <div className="mb-8 rounded-2xl border border-slate-200 bg-white px-6 py-4 shadow-sm">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                    Admin Workspace
                  </p>
                  <h1 className="text-xl font-semibold text-slate-900">
                    Content Operations
                  </h1>
                </div>
                <div className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-600">
                  admin@alrabatse.ae
                </div>
              </div>
            </div>
            <Outlet />
          </main>
        </div>
      </div>
    </AdminDataProvider>
  );
};

export default AdminLayout;
