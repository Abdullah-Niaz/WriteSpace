import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/layout/Navbar.jsx";

export default function Landing() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-20">
        <section className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="mb-4 font-semibold text-blue-600">MERN Rich Text Publishing Platform</p>
            <h1 className="text-5xl font-black leading-tight md:text-7xl">Write, autosave, publish, and manage polished documents.</h1>
            <p className="mt-6 max-w-xl text-lg text-slate-600">A Notion and Medium inspired editor with authentication, documents, version history, comments, uploads, and a clean writing experience.</p>
            <div className="mt-8 flex gap-3">
              <Link to="/register" className="rounded-2xl bg-slate-900 px-6 py-3 font-semibold text-white">Start Writing</Link>
              <Link to="/login" className="rounded-2xl border px-6 py-3 font-semibold">Login</Link>
            </div>
          </motion.div>
          <div className="rounded-[2rem] border bg-white p-5 shadow-xl">
            <div className="rounded-3xl bg-slate-50 p-6">
              <div className="mb-4 h-8 w-2/3 rounded bg-slate-200" />
              <div className="space-y-3">
                <div className="h-4 rounded bg-slate-200" />
                <div className="h-4 w-5/6 rounded bg-slate-200" />
                <div className="h-32 rounded-2xl bg-white shadow-sm" />
                <div className="h-4 w-4/6 rounded bg-slate-200" />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
