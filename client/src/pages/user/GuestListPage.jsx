import { useEffect, useState } from "react";
import PageLayout from "../../layouts/PageLayout";
import { useAuth } from "../../context/AuthContext";
import { apiRequest } from "../../utils/api";

export default function GuestListPage() {
  const { token } = useAuth();
  const [guests, setGuests] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", attending: true });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  async function load() {
    const data = await apiRequest("/user/guest-list", { token });
    setGuests(data.guests);
  }

  useEffect(() => {
    load().catch(() => null);
  }, []);

  async function addGuest(e) {
    e.preventDefault();
    setError("");
    if (!form.name || !form.email) {
      setError("Name and email are mandatory.");
      return;
    }

    try {
      await apiRequest("/user/guest-list", { method: "POST", token, body: form });
      setForm({ name: "", email: "", attending: true });
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function updateGuest(guest) {
    try {
      await apiRequest(`/user/guest-list/${guest.id}`, { method: "PATCH", token, body: guest });
      setEditingId(null);
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteGuest(id) {
    if (!confirm("Delete guest?")) return;
    await apiRequest(`/user/guest-list/${id}`, { method: "DELETE", token });
    load();
  }

  return (
    <PageLayout title="Guest List">
      <form className="mb-4 grid gap-3 rounded bg-brand-dark p-4 md:grid-cols-4" onSubmit={addGuest}>
        <input className="input-box" placeholder="Guest Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="input-box" placeholder="Guest Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <label className="flex items-center gap-2 rounded bg-white px-3 py-2">
          <input type="checkbox" checked={form.attending} onChange={(e) => setForm({ ...form, attending: e.target.checked })} />
          Attending (checked = yes)
        </label>
        <button className="btn-secondary" type="submit">Add Guest</button>
      </form>

      {error && <p className="mb-2 text-sm text-red-600">{error}</p>}

      <div className="space-y-3">
        {guests.map((guest) => (
          <div key={guest.id} className="grid items-center gap-2 rounded bg-brand-dark p-3 text-white md:grid-cols-5">
            <input
              className="input-box"
              disabled={editingId !== guest.id}
              value={guest.name}
              onChange={(e) => setGuests((prev) => prev.map((g) => (g.id === guest.id ? { ...g, name: e.target.value } : g)))}
            />
            <input
              className="input-box"
              disabled={editingId !== guest.id}
              value={guest.email}
              onChange={(e) => setGuests((prev) => prev.map((g) => (g.id === guest.id ? { ...g, email: e.target.value } : g)))}
            />
            <label className="flex items-center gap-2 rounded bg-white px-3 py-2 text-black">
              <input
                type="checkbox"
                disabled={editingId !== guest.id}
                checked={Boolean(guest.attending)}
                onChange={(e) => setGuests((prev) => prev.map((g) => (g.id === guest.id ? { ...g, attending: e.target.checked } : g)))}
              />
              {guest.attending ? "Yes" : "No"}
            </label>

            {editingId === guest.id ? (
              <button className="btn-secondary" onClick={() => updateGuest(guest)}>Update</button>
            ) : (
              <button className="btn-secondary" onClick={() => setEditingId(guest.id)}>Edit</button>
            )}

            <button className="btn-secondary" onClick={() => deleteGuest(guest.id)}>Delete</button>
          </div>
        ))}
      </div>
    </PageLayout>
  );
}
