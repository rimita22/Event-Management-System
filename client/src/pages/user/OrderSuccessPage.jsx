import { Link } from "react-router-dom";
import PageLayout from "../../layouts/PageLayout";

export default function OrderSuccessPage() {
  const order = JSON.parse(localStorage.getItem("ems_last_order") || "{}");

  return (
    <PageLayout title="THANK YOU">
      <div className="mx-auto max-w-lg space-y-3 rounded bg-brand-dark p-5 text-white">
        <p>Total Amount: Rs.{order.totalAmount || 0}</p>
        <p>Name: {order?.details?.name || "-"}</p>
        <p>Number: {order?.details?.number || "-"}</p>
        <p>E-mail: {order?.details?.email || "-"}</p>
        <p>Payment Method: {order?.details?.paymentMethod || "-"}</p>
        <Link className="btn-secondary inline-block" to="/user/vendors">Continue Shopping</Link>
      </div>
    </PageLayout>
  );
}
