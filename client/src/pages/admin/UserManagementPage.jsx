import { useEffect, useState } from "react";
import PageLayout from "../../layouts/PageLayout";
import { useAuth } from "../../context/AuthContext";
import { apiRequest } from "../../utils/api";

export default function UserManagementPage() {
  const { token } = useAuth();
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");

  async function load() {
    const data = await apiRequest("/admin/users", { token });
    setUsers(data.users);
  }

  useEffect(() => {
    load().catch(() => null);
  }, []);

  async function addUser(e) {
    e.preventDefault();
    setError("");
    setMsg("");
    if (!form.name || !form.email || !form.password) {
      setError("All fields are mandatory.");
      return;
    }

    try {
      await apiRequest("/admin/users", { method: "POST", token, body: form });
      setMsg("User created.");
      setForm({ name: "", email: "", password: "" });
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  function startEdit(user) {
    setEditingId(user.id);
    setEditForm({ name: user.name, email: user.email, password: "" });
  }

  async function saveEdit(id) {
    setError("");
    setMsg("");
    try {
      await apiRequest(`/admin/users/${id}`, { method: "PATCH", token, body: editForm });
      setMsg("User updated.");
      setEditingId(null);
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteUser(id) {
    if (!confirm("Delete this user?")) return;
    try {
      await apiRequest(`/admin/users/${id}`, { method: "DELETE", token });
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <PageLayout title="User Management">
      <form className="mb-5 grid gap-3 rounded bg-brand-dark p-4 md:grid-cols-4" onSubmit={addUser}>
        <input className="input-box" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="input-box" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="input-box" placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button className="btn-secondary" type="submit">Add User</button>
      </form>

      {error && <p className="mb-3 text-sm text-red-600">{error}</p>}
      {msg && <p className="mb-3 text-sm text-green-700">{msg}</p>}

      <div className="space-y-3">
        {users.map((u) => (
          <div key={u.id} className="grid items-center gap-2 rounded bg-brand-dark p-3 text-white md:grid-cols-6">
            <p>{u.userId}</p>
            {editingId === u.id ? (
              <>
                <input className="input-box" value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} />
                <input className="input-box" value={editForm.email} onChange={(e) => setEditForm({ ...editForm, email: e.target.value })} />
                <input className="input-box" type="password" placeholder="New Password (optional)" value={editForm.password} onChange={(e) => setEditForm({ ...editForm, password: e.target.value })} />
                <button className="btn-secondary" onClick={() => saveEdit(u.id)}>Update</button>
                <button className="btn-secondary" onClick={() => setEditingId(null)}>Cancel</button>
              </>
            ) : (
              <>
                <p>{u.name}</p>
                <p>{u.email}</p>
                <p>User</p>
                <button className="btn-secondary" onClick={() => startEdit(u)}>Edit</button>
                <button className="btn-secondary" onClick={() => deleteUser(u.id)}>Delete</button>
              </>
            )}
          </div>
        ))}
      </div>
    </PageLayout>
  );
}
