import { useEffect, useState } from "react";
import PageLayout from "../layouts/PageLayout";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../utils/api";

export default function TransactionsPage() {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    apiRequest("/reports/orders", { token }).then((d) => setOrders(d.orders)).catch(() => null);
  }, []);

  return (
    <PageLayout title="Transactions">
      <div className="space-y-3">
        {orders.map((order) => (
          <div key={order.id} className="rounded bg-brand-dark p-3 text-white">
            <p>Order Id: {order.id}</p>
            <p>Status: {order.status}</p>
            <p>Total Amount: Rs.{order.totalAmount}</p>
            <p>Date: {new Date(order.createdAt).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </PageLayout>
  );
}
