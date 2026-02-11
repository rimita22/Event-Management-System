import { useEffect, useState } from "react";
import PageLayout from "../../layouts/PageLayout";
import { useAuth } from "../../context/AuthContext";
import { apiRequest } from "../../utils/api";

export default function VendorItemsPage() {
  const { token } = useAuth();
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ productName: "", productPrice: "", image: "" });
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ productName: "", productPrice: "", image: "" });
  const [error, setError] = useState("");

  async function load() {
    const data = await apiRequest("/vendor/products", { token });
    setItems(data.products);
  }

  useEffect(() => {
    load().catch(() => null);
  }, []);

  async function addItem(e) {
    e.preventDefault();
    setError("");
    if (!form.productName || !form.productPrice || !form.image) {
      setError("All fields are mandatory.");
      return;
    }

    try {
      await apiRequest("/vendor/products", { method: "POST", token, body: form });
      setForm({ productName: "", productPrice: "", image: "" });
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  function startEdit(item) {
    setEditingId(item.id);
    setEditForm({ productName: item.productName, productPrice: item.productPrice, image: item.image });
  }

  async function saveEdit(id) {
    try {
      await apiRequest(`/vendor/products/${id}`, { method: "PATCH", token, body: editForm });
      setEditingId(null);
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function removeItem(id) {
    await apiRequest(`/vendor/products/${id}`, { method: "DELETE", token });
    load();
  }

  return (
    <PageLayout title="Product Status">
      <div className="grid gap-6 md:grid-cols-2">
        <form className="space-y-3 rounded bg-brand-dark p-4" onSubmit={addItem}>
          <input className="input-box" placeholder="Product Name" value={form.productName} onChange={(e) => setForm({ ...form, productName: e.target.value })} />
          <input className="input-box" placeholder="Product Price" type="number" value={form.productPrice} onChange={(e) => setForm({ ...form, productPrice: e.target.value })} />
          <input className="input-box" placeholder="Product Image" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
          <button className="btn-secondary" type="submit">Add Product</button>
          {error && <p className="text-sm text-red-300">{error}</p>}
        </form>

        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="grid items-center gap-2 rounded bg-brand-dark p-3 text-white md:grid-cols-5">
              {editingId === item.id ? (
                <>
                  <input className="input-box" value={editForm.productName} onChange={(e) => setEditForm({ ...editForm, productName: e.target.value })} />
                  <input className="input-box" type="number" value={editForm.productPrice} onChange={(e) => setEditForm({ ...editForm, productPrice: e.target.value })} />
                  <input className="input-box" value={editForm.image} onChange={(e) => setEditForm({ ...editForm, image: e.target.value })} />
                  <button className="btn-secondary" onClick={() => saveEdit(item.id)}>Update</button>
                  <button className="btn-secondary" onClick={() => setEditingId(null)}>Cancel</button>
                </>
              ) : (
                <>
                  <p>{item.productName}</p>
                  <p>Rs.{item.productPrice}</p>
                  <p>{item.image}</p>
                  <button className="btn-secondary" onClick={() => startEdit(item)}>Edit</button>
                  <button className="btn-secondary" onClick={() => removeItem(item.id)}>Delete</button>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
