import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useAdminData } from "../../context/AdminDataContext";
import Button from "../../components/Button";
import Pagination from "../../components/Pagination";

const AdminNewsList = () => {
  const { news, deleteNews } = useAdminData();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [deleteId, setDeleteId] = useState(null);

  const categories = ["all", ...new Set(news.map((item) => item.category))];

  const filtered = useMemo(() => {
    let list = [...news];
    if (category !== "all") {
      list = list.filter((item) => item.category === category);
    }
    if (search.trim()) {
      const query = search.toLowerCase();
      list = list.filter((item) => item.title.toLowerCase().includes(query));
    }
    return list;
  }, [news, category, search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">News</h2>
          <p className="text-sm text-slate-600">Manage news articles and updates.</p>
        </div>
        <Button to="/admin/news/new">New Article</Button>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap gap-3">
          <input
            className="input-base max-w-xs"
            placeholder="Search news"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <select
            className="input-base max-w-[200px]"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase tracking-[0.2em] text-slate-400">
              <tr>
                <th className="pb-3">Title</th>
                <th className="pb-3">Category</th>
                <th className="pb-3">Date</th>
                <th className="pb-3">Actions</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              {filtered.map((article) => (
                <tr key={article.id} className="border-t border-slate-100">
                  <td className="py-3 font-semibold text-slate-900">{article.title}</td>
                  <td className="py-3">{article.category}</td>
                  <td className="py-3">{article.date}</td>
                  <td className="py-3">
                    <div className="flex gap-3 text-sm">
                      <Link
                        to={`/admin/news/${article.id}/edit`}
                        className="font-semibold text-primary"
                      >
                        Edit
                      </Link>
                      <button
                        type="button"
                        className="font-semibold text-accent"
                        onClick={() => setDeleteId(article.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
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
            <h3 className="text-lg font-semibold text-slate-900">Delete Article</h3>
            <p className="mt-3 text-sm text-slate-600">
              Are you sure you want to remove this article? This action is not persisted after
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
                  deleteNews(deleteId);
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

export default AdminNewsList;
