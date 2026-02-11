import { useEffect, useMemo, useState } from "react";
import PageLayout from "../layouts/PageLayout";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../utils/api";

export default function ReportsPage() {
  const { token, user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest("/reports/orders", { token })
      .then((d) => setOrders(d.orders))
      .catch((err) => setError(err.message));
  }, []);

  const totalRevenue = useMemo(
    () => orders.reduce((sum, order) => sum + Number(order.totalAmount || 0), 0),
    [orders]
  );

  return (
    <PageLayout title={`Reports (${user?.role || ""})`}>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="mb-4 rounded bg-brand-dark p-3 text-white">
        <p>Total Orders: {orders.length}</p>
        <p>Total Amount: Rs.{totalRevenue}</p>
      </div>
      <div className="space-y-3">
        {orders.map((order) => (
          <div key={order.id} className="rounded bg-brand-dark p-3 text-white">
            <p>Order: {order.id}</p>
            <p>Status: {order.status}</p>
            <p>Total: Rs.{order.totalAmount}</p>
            <p>Name: {order?.details?.name || "-"}</p>
            <p>Email: {order?.details?.email || "-"}</p>
          </div>
        ))}
      </div>
    </PageLayout>
  );
}
