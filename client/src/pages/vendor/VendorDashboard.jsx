import { Link } from "react-router-dom";
import PageLayout from "../../layouts/PageLayout";

export default function VendorDashboard() {
  return (
    <PageLayout title="Welcome Vendor">
      <div className="grid gap-4 md:grid-cols-3">
        <Link className="btn-primary text-center" to="/vendor/items">Your Item</Link>
        <Link className="btn-primary text-center" to="/vendor/items">Add New Item</Link>
        <Link className="btn-primary text-center" to="/vendor/transactions">Transaction</Link>
      </div>
    </PageLayout>
  );
}
