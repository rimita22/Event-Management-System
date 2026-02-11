import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";
import IndexPage from "../pages/auth/IndexPage";
import LoginPage from "../pages/auth/LoginPage";
import SignupPage from "../pages/auth/SignupPage";
import AdminDashboard from "../pages/admin/AdminDashboard";
import MaintenanceMenuPage from "../pages/admin/MaintenanceMenuPage";
import AddMembershipPage from "../pages/admin/AddMembershipPage";
import UpdateMembershipPage from "../pages/admin/UpdateMembershipPage";
import UserManagementPage from "../pages/admin/UserManagementPage";
import VendorManagementPage from "../pages/admin/VendorManagementPage";
import VendorDashboard from "../pages/vendor/VendorDashboard";
import VendorItemsPage from "../pages/vendor/VendorItemsPage";
import VendorTransactionsPage from "../pages/vendor/VendorTransactionsPage";
import UserDashboard from "../pages/user/UserDashboard";
import VendorListPage from "../pages/user/VendorListPage";
import VendorProductsPage from "../pages/user/VendorProductsPage";
import CartPage from "../pages/user/CartPage";
import PaymentPage from "../pages/user/PaymentPage";
import OrderSuccessPage from "../pages/user/OrderSuccessPage";
import OrderStatusPage from "../pages/user/OrderStatusPage";
import GuestListPage from "../pages/user/GuestListPage";
import UnauthorizedPage from "../pages/UnauthorizedPage";
import NotFoundPage from "../pages/NotFoundPage";
import ReportsPage from "../pages/ReportsPage";
import TransactionsPage from "../pages/TransactionsPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<IndexPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/vendor-signup" element={<Navigate to="/signup?role=vendor" replace />} />
      <Route path="/unauthorized" element={<UnauthorizedPage />} />

      <Route element={<ProtectedRoute roles={["admin"]} />}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/maintenance" element={<MaintenanceMenuPage />} />
        <Route path="/admin/membership/add" element={<AddMembershipPage />} />
        <Route path="/admin/membership/update" element={<UpdateMembershipPage />} />
        <Route path="/admin/users" element={<UserManagementPage />} />
        <Route path="/admin/vendors" element={<VendorManagementPage />} />
      </Route>

      <Route element={<ProtectedRoute roles={["vendor"]} />}>
        <Route path="/vendor" element={<VendorDashboard />} />
        <Route path="/vendor/items" element={<VendorItemsPage />} />
        <Route path="/vendor/transactions" element={<VendorTransactionsPage />} />
      </Route>

      <Route element={<ProtectedRoute roles={["user"]} />}>
        <Route path="/user" element={<UserDashboard />} />
        <Route path="/user/vendors" element={<VendorListPage />} />
        <Route path="/user/vendors/:vendorId/products" element={<VendorProductsPage />} />
        <Route path="/user/cart" element={<CartPage />} />
        <Route path="/user/payment" element={<PaymentPage />} />
        <Route path="/user/order-success" element={<OrderSuccessPage />} />
        <Route path="/user/order-status" element={<OrderStatusPage />} />
        <Route path="/user/guest-list" element={<GuestListPage />} />
      </Route>

      <Route element={<ProtectedRoute roles={["admin", "user"]} />}>
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/transactions" element={<TransactionsPage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
      <Route path="/index" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
