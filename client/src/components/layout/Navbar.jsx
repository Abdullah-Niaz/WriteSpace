import { Link, useNavigate } from "react-router-dom";
import { PenLine } from "lucide-react";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const logout = () => { localStorage.removeItem("token"); navigate("/login"); };

  return (
    <header className="border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-black"><PenLine /> WriteSpace</Link>
        <nav className="flex items-center gap-3">
          {token ? <><Link to="/dashboard" className="font-medium">Dashboard</Link><button onClick={logout} className="rounded-xl bg-slate-900 px-4 py-2 text-white">Logout</button></> : <><Link to="/login">Login</Link><Link to="/register" className="rounded-xl bg-slate-900 px-4 py-2 text-white">Get Started</Link></>}
        </nav>
      </div>
    </header>
  );
}
