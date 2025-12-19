import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useAdminData } from "../../context/AdminDataContext";
import divisions from "../../data/divisions.json";
import Button from "../../components/Button";
import Pagination from "../../components/Pagination";
import { DivisionDot } from "../../components/DivisionTag";
import { getDivisionName, getDivisionStyle } from "../../utils/divisions";

const AdminProjectsList = () => {
  const { projects, deleteProject } = useAdminData();
  const [search, setSearch] = useState("");
  const [division, setDivision] = useState("all");
  const [category, setCategory] = useState("all");
  const [deleteId, setDeleteId] = useState(null);

  const filtered = useMemo(() => {
    let list = [...projects];
    if (division !== "all") {
      list = list.filter((item) => item.divisionSlug === division);
    }
    if (category !== "all") {
      list = list.filter((item) => item.category === category);
    }
    if (search.trim()) {
      const query = search.toLowerCase();
      list = list.filter((item) => item.title.toLowerCase().includes(query));
    }
    return list;
  }, [projects, division, category, search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Projects</h2>
          <p className="text-sm text-slate-600">Manage project listings and metadata.</p>
        </div>
        <Button to="/admin/projects/new">New Project</Button>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap gap-3">
          <input
            className="input-base max-w-xs"
            placeholder="Search projects"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <select
            className="input-base max-w-[200px]"
            value={division}
            onChange={(event) => setDivision(event.target.value)}
          >
            <option value="all">All Divisions</option>
            {divisions.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
          <select
            className="input-base max-w-[200px]"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="all">All Categories</option>
            <option value="Major Projects">Major Projects</option>
            <option value="Projects">Projects</option>
          </select>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase tracking-[0.2em] text-slate-400">
              <tr>
                <th className="pb-3">Title</th>
                <th className="pb-3">Division</th>
                <th className="pb-3">Category</th>
                <th className="pb-3">Year</th>
                <th className="pb-3">Actions</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              {filtered.map((project) => {
                const divisionName = getDivisionName(project.divisionSlug);
                const divisionStyle = getDivisionStyle(project.divisionSlug);

                return (
                  <tr key={project.id} className="border-t border-slate-100">
                    <td
                      className={`py-3 pl-3 font-semibold text-slate-900 border-l-4 ${divisionStyle.border}`}
                    >
                      <div className="flex items-center gap-2">
                        <DivisionDot division={project.divisionSlug} />
                        {project.title}
                      </div>
                    </td>
                    <td className="py-3">{divisionName}</td>
                    <td className="py-3">{project.category}</td>
                    <td className="py-3">{project.year}</td>
                    <td className="py-3">
                      <div className="flex gap-3 text-sm">
                        <Link
                          to={`/admin/projects/${project.id}/edit`}
                          className="font-semibold text-primary"
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          className="font-semibold text-accent"
                          onClick={() => setDeleteId(project.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="mt-6">
          <Pagination />
        </div>
      </div>

      {deleteId ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 px-6">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-lg">
            <h3 className="text-lg font-semibold text-slate-900">Delete Project</h3>
            <p className="mt-3 text-sm text-slate-600">
              Are you sure you want to remove this project? This action is not persisted after
              refresh.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <Button
                variant="outline"
                onClick={() => setDeleteId(null)}
                className="px-4 py-2"
              >
                Cancel
              </Button>
              <Button
                onClick={() => {
                  deleteProject(deleteId);
                  setDeleteId(null);
                }}
                className="px-4 py-2"
              >
                Confirm
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default AdminProjectsList;
