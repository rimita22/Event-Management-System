import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import PageLayout from "../../layouts/PageLayout";
import { useAuth } from "../../context/AuthContext";
import { apiRequest } from "../../utils/api";

export default function PaymentPage() {
  const { token } = useAuth();
  const navigate = useNavigate();
  const items = JSON.parse(localStorage.getItem("ems_cart") || "[]");
  const total = useMemo(() => items.reduce((sum, item) => sum + Number(item.productPrice) * Number(item.quantity), 0), [items]);

  const [form, setForm] = useState({
    name: "",
    number: "",
    email: "",
    paymentMethod: "Cash",
    address: "",
    state: "",
    city: "",
    pinCode: "",
  });
  const [error, setError] = useState("");

  async function placeOrder(e) {
    e.preventDefault();
    setError("");
    const required = Object.values(form).every(Boolean);
    if (!required) {
      setError("All fields are mandatory.");
      return;
    }

    try {
      const data = await apiRequest("/user/orders", {
        method: "POST",
        token,
        body: { items, totalAmount: total, details: form },
      });
      localStorage.setItem("ems_last_order", JSON.stringify(data.order));
      localStorage.setItem("ems_cart", "[]");
      navigate("/user/order-success");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <PageLayout title="Payment">
      <form className="grid gap-4 md:grid-cols-2" onSubmit={placeOrder}>
        <input className="input-box" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="input-box" placeholder="Number" value={form.number} onChange={(e) => setForm({ ...form, number: e.target.value })} />
        <input className="input-box" placeholder="E-mail" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <select className="input-box" value={form.paymentMethod} onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}>
          <option>Cash</option>
          <option>UPI</option>
        </select>
        <input className="input-box" placeholder="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        <input className="input-box" placeholder="State" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
        <input className="input-box" placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
        <input className="input-box" placeholder="Pin Code" value={form.pinCode} onChange={(e) => setForm({ ...form, pinCode: e.target.value })} />

        <div className="md:col-span-2 rounded bg-brand-dark p-3 text-white">Total Amount: Rs.{total}</div>
        {error && <p className="text-sm text-red-600 md:col-span-2">{error}</p>}
        <button className="btn-primary md:col-span-2" type="submit">Order Now</button>
      </form>
    </PageLayout>
  );
}
