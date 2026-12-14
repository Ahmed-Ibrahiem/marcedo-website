import { Navigate, Outlet } from "react-router-dom";
import AdminHeader from "@/features/admin/layout/AdminHeader";
import AdminSidebar from "@/features/admin/layout/AdminSidebar";
import ProductsTableControl from "@/features/admin/products/context/ProductsTableControl";
import LoadingScreen from "@/components/ui/loading/LoadingScreen";
import { useAuthContext } from "@/features/auth/context/AuthContext";

const AdminLayout = () => {
  const { user, is_loading } = useAuthContext();

  // Wait for Firebase to resolve the session before deciding anything,
  // otherwise a refresh on /admin would redirect a real admin away
  if (is_loading) return <LoadingScreen />;

  // Safe check: works even if user or role is missing
  const isAdmin = user?.role?.trim() === "admin";

  // Not an admin (or not logged in): send to home without keeping /admin in history
  if (!isAdmin) return <Navigate to="/home" replace />;

  return (
    <div className="admin-dashboard bg-[#f5f7f9] flex flex-col min-h-screen">
      <AdminHeader />
      <main className="lg:grid xl:grid-cols-[200px_1fr] flex-1 ">
        <AdminSidebar />
        <section className="p-2.5 ">
          <ProductsTableControl>
            <Outlet />
          </ProductsTableControl>
        </section>
      </main>
    </div>
  );
};

export default AdminLayout;