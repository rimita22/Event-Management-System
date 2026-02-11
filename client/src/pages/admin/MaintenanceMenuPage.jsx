import { Link } from "react-router-dom";
import PageLayout from "../../layouts/PageLayout";

export default function MaintenanceMenuPage() {
  return (
    <PageLayout title="Maintenance Menu (Admin only)">
      <div className="grid gap-3 md:grid-cols-2">
        <Link className="btn-secondary text-center" to="/admin/membership/add">Membership Add</Link>
        <Link className="btn-secondary text-center" to="/admin/membership/update">Membership Update</Link>
        <Link className="btn-secondary text-center" to="/admin/users">User Management</Link>
        <Link className="btn-secondary text-center" to="/admin/vendors">Vendor Management</Link>
      </div>
    </PageLayout>
  );
}
