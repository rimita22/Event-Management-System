import { useState } from "react";
import PageLayout from "../../layouts/PageLayout";
import { useAuth } from "../../context/AuthContext";
import { apiRequest } from "../../utils/api";
import FormField from "../../components/FormField";

export default function AddMembershipPage() {
  const { token } = useAuth();
  const [form, setForm] = useState({ membershipNo: "", memberName: "", email: "", vendorId: "", duration: "6_months" });
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  function onChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setMsg("");

    if (!form.membershipNo || !form.memberName || !form.email || !form.vendorId || !form.duration) {
      setError("All fields are mandatory.");
      return;
    }

    try {
      await apiRequest("/admin/memberships", { method: "POST", token, body: form });
      setMsg("Membership added successfully.");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <PageLayout title="Add Membership">
      <form className="space-y-4" onSubmit={onSubmit}>
        <FormField label="Membership No" name="membershipNo" value={form.membershipNo} onChange={onChange} />
        <FormField label="Member Name" name="memberName" value={form.memberName} onChange={onChange} />
        <FormField label="Email" name="email" value={form.email} onChange={onChange} />
        <FormField label="Vendor Id" name="vendorId" value={form.vendorId} onChange={onChange} />

        <div className="grid gap-2 md:grid-cols-[180px_1fr] md:items-center">
          <p className="label-box">Duration</p>
          <div className="flex flex-wrap gap-4 rounded border border-slate-300 bg-white p-3">
            <label><input type="radio" name="duration" value="6_months" checked={form.duration === "6_months"} onChange={onChange} /> 6 Months</label>
            <label><input type="radio" name="duration" value="1_year" checked={form.duration === "1_year"} onChange={onChange} /> 1 Year</label>
            <label><input type="radio" name="duration" value="2_years" checked={form.duration === "2_years"} onChange={onChange} /> 2 Years</label>
          </div>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}
        {msg && <p className="text-sm text-green-700">{msg}</p>}
        <button className="btn-primary" type="submit">Add Membership</button>
      </form>
    </PageLayout>
  );
}
