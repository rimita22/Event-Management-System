import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import PageLayout from "../../layouts/PageLayout";

export default function CartPage() {
  const navigate = useNavigate();
  const [items, setItems] = useState(JSON.parse(localStorage.getItem("ems_cart") || "[]"));

  const grandTotal = useMemo(
    () => items.reduce((sum, item) => sum + Number(item.productPrice) * Number(item.quantity), 0),
    [items]
  );

  function updateQty(id, qty) {
    const next = items.map((item) => (item.id === id ? { ...item, quantity: Number(qty) } : item));
    setItems(next);
    localStorage.setItem("ems_cart", JSON.stringify(next));
  }

  function remove(id) {
    const next = items.filter((item) => item.id !== id);
    setItems(next);
    localStorage.setItem("ems_cart", JSON.stringify(next));
  }

  return (
    <PageLayout title="Shopping Cart">
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="grid grid-cols-1 items-center gap-3 rounded bg-brand-dark p-3 text-white md:grid-cols-6">
            <p>{item.image}</p>
            <p>{item.productName}</p>
            <p>Rs.{item.productPrice}</p>
            <select className="input-box" value={item.quantity} onChange={(e) => updateQty(item.id, e.target.value)}>
              {[1, 2, 3, 4, 5].map((n) => <option key={n}>{n}</option>)}
            </select>
            <p>Rs.{Number(item.quantity) * Number(item.productPrice)}</p>
            <button className="btn-secondary" onClick={() => remove(item.id)}>Remove</button>
          </div>
        ))}

        <div className="rounded bg-brand-dark p-4 text-white">Grand Total: Rs.{grandTotal}</div>
        <div className="flex justify-between">
          <button className="btn-secondary" onClick={() => { setItems([]); localStorage.setItem("ems_cart", "[]"); }}>Delete All</button>
          <button className="btn-primary" onClick={() => navigate("/user/payment")}>Proceed to CheckOut</button>
        </div>
      </div>
    </PageLayout>
  );
}
