"use client";

import { useState } from "react";
import Image from "next/image";
import { FileText } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatDate } from "@/lib/format";
import type { Article } from "@/types/portfolio";

interface ArticleDialogProps {
  article: Article;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ArticleDialog({
  article,
  open,
  onOpenChange,
}: ArticleDialogProps) {
  const [coverFailed, setCoverFailed] = useState(false);
  const [failedSectionImages, setFailedSectionImages] = useState<string[]>([]);

  const handleSectionImageError = (heading: string) => {
    setFailedSectionImages((previous) =>
      previous.includes(heading) ? previous : [...previous, heading],
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader className="shrink-0 border-b px-6 py-4 pr-14">
          <DialogTitle>{article.title}</DialogTitle>
          <DialogDescription>
            {formatDate(article.publishedAt)} · {article.category} ·{" "}
            {article.readTime}
          </DialogDescription>
        </DialogHeader>

        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
          {/* Article Cover */}
          <div className="relative aspect-video overflow-hidden rounded-xl border bg-muted">
            {coverFailed ? (
              <div className="flex h-full flex-col items-center justify-center gap-2 p-4 text-center text-muted-foreground">
                <FileText aria-hidden="true" className="size-10 text-primary" />
                <span className="text-sm">Article cover</span>
              </div>
            ) : (
              <Image
                src={article.coverImage}
                alt={article.coverImageAlt}
                fill
                sizes="(min-width: 1024px) 896px, 92vw"
                className="object-cover"
                onError={() => setCoverFailed(true)}
              />
            )}
          </div>

          {/* Article Subtitle */}
          <p className="mt-6 text-lg text-muted-foreground">
            {article.subtitle}
          </p>

          {/* Article Content */}
          <div className="mt-8 space-y-10">
            {article.content.map((section) => (
              <section key={section.heading}>
                {/* Section Heading */}
                <h3 className="text-lg font-semibold leading-snug">
                  {section.heading}
                </h3>

                {/* Section Image */}
                {section.image && (
                  <div className="relative mt-4 aspect-video overflow-hidden rounded-xl border bg-muted">
                    {failedSectionImages.includes(section.heading) ? (
                      <div className="flex h-full flex-col items-center justify-center gap-2 p-4 text-center text-muted-foreground">
                        <FileText
                          aria-hidden="true"
                          className="size-10 text-primary"
                        />
                        <span className="text-sm">Section image</span>
                      </div>
                    ) : (
                      <Image
                        src={section.image}
                        alt={section.imageAlt || section.heading}
                        fill
                        sizes="(min-width: 1024px) 800px, 92vw"
                        className="object-cover"
                        onError={() => handleSectionImageError(section.heading)}
                      />
                    )}
                  </div>
                )}

                {/* Section Paragraphs */}
                <div className="mt-4 space-y-3 leading-relaxed text-muted-foreground">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Article Tags */}
          <div className="mt-10 border-t pt-5">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Tags
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border bg-muted px-2.5 py-0.5 text-xs"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
