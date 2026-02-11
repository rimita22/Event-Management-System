import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import PageLayout from "../../layouts/PageLayout";
import { useAuth } from "../../context/AuthContext";
import { apiRequest } from "../../utils/api";

export default function VendorProductsPage() {
  const { vendorId } = useParams();
  const { token } = useAuth();
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest(`/user/vendors/${vendorId}/products`, { token }).then((d) => setProducts(d.products)).catch(() => null);
  }, [vendorId]);

  function addToCart(product) {
    const current = JSON.parse(localStorage.getItem("ems_cart") || "[]");
    const existing = current.find((item) => item.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      current.push({ ...product, quantity: 1 });
    }
    localStorage.setItem("ems_cart", JSON.stringify(current));
    alert("Added to cart");
  }

  async function requestItem() {
    const itemName = prompt("Enter requested item name");
    if (!itemName) return;
    const message = prompt("Message for vendor (optional)") || "";

    try {
      await apiRequest("/user/requests", {
        method: "POST",
        token,
        body: { vendorId, itemName, message },
      });
      alert("Request sent to vendor");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <PageLayout title="Products">
      {error && <p className="mb-3 text-sm text-red-600">{error}</p>}
      <div className="mb-3">
        <button className="btn-secondary" onClick={requestItem}>Request Item</button>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        {products.map((product) => (
          <div key={product.id} className="rounded-3xl bg-brand-dark p-4 text-white">
            <p>{product.productName}</p>
            <p className="my-3">Rs.{product.productPrice}</p>
            <div className="flex gap-2">
              <button className="btn-secondary" onClick={() => addToCart(product)}>Add to Cart</button>
              <button className="btn-secondary" onClick={requestItem}>Request</button>
            </div>
          </div>
        ))}
      </div>
    </PageLayout>
  );
}
