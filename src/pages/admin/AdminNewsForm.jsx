import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAdminData } from "../../context/AdminDataContext";
import Button from "../../components/Button";

const emptyForm = {
  title: "",
  slug: "",
  category: "Innovation",
  date: "",
  readingTime: "3 min read",
  excerpt: "",
  heroImage: "",
  paragraphs: "",
  quote: "",
  image: "",
  related: "",
};

const AdminNewsForm = ({ mode }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { news, addNews, updateNews } = useAdminData();

  const existing = useMemo(
    () => news.find((item) => String(item.id) === String(id)),
    [news, id]
  );

  if (mode === "edit" && !existing) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm text-slate-600">Article not found.</p>
        <Button variant="outline" onClick={() => navigate("/admin/news")}>
          Back to News
        </Button>
      </div>
    );
  }

  const [form, setForm] = useState(() => {
    if (mode === "edit" && existing) {
      const paragraphBlocks = existing.bodyBlocks
        .filter((block) => block.type === "paragraph")
        .map((block) => block.text)
        .join("\n");
      const quoteBlock = existing.bodyBlocks.find((block) => block.type === "quote");
      const imageBlock = existing.bodyBlocks.find((block) => block.type === "image");

      return {
        title: existing.title,
        slug: existing.slug,
        category: existing.category,
        date: existing.date,
        readingTime: existing.readingTime,
        excerpt: existing.excerpt,
        heroImage: existing.heroImage,
        paragraphs: paragraphBlocks,
        quote: quoteBlock?.text || "",
        image: imageBlock?.src || "",
        related: existing.relatedSlugs.join(", "),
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

    const bodyBlocks = form.paragraphs
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean)
      .map((item) => ({ type: "paragraph", text: item }));

    if (form.quote.trim()) {
      bodyBlocks.splice(1, 0, { type: "quote", text: form.quote.trim() });
    }

    if (form.image.trim()) {
      bodyBlocks.push({ type: "image", src: form.image.trim() });
    }

    const payload = {
      id:
        mode === "edit"
          ? existing.id
          : Math.max(0, ...news.map((item) => item.id)) + 1,
      title: form.title,
      slug: form.slug,
      category: form.category,
      date: form.date,
      readingTime: form.readingTime,
      excerpt: form.excerpt,
      heroImage: form.heroImage,
      bodyBlocks,
      relatedSlugs: form.related
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
    };

    if (mode === "edit") {
      updateNews(existing.id, payload);
    } else {
      addNews(payload);
    }

    navigate("/admin/news");
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-slate-900">
        {mode === "edit" ? "Edit Article" : "Create Article"}
      </h2>
      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 md:grid-cols-2">
          <input
            className="input-base"
            name="title"
            placeholder="Title"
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
          <input
            className="input-base"
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
          />
          <input
            className="input-base"
            name="date"
            placeholder="Date (YYYY-MM-DD)"
            value={form.date}
            onChange={handleChange}
          />
          <input
            className="input-base"
            name="readingTime"
            placeholder="Reading time"
            value={form.readingTime}
            onChange={handleChange}
          />
        </div>
        <textarea
          className="input-base min-h-[100px]"
          name="excerpt"
          placeholder="Excerpt"
          value={form.excerpt}
          onChange={handleChange}
        ></textarea>
        <input
          className="input-base"
          name="heroImage"
          placeholder="Hero image URL"
          value={form.heroImage}
          onChange={handleChange}
        />
        <textarea
          className="input-base min-h-[140px]"
          name="paragraphs"
          placeholder="Body paragraphs (one per line)"
          value={form.paragraphs}
          onChange={handleChange}
        ></textarea>
        <textarea
          className="input-base min-h-[80px]"
          name="quote"
          placeholder="Quote (optional)"
          value={form.quote}
          onChange={handleChange}
        ></textarea>
        <input
          className="input-base"
          name="image"
          placeholder="Inline image URL (optional)"
          value={form.image}
          onChange={handleChange}
        />
        <input
          className="input-base"
          name="related"
          placeholder="Related slugs (comma separated)"
          value={form.related}
          onChange={handleChange}
        />
        <div className="flex gap-3">
          <Button type="submit">Save</Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/admin/news")}
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AdminNewsForm;
