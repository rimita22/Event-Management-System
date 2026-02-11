import { Link } from "react-router-dom";
import PageLayout from "../../layouts/PageLayout";

export default function UserDashboard() {
  return (
    <PageLayout title="WELCOME USER">
      <div className="grid gap-4 md:grid-cols-4">
        <Link to="/user/vendors" className="btn-primary text-center">Vendor</Link>
        <Link to="/user/cart" className="btn-primary text-center">Cart</Link>
        <Link to="/user/guest-list" className="btn-primary text-center">Guest List</Link>
        <Link to="/user/order-status" className="btn-primary text-center">Order Status</Link>
        <Link to="/transactions" className="btn-primary text-center">Transactions</Link>
      </div>
    </PageLayout>
  );
}
