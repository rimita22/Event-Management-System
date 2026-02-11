import { useEffect, useState } from "react";
import PageLayout from "../../layouts/PageLayout";
import { useAuth } from "../../context/AuthContext";
import { apiRequest } from "../../utils/api";

export default function OrderStatusPage() {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    apiRequest("/user/orders", { token }).then((d) => setOrders(d.orders)).catch(() => null);
  }, []);

  return (
    <PageLayout title="User Order Status">
      <div className="space-y-3">
        {orders.map((order) => (
          <div key={order.id} className="grid grid-cols-1 gap-3 rounded bg-brand-dark p-3 text-white md:grid-cols-4">
            <p>{order.details.name}</p>
            <p>{order.details.email}</p>
            <p>{order.details.address}</p>
            <p>{order.status}</p>
          </div>
        ))}
      </div>
    </PageLayout>
  );
}
