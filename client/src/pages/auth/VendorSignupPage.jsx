import { useState } from "react";
import { Link } from "react-router-dom";
import FormField from "../../components/FormField";
import { apiRequest } from "../../utils/api";

const categories = ["Catering", "Florist", "Decoration", "Lighting"];

export default function VendorSignupPage() {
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

    if (!form.name || !form.email || !form.password || !form.category) {
      setError("All fields are mandatory.");
      return;
    }

    try {
      const data = await apiRequest("/auth/vendor-signup", { method: "POST", body: form });
      setMsg(`Vendor created. Login Id: ${data.vendor.userId}`);
      setForm({ name: "", email: "", password: "", category: "Catering" });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="min-h-screen p-6">
      <div className="page-card max-w-4xl">
        <h1 className="mb-8 rounded bg-brand-light p-3 text-center text-2xl">Vendor Sign Up</h1>
        <form className="space-y-4" onSubmit={onSubmit}>
          <FormField label="Name" name="name" value={form.name} onChange={onChange} />
          <FormField label="Email" name="email" value={form.email} onChange={onChange} />
          <FormField label="Password" name="password" type="password" value={form.password} onChange={onChange} />
          <div className="grid grid-cols-1 gap-2 md:grid-cols-[180px_1fr] md:items-center">
            <label className="label-box">Category</label>
            <select name="category" className="input-box" value={form.category} onChange={onChange}>
              {categories.map((cat) => <option key={cat}>{cat}</option>)}
            </select>
          </div>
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
