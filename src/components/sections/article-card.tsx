"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, FileText } from "lucide-react";
import { ArticleDialog } from "@/components/sections/article-dialog";
import { buttonVariants } from "@/components/ui/button";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Article } from "@/types/portfolio";

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const [open, setOpen] = useState(false);
  const [coverFailed, setCoverFailed] = useState(false);

  return (
    <article className="grid gap-6 rounded-2xl border border-l-4 border-l-primary bg-card p-6 text-card-foreground shadow-sm sm:grid-cols-[220px_1fr]">
      <div className="relative aspect-video overflow-hidden rounded-xl border bg-muted sm:aspect-[16/10]">
        {coverFailed ? (
          <div className="flex h-full flex-col items-center justify-center gap-2 p-4 text-center text-muted-foreground">
            <FileText aria-hidden="true" className="size-8 text-primary" />
            <span className="text-sm">Article cover</span>
          </div>
        ) : (
          <Image
            src={article.coverImage}
            alt={article.coverImageAlt}
            fill
            sizes="(min-width: 640px) 220px, 90vw"
            className="object-cover"
            onError={() => setCoverFailed(true)}
          />
        )}
      </div>

      <div className="min-w-0">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          {formatDate(article.publishedAt)}
        </p>
        <h3 className="mt-2 text-xl font-semibold leading-snug">
          {article.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-muted-foreground">
          {article.excerpt}
        </p>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={cn(
            buttonVariants(),
            "mt-4 bg-brand-gradient text-primary-foreground hover:bg-brand-gradient hover:opacity-90",
          )}
        >
          View Article
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </button>
      </div>

      <ArticleDialog article={article} open={open} onOpenChange={setOpen} />
    </article>
  );
}
