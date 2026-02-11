import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PageLayout from "../../layouts/PageLayout";
import { useAuth } from "../../context/AuthContext";
import { apiRequest } from "../../utils/api";

const categories = ["Catering", "Florist", "Decoration", "Lighting"];

export default function VendorListPage() {
  const { token } = useAuth();
  const [category, setCategory] = useState("Florist");
  const [vendors, setVendors] = useState([]);

  useEffect(() => {
    apiRequest(`/user/vendors?category=${category}`, { token }).then((d) => setVendors(d.vendors)).catch(() => null);
  }, [category]);

  return (
    <PageLayout title={`Vendor - ${category}`}>
      <div className="mb-4">
        <select className="input-box max-w-xs" value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        {vendors.map((vendor) => (
          <div key={vendor.id} className="rounded-3xl bg-brand-dark p-4 text-white">
            <p>{vendor.name}</p>
            <p className="my-3 text-sm">{vendor.email}</p>
            <Link className="btn-secondary" to={`/user/vendors/${vendor.id}/products`}>Shop Item</Link>
          </div>
        ))}
      </div>
    </PageLayout>
  );
}
