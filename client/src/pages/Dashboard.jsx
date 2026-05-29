import { useState } from "react";
import { Link } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import Navbar from "../components/layout/Navbar.jsx";
import DocumentCard from "../components/DocumentCard.jsx";
import { deleteDocument, getDocuments } from "../api/document.api";

export default function Dashboard() {
  const queryClient = useQueryClient();
  const [filters, setFilters] = useState({ search: "", status: "" });
  const { data: documents = [], isLoading } = useQuery({ queryKey: ["documents", filters], queryFn: () => getDocuments(filters) });
  const deleteMutation = useMutation({ mutationFn: deleteDocument, onSuccess: () => { toast.success("Deleted"); queryClient.invalidateQueries({ queryKey: ["documents"] }); } });

  return <><Navbar /><main className="mx-auto max-w-7xl px-6 py-8"><div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center"><div><h1 className="text-4xl font-black">Dashboard</h1><p className="text-slate-500">Manage drafts, private documents, and published articles.</p></div><Link to="/editor" className="rounded-2xl bg-slate-900 px-5 py-3 font-semibold text-white">New Document</Link></div><div className="mb-6 grid gap-3 md:grid-cols-[1fr_220px]"><input placeholder="Search documents..." className="rounded-2xl border bg-white px-5 py-3" value={filters.search} onChange={e=>setFilters({...filters, search:e.target.value})}/><select className="rounded-2xl border bg-white px-5 py-3" value={filters.status} onChange={e=>setFilters({...filters, status:e.target.value})}><option value="">All statuses</option><option value="draft">Draft</option><option value="published">Published</option><option value="private">Private</option></select></div>{isLoading ? <p>Loading...</p> : <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{documents.map(doc => <DocumentCard key={doc._id} document={doc} onDelete={(id)=>deleteMutation.mutate(id)} />)}</div>}{!isLoading && documents.length === 0 && <div className="rounded-3xl border bg-white p-12 text-center"><h2 className="text-2xl font-bold">No documents yet</h2><p className="mt-2 text-slate-500">Create your first document and start writing.</p></div>}</main></>;
}
