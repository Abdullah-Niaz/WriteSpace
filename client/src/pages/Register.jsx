import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { registerUser } from "../api/auth.api";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setLoading(true);
    try { const data = await registerUser(form); localStorage.setItem("token", data.token); toast.success("Account created"); navigate("/dashboard"); }
    catch (error) { toast.error(error.response?.data?.message || "Registration failed"); }
    finally { setLoading(false); }
  };
  return <main className="grid min-h-screen place-items-center px-6"><form onSubmit={submit} className="w-full max-w-md rounded-3xl border bg-white p-8 shadow-sm"><h1 className="text-3xl font-black">Create account</h1><p className="mt-2 text-slate-500">Start your writing workspace.</p><input className="mt-6 w-full rounded-xl border px-4 py-3" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/><input className="mt-3 w-full rounded-xl border px-4 py-3" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/><input type="password" className="mt-3 w-full rounded-xl border px-4 py-3" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/><button disabled={loading} className="mt-5 w-full rounded-xl bg-slate-900 py-3 font-semibold text-white">{loading ? "Loading..." : "Register"}</button><p className="mt-4 text-center text-sm">Have an account? <Link className="font-semibold text-blue-600" to="/login">Login</Link></p></form></main>;
}
