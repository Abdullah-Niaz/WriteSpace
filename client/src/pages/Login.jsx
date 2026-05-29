import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { loginUser } from "../api/auth.api";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setLoading(true);
    try { const data = await loginUser(form); localStorage.setItem("token", data.token); toast.success("Welcome back"); navigate("/dashboard"); }
    catch (error) { toast.error(error.response?.data?.message || "Login failed"); }
    finally { setLoading(false); }
  };
  return <main className="grid min-h-screen place-items-center px-6"><form onSubmit={submit} className="w-full max-w-md rounded-3xl border bg-white p-8 shadow-sm"><h1 className="text-3xl font-black">Login</h1><p className="mt-2 text-slate-500">Continue writing your documents.</p><input className="mt-6 w-full rounded-xl border px-4 py-3" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/><input type="password" className="mt-3 w-full rounded-xl border px-4 py-3" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/><button disabled={loading} className="mt-5 w-full rounded-xl bg-slate-900 py-3 font-semibold text-white">{loading ? "Loading..." : "Login"}</button><p className="mt-4 text-center text-sm">No account? <Link className="font-semibold text-blue-600" to="/register">Register</Link></p></form></main>;
}
