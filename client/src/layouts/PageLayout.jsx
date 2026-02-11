import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function PageLayout({ title, children }) {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-100 p-4">
      <div className="page-card">
        <div className="mb-6 flex items-center justify-between">
          <Link to="/" className="btn-secondary">Home</Link>
          <h1 className="rounded bg-brand-light px-6 py-2 text-xl">{title}</h1>
          {user ? (
            <button className="btn-secondary" onClick={logout}>LogOut</button>
          ) : (
            <div className="w-[92px]" />
          )}
        </div>
        {children}
      </div>
    </div>
  );
}
