import { useParams, Link } from "react-router-dom";
import news from "../data/news.json";
import SectionHeader from "../components/SectionHeader";
import NewsCard from "../components/cards/NewsCard";

const NewsDetail = () => {
  const { slug } = useParams();
  const article = news.find((item) => item.slug === slug);

  if (!article) {
    return (
      <div className="section-pad text-center">
        <p>Article not found.</p>
        <Link to="/news" className="text-primary">
          Back to news
        </Link>
      </div>
    );
  }

  const related = news
    .filter((item) => article.relatedSlugs.includes(item.slug))
    .slice(0, 3);

  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-slate-950">
        <img
          src={article.heroImage}
          alt={article.title}
          className="absolute inset-0 h-full w-full object-cover opacity-60"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-6 py-24 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
            {article.category}
          </p>
          <h1 className="mt-4 text-4xl font-semibold md:text-5xl">{article.title}</h1>
          <div className="mt-6 text-sm text-white/70">
            {article.date} - {article.readingTime}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto max-w-3xl px-6">
          {article.bodyBlocks.map((block, index) => {
            if (block.type === "quote") {
              return (
                <blockquote
                  key={`${block.type}-${index}`}
                  className="my-10 rounded-3xl border border-slate-200 bg-slate-50 p-6 text-lg font-semibold text-slate-900"
                >
                  {block.text}
                </blockquote>
              );
            }

            if (block.type === "image") {
              return (
                <img
                  key={`${block.type}-${index}`}
                  src={block.src}
                  alt=""
                  className="my-8 h-72 w-full rounded-3xl object-cover"
                />
              );
            }

            return (
              <p key={`${block.type}-${index}`} className="mb-6 text-base text-slate-600">
                {block.text}
              </p>
            );
          })}
        </div>
      </section>

      {related.length ? (
        <section className="section-pad bg-ice">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeader overline="Read Next" title="More insights" />
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((item) => (
                <NewsCard key={item.id} article={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
};

export default NewsDetail;
