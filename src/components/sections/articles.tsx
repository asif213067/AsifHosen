import { SectionHeading } from "@/components/section-heading";
import { ArticleCard } from "@/components/sections/article-card";
import { articles } from "@/data/articles";

export function Articles() {
  return (
    <section id="articles" className="py-24">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading eyebrow="Research" title="Articles" />
        <div className="flex flex-col gap-6">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}
