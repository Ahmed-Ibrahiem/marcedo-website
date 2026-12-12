import { useEffect } from "react";
import AdminHeader from "../../features/admin/layout/AdminHeader";
import { Outlet, useNavigate } from "react-router-dom";
import ProductsTableControl from "../../features/admin/products/context/ProductsTableControl";
import AdminSidebar from "../../features/admin/layout/AdminSidebar";
import { useAuthContext } from "@/features/auth/context/AuthContext";

const AdminLayout = () => {
  const { user } = useAuthContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.role.trim() !== "admin") navigate("/home");
  }, [user, navigate]);

  if (user?.role.trim() === "admin") {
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
  }
};

export default AdminLayout;
