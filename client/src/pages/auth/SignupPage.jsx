import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import FormField from "../../components/FormField";
import { apiRequest } from "../../utils/api";

const roleConfig = {
  admin: { endpoint: "/auth/admin-signup", title: "Admin Sign Up" },
  user: { endpoint: "/auth/user-signup", title: "User Sign Up" },
  vendor: { endpoint: "/auth/vendor-signup", title: "Vendor Sign Up" },
};

const categories = ["Catering", "Florist", "Decoration", "Lighting"];

export default function SignupPage() {
  const [params] = useSearchParams();
  const role = params.get("role") || "user";
  const config = useMemo(() => roleConfig[role] || roleConfig.user, [role]);

  const [form, setForm] = useState({ name: "", email: "", password: "", category: "Catering" });
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  function onChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setMsg("");
    setError("");

    const payload = {
      name: form.name,
      email: form.email,
      password: form.password,
      ...(role === "vendor" ? { category: form.category } : {}),
    };

    if (!payload.name || !payload.email || !payload.password || (role === "vendor" && !payload.category)) {
      setError("All fields are mandatory.");
      return;
    }

    try {
      await apiRequest(config.endpoint, { method: "POST", body: payload });
      setMsg(`${role.toUpperCase()} signup successful. You can login now.`);
      setForm({ name: "", email: "", password: "", category: "Catering" });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="min-h-screen p-6">
      <div className="page-card max-w-4xl">
        <h1 className="mb-8 rounded bg-brand-light p-3 text-center text-2xl">{config.title}</h1>
        <form className="space-y-4" onSubmit={onSubmit}>
          <FormField label="Name" name="name" value={form.name} onChange={onChange} />
          <FormField label="Email" name="email" value={form.email} onChange={onChange} />
          <FormField label="Password" name="password" type="password" value={form.password} onChange={onChange} />

          {role === "vendor" && (
            <div className="grid grid-cols-1 gap-2 md:grid-cols-[180px_1fr] md:items-center">
              <label className="label-box">Category</label>
              <select name="category" className="input-box" value={form.category} onChange={onChange}>
                {categories.map((cat) => <option key={cat}>{cat}</option>)}
              </select>
            </div>
          )}

          {error && <p className="text-sm text-red-600">{error}</p>}
          {msg && <p className="text-sm text-green-700">{msg}</p>}
          <div className="flex items-center justify-center gap-4">
            <button className="btn-primary" type="submit">Sign Up</button>
            <Link to="/" className="btn-secondary">Back</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
