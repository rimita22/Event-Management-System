import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen p-6">
      <div className="page-card max-w-xl text-center">
        <h1 className="text-2xl">Page Not Found</h1>
        <Link className="btn-secondary mt-4 inline-block" to="/">Back to Home</Link>
      </div>
    </div>
  );
}
