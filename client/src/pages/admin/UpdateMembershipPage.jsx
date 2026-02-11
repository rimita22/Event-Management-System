import { useState } from "react";
import PageLayout from "../../layouts/PageLayout";
import { useAuth } from "../../context/AuthContext";
import { apiRequest } from "../../utils/api";

export default function UpdateMembershipPage() {
  const { token } = useAuth();
  const [membershipNo, setMembershipNo] = useState("");
  const [membership, setMembership] = useState(null);
  const [action, setAction] = useState("extend_6_months");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  async function loadMembership() {
    setError("");
    setMsg("");
    if (!membershipNo.trim()) {
      setError("Membership Number is mandatory.");
      return;
    }

    try {
      const data = await apiRequest(`/admin/memberships/${membershipNo}`, { token });
      setMembership(data.membership);
    } catch (err) {
      setError(err.message);
      setMembership(null);
    }
  }

  async function updateMembership() {
    try {
      const data = await apiRequest(`/admin/memberships/${membershipNo}`, {
        method: "PATCH",
        token,
        body: { action },
      });
      setMembership(data.membership);
      setMsg("Membership updated successfully.");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <PageLayout title="Update Membership">
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <input
            className="input-box max-w-md"
            placeholder="Membership Number"
            value={membershipNo}
            onChange={(e) => setMembershipNo(e.target.value)}
          />
          <button className="btn-primary" onClick={loadMembership}>Load</button>
        </div>

        {membership && (
          <div className="space-y-3 rounded border border-slate-300 bg-white p-4">
            <p><b>Member:</b> {membership.memberName}</p>
            <p><b>Status:</b> {membership.status}</p>
            <p><b>Valid Till:</b> {membership.validTill}</p>
            <div className="flex flex-wrap gap-4">
              <label><input type="radio" name="action" value="extend_6_months" checked={action === "extend_6_months"} onChange={(e) => setAction(e.target.value)} /> Extend 6 Months</label>
              <label><input type="radio" name="action" value="extend_1_year" checked={action === "extend_1_year"} onChange={(e) => setAction(e.target.value)} /> Extend 1 Year</label>
              <label><input type="radio" name="action" value="cancel" checked={action === "cancel"} onChange={(e) => setAction(e.target.value)} /> Cancel Membership</label>
            </div>
            <button className="btn-primary" onClick={updateMembership}>Update Membership</button>
          </div>
        )}

        {error && <p className="text-sm text-red-600">{error}</p>}
        {msg && <p className="text-sm text-green-700">{msg}</p>}
      </div>
    </PageLayout>
  );
}
