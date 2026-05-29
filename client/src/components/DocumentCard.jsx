import { Link } from "react-router-dom";
import { Clock, FileText } from "lucide-react";

export default function DocumentCard({ document, onDelete }) {
  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="mb-3 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold">{document.title}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-slate-500">{document.excerpt || "No excerpt yet."}</p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold capitalize">{document.status}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {document.tags?.map((tag) => <span key={tag} className="rounded-full bg-blue-50 px-2 py-1 text-xs text-blue-700">#{tag}</span>)}
      </div>
      <div className="mt-4 flex items-center gap-4 text-sm text-slate-500">
        <span className="flex items-center gap-1"><FileText size={16} /> {document.wordCount || 0} words</span>
        <span className="flex items-center gap-1"><Clock size={16} /> {document.readingTime || 1} min</span>
      </div>
      <div className="mt-5 flex gap-2">
        <Link to={`/editor/${document._id}`} className="rounded-xl bg-slate-900 px-4 py-2 text-sm text-white">Edit</Link>
        {document.status === "published" && <Link to={`/article/${document.slug}`} className="rounded-xl border px-4 py-2 text-sm">View</Link>}
        <button onClick={() => onDelete(document._id)} className="ml-auto rounded-xl border px-4 py-2 text-sm text-red-600">Delete</button>
      </div>
    </div>
  );
}
