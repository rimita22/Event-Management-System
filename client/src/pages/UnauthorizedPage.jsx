import { Link } from "react-router-dom";

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen p-6">
      <div className="page-card max-w-xl text-center">
        <h1 className="text-2xl">Unauthorized</h1>
        <p className="my-3">You do not have access to this module.</p>
        <Link className="btn-secondary" to="/">Go Home</Link>
      </div>
    </div>
  );
}
