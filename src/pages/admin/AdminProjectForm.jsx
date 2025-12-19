import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAdminData } from "../../context/AdminDataContext";
import divisions from "../../data/divisions.json";
import Button from "../../components/Button";

const emptyForm = {
  title: "",
  slug: "",
  divisionSlug: "foundations",
  category: "Major Projects",
  year: new Date().getFullYear(),
  location: "",
  summary: "",
  scope: "",
  challenges: "",
  solutions: "",
  tags: "",
  heroImage: "",
  gallery: "",
  pileCount: "",
  maxDepth: "",
  rigs: "",
};

const AdminProjectForm = ({ mode }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { projects, addProject, updateProject } = useAdminData();

  const existing = useMemo(
    () => projects.find((item) => String(item.id) === String(id)),
    [projects, id]
  );

  if (mode === "edit" && !existing) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm text-slate-600">Project not found.</p>
        <Button variant="outline" onClick={() => navigate("/admin/projects")}>
          Back to Projects
        </Button>
      </div>
    );
  }

  const [form, setForm] = useState(() => {
    if (mode === "edit" && existing) {
      return {
        title: existing.title,
        slug: existing.slug,
        divisionSlug: existing.divisionSlug,
        category: existing.category,
        year: existing.year,
        location: existing.location,
        summary: existing.summary,
        scope: existing.scope.join(", "),
        challenges: existing.challenges.join(", "),
        solutions: existing.solutions.join(", "),
        tags: existing.tags.join(", "),
        heroImage: existing.heroImage,
        gallery: existing.gallery.join(", "),
        pileCount: existing.metrics.pileCount,
        maxDepth: existing.metrics.maxDepth,
        rigs: existing.metrics.rigs,
      };
    }
    return emptyForm;
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const payload = {
      id:
        mode === "edit"
          ? existing.id
          : Math.max(0, ...projects.map((item) => item.id)) + 1,
      title: form.title,
      slug: form.slug,
      divisionSlug: form.divisionSlug,
      category: form.category,
      location: form.location,
      year: Number(form.year),
      summary: form.summary,
      scope: form.scope.split(",").map((item) => item.trim()).filter(Boolean),
      challenges: form.challenges
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      solutions: form.solutions
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      tags: form.tags.split(",").map((item) => item.trim()).filter(Boolean),
      heroImage: form.heroImage,
      gallery: form.gallery.split(",").map((item) => item.trim()).filter(Boolean),
      metrics: {
        pileCount: form.pileCount,
        maxDepth: form.maxDepth,
        rigs: form.rigs,
      },
    };

    if (mode === "edit") {
      updateProject(existing.id, payload);
    } else {
      addProject(payload);
    }

    navigate("/admin/projects");
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-slate-900">
        {mode === "edit" ? "Edit Project" : "Create Project"}
      </h2>
      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 md:grid-cols-2">
          <input
            className="input-base"
            name="title"
            placeholder="Project title"
            value={form.title}
            onChange={handleChange}
            required
          />
          <input
            className="input-base"
            name="slug"
            placeholder="Slug"
            value={form.slug}
            onChange={handleChange}
            required
          />
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <select
            className="input-base"
            name="divisionSlug"
            value={form.divisionSlug}
            onChange={handleChange}
          >
            {divisions.map((division) => (
              <option key={division.slug} value={division.slug}>
                {division.name}
              </option>
            ))}
          </select>
          <select
            className="input-base"
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            <option value="Major Projects">Major Projects</option>
            <option value="Projects">Projects</option>
          </select>
          <input
            className="input-base"
            name="year"
            placeholder="Year"
            value={form.year}
            onChange={handleChange}
            type="number"
          />
        </div>
        <input
          className="input-base"
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={handleChange}
        />
        <textarea
          className="input-base min-h-[120px]"
          name="summary"
          placeholder="Summary"
          value={form.summary}
          onChange={handleChange}
        ></textarea>
        <textarea
          className="input-base min-h-[100px]"
          name="scope"
          placeholder="Scope (comma separated)"
          value={form.scope}
          onChange={handleChange}
        ></textarea>
        <textarea
          className="input-base min-h-[100px]"
          name="challenges"
          placeholder="Challenges (comma separated)"
          value={form.challenges}
          onChange={handleChange}
        ></textarea>
        <textarea
          className="input-base min-h-[100px]"
          name="solutions"
          placeholder="Solutions (comma separated)"
          value={form.solutions}
          onChange={handleChange}
        ></textarea>
        <input
          className="input-base"
          name="tags"
          placeholder="Tags (comma separated)"
          value={form.tags}
          onChange={handleChange}
        />
        <input
          className="input-base"
          name="heroImage"
          placeholder="Hero image URL"
          value={form.heroImage}
          onChange={handleChange}
        />
        <input
          className="input-base"
          name="gallery"
          placeholder="Gallery URLs (comma separated)"
          value={form.gallery}
          onChange={handleChange}
        />
        <div className="grid gap-4 md:grid-cols-3">
          <input
            className="input-base"
            name="pileCount"
            placeholder="Pile count"
            value={form.pileCount}
            onChange={handleChange}
          />
          <input
            className="input-base"
            name="maxDepth"
            placeholder="Max depth"
            value={form.maxDepth}
            onChange={handleChange}
          />
          <input
            className="input-base"
            name="rigs"
            placeholder="Rigs"
            value={form.rigs}
            onChange={handleChange}
          />
        </div>
        <div className="flex gap-3">
          <Button type="submit">Save</Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/admin/projects")}
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AdminProjectForm;
