import { useEffect, useState } from "react";
import PageLayout from "../../layouts/PageLayout";
import { useAuth } from "../../context/AuthContext";
import { apiRequest } from "../../utils/api";

const categories = ["Catering", "Florist", "Decoration", "Lighting"];

export default function VendorManagementPage() {
  const { token } = useAuth();
  const [vendors, setVendors] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", password: "", category: "Catering" });
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", email: "", password: "", category: "Catering" });
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");

  async function load() {
    const data = await apiRequest("/admin/vendors", { token });
    setVendors(data.vendors);
  }

  useEffect(() => {
    load().catch(() => null);
  }, []);

  async function addVendor(e) {
    e.preventDefault();
    setError("");
    setMsg("");
    if (!form.name || !form.email || !form.password || !form.category) {
      setError("All fields are mandatory.");
      return;
    }

    try {
      await apiRequest("/admin/vendors", { method: "POST", token, body: form });
      setMsg("Vendor created.");
      setForm({ name: "", email: "", password: "", category: "Catering" });
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  function startEdit(vendor) {
    setEditingId(vendor.id);
    setEditForm({ name: vendor.name, email: vendor.email, password: "", category: vendor.category || "Catering" });
  }

  async function saveEdit(id) {
    setError("");
    setMsg("");
    try {
      await apiRequest(`/admin/vendors/${id}`, { method: "PATCH", token, body: editForm });
      setMsg("Vendor updated.");
      setEditingId(null);
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteVendor(id) {
    if (!confirm("Delete this vendor?")) return;
    try {
      await apiRequest(`/admin/vendors/${id}`, { method: "DELETE", token });
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <PageLayout title="Vendor Management">
      <form className="mb-5 grid gap-3 rounded bg-brand-dark p-4 md:grid-cols-5" onSubmit={addVendor}>
        <input className="input-box" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="input-box" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="input-box" placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <select className="input-box" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <button className="btn-secondary" type="submit">Add Vendor</button>
      </form>

      {error && <p className="mb-3 text-sm text-red-600">{error}</p>}
      {msg && <p className="mb-3 text-sm text-green-700">{msg}</p>}

      <div className="space-y-3">
        {vendors.map((v) => (
          <div key={v.id} className="grid items-center gap-2 rounded bg-brand-dark p-3 text-white md:grid-cols-7">
            <p>{v.userId}</p>
            {editingId === v.id ? (
              <>
                <input className="input-box" value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} />
                <input className="input-box" value={editForm.email} onChange={(e) => setEditForm({ ...editForm, email: e.target.value })} />
                <input className="input-box" type="password" placeholder="New Password (optional)" value={editForm.password} onChange={(e) => setEditForm({ ...editForm, password: e.target.value })} />
                <select className="input-box" value={editForm.category} onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}>
                  {categories.map((c) => <option key={c}>{c}</option>)}
                </select>
                <button className="btn-secondary" onClick={() => saveEdit(v.id)}>Update</button>
                <button className="btn-secondary" onClick={() => setEditingId(null)}>Cancel</button>
              </>
            ) : (
              <>
                <p>{v.name}</p>
                <p>{v.email}</p>
                <p>{v.category}</p>
                <button className="btn-secondary" onClick={() => startEdit(v)}>Edit</button>
                <button className="btn-secondary" onClick={() => deleteVendor(v.id)}>Delete</button>
              </>
            )}
          </div>
        ))}
      </div>
    </PageLayout>
  );
}
