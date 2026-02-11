import { useEffect, useState } from "react";
import PageLayout from "../../layouts/PageLayout";
import { useAuth } from "../../context/AuthContext";
import { apiRequest } from "../../utils/api";

const statuses = ["Received", "Ready for Shipping", "Out For Delivery"];

export default function VendorTransactionsPage() {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [requests, setRequests] = useState([]);
  const [error, setError] = useState("");

  async function load() {
    const [o, r] = await Promise.all([
      apiRequest("/vendor/transactions", { token }),
      apiRequest("/vendor/requests", { token }),
    ]);
    setOrders(o.orders);
    setRequests(r.requests);
  }

  useEffect(() => {
    load().catch((err) => setError(err.message));
  }, []);

  async function updateStatus(id, status) {
    try {
      await apiRequest(`/vendor/transactions/${id}/status`, { method: "PATCH", token, body: { status } });
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <PageLayout title="Vendor Transactions">
      {error && <p className="mb-3 text-sm text-red-600">{error}</p>}

      <h2 className="mb-2 text-lg font-semibold">User Requests</h2>
      <div className="mb-6 space-y-3">
        {requests.map((request) => (
          <div key={request.id} className="rounded bg-brand-dark p-3 text-white">
            <p>Requested Item: {request.itemName}</p>
            <p>Message: {request.message || "-"}</p>
            <p>Status: {request.status}</p>
          </div>
        ))}
        {!requests.length && <p>No requests yet.</p>}
      </div>

      <h2 className="mb-2 text-lg font-semibold">Order Transactions</h2>
      <div className="space-y-3">
        {orders.map((order) => (
          <div key={order.id} className="rounded bg-brand-dark p-3 text-white">
            <p>Order: {order.id}</p>
            <p>Total: Rs.{order.totalAmount}</p>
            <p>Current Status: {order.status}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {statuses.map((status) => (
                <button key={status} className="btn-secondary" onClick={() => updateStatus(order.id, status)}>{status}</button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </PageLayout>
  );
}
