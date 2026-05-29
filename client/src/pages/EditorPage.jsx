import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import RichTextEditor from "../components/editor/RichTextEditor.jsx";
import { createDocument, getDocument, publishDocument, updateDocument } from "../api/document.api";
import { countWords, excerptFromText, readingTime } from "../utils/editorStats";

const emptyContent = { type: "doc", content: [{ type: "paragraph" }] };

export default function EditorPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const saveTimer = useRef(null);
  const [documentId, setDocumentId] = useState(id || null);
  const [title, setTitle] = useState("Untitled Document");
  const [tags, setTags] = useState("");
  const [category, setCategory] = useState("General");
  const [content, setContent] = useState({ json: emptyContent, html: "<p></p>", text: "" });
  const [saveStatus, setSaveStatus] = useState("Idle");

  const { data: existingDoc } = useQuery({ queryKey: ["document", id], queryFn: () => getDocument(id), enabled: Boolean(id) });

  useEffect(() => {
    if (!existingDoc) return;
    setDocumentId(existingDoc._id); setTitle(existingDoc.title); setTags(existingDoc.tags?.join(", ") || ""); setCategory(existingDoc.category || "General"); setContent({ json: existingDoc.contentJSON, html: existingDoc.contentHTML, text: "" });
  }, [existingDoc]);

  const createMutation = useMutation({ mutationFn: createDocument, onSuccess: (doc) => { setDocumentId(doc._id); window.history.replaceState(null, "", `/editor/${doc._id}`); setSaveStatus("Saved"); queryClient.invalidateQueries({ queryKey: ["documents"] }); } });
  const updateMutation = useMutation({ mutationFn: updateDocument, onSuccess: () => { setSaveStatus("Saved"); queryClient.invalidateQueries({ queryKey: ["documents"] }); } });
  const publishMutation = useMutation({ mutationFn: publishDocument, onSuccess: (doc) => { toast.success(doc.status === "published" ? "Published" : "Status updated"); queryClient.invalidateQueries({ queryKey: ["documents"] }); } });

  const payload = () => ({ title, excerpt: excerptFromText(content.text || ""), contentJSON: content.json, contentHTML: content.html, tags: tags.split(",").map(t=>t.trim()).filter(Boolean), category, wordCount: countWords(content.text), readingTime: readingTime(content.text) });

  const save = () => {
    if (!title.trim()) return;
    setSaveStatus("Saving...");
    if (!documentId) createMutation.mutate(payload());
    else updateMutation.mutate({ id: documentId, payload: payload() });
  };

  useEffect(() => {
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      const hasContent = title !== "Untitled Document" || content.text.trim().length > 0;
      if (hasContent) save();
    }, 1400);
    return () => clearTimeout(saveTimer.current);
  }, [title, tags, category, content.html]);

  return <main className="min-h-screen bg-slate-50 px-4 py-6"><div className="mx-auto max-w-6xl"><div className="mb-5 flex flex-wrap items-center justify-between gap-3"><Link to="/dashboard" className="font-semibold text-slate-600">← Dashboard</Link><div className="flex items-center gap-3"><span className="text-sm text-slate-500">{saveStatus}</span><button onClick={save} className="rounded-xl border bg-white px-4 py-2 font-semibold">Save now</button><button disabled={!documentId} onClick={() => publishMutation.mutate({ id: documentId, status: "published" })} className="rounded-xl bg-slate-900 px-4 py-2 font-semibold text-white disabled:opacity-50">Publish</button>{existingDoc?.slug && <button onClick={()=>navigate(`/article/${existingDoc.slug}`)} className="rounded-xl border bg-white px-4 py-2 font-semibold">Preview</button>}</div></div><section className="mb-5 rounded-3xl border bg-white p-6 shadow-sm"><input value={title} onChange={e=>setTitle(e.target.value)} className="w-full bg-transparent text-4xl font-black outline-none md:text-6xl" placeholder="Untitled Document"/><div className="mt-5 grid gap-3 md:grid-cols-2"><input value={tags} onChange={e=>setTags(e.target.value)} className="rounded-xl border px-4 py-3" placeholder="Tags: react, mern, writing"/><input value={category} onChange={e=>setCategory(e.target.value)} className="rounded-xl border px-4 py-3" placeholder="Category"/></div><p className="mt-3 text-sm text-slate-500">{countWords(content.text)} words · {readingTime(content.text)} min read</p></section><RichTextEditor content={content.json} onChange={setContent}/></div></main>;
}
