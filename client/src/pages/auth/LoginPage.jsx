import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import FormField from "../../components/FormField";
import { useAuth } from "../../context/AuthContext";

export default function LoginPage() {
  const [params] = useSearchParams();
  const role = params.get("role") || "user";
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "", role });
  const [error, setError] = useState("");

  function onChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value, role }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    if (!form.email.trim() || !form.password.trim()) {
      setError("Email and Password are mandatory.");
      return;
    }

    try {
      const user = await login(form);
      if (user.role === "admin") navigate("/admin");
      else if (user.role === "vendor") navigate("/vendor");
      else navigate("/user");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="min-h-screen p-6">
      <div className="page-card max-w-3xl">
        <h1 className="mb-8 rounded bg-brand-light p-3 text-center text-2xl">Event Management System - {role.toUpperCase()}</h1>
        <form className="space-y-4" onSubmit={onSubmit}>
          <FormField label="Email" name="email" value={form.email} onChange={onChange} />
          <FormField label="Password" name="password" type="password" value={form.password} onChange={onChange} />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <div className="flex justify-center gap-4">
            <button type="button" className="btn-secondary" onClick={() => navigate("/")}>Cancel</button>
            <button type="submit" className="btn-primary">Login</button>
          </div>
        </form>
      </div>
    </div>
  );
}
