import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Navbar from "../components/layout/Navbar.jsx";
import { getPublicArticle } from "../api/document.api";
import { sanitizeHTML } from "../utils/sanitizeHTML";

export default function PublicArticle() {
  const { slug } = useParams();
  const { data: article, isLoading } = useQuery({ queryKey: ["article", slug], queryFn: () => getPublicArticle(slug) });
  return <><Navbar /><main className="mx-auto max-w-3xl px-6 py-12">{isLoading && <p>Loading...</p>}{article && <article><div className="mb-10"><p className="font-semibold text-blue-600">{article.category}</p><h1 className="mt-2 text-5xl font-black leading-tight">{article.title}</h1><p className="mt-4 text-slate-500">By {article.author?.name || "Unknown"} · {article.readingTime} min read</p><div className="mt-4 flex flex-wrap gap-2">{article.tags?.map(tag => <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-sm">#{tag}</span>)}</div></div><div className="prose prose-slate prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: sanitizeHTML(article.contentHTML) }} /></article>}</main></>;
}
