import { Link } from "react-router-dom";
import PageLayout from "../../layouts/PageLayout";

export default function AdminDashboard() {
  return (
    <PageLayout title="Welcome Admin">
      <div className="grid gap-4 md:grid-cols-2">
        <Link className="btn-secondary text-center" to="/admin/maintenance">Maintain User/Vendor</Link>
        <Link className="btn-secondary text-center" to="/reports">Reports</Link>
        <Link className="btn-secondary text-center" to="/transactions">Transactions</Link>
      </div>
    </PageLayout>
  );
}
