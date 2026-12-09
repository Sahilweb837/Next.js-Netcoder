import pages from "@/data/imported-pages.json";
import { notFound } from "next/navigation";

type PageData = { title: string; description: string; html: string };
const pageData = pages as Record<string, PageData>;

export default function ImportedContentPage({ slug, title }: { slug: string; title?: string }) {
  const page = pageData[slug];
  if (!page) notFound();
  return <main className="imported-page">
    <link rel="stylesheet" href="/site-styles/style.css" />
    <link rel="stylesheet" href="/site-styles/blog.css" />
    <link rel="stylesheet" href="/site-styles/form.css" />
    <link rel="stylesheet" href="/site-styles/industrial-training.css" />
    <article aria-label={title || page.title} dangerouslySetInnerHTML={{ __html: page.html }} />
  </main>;
}
