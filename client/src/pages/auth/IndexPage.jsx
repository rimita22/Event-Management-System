import { Link } from "react-router-dom";

export default function IndexPage() {
  return (
    <div className="min-h-screen p-6">
      <div className="page-card max-w-3xl text-center">
        <h1 className="mb-8 rounded bg-brand-light p-3 text-2xl">Event Management System</h1>
        <div className="grid gap-4 md:grid-cols-3">
          <Link className="btn-primary" to="/login?role=admin">Admin Login</Link>
          <Link className="btn-primary" to="/login?role=vendor">Vendor Login</Link>
          <Link className="btn-primary" to="/login?role=user">User Login</Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <Link className="btn-secondary" to="/signup?role=admin">Admin Sign Up</Link>
          <Link className="btn-secondary" to="/signup?role=vendor">Vendor Sign Up</Link>
          <Link className="btn-secondary" to="/signup?role=user">User Sign Up</Link>
        </div>
      </div>
    </div>
  );
}
