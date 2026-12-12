import SalesOverview from "../../features/admin/dashboard/components/SalesOverview.jsx";
import OrderOverview from "../../features/admin/dashboard/components/OrderOverview.jsx";
import LowStockProducts from "../../features/admin/dashboard/components/LowStockProducts.jsx";
import RecentOrder from "../../features/admin/dashboard/components/RecentOrder.jsx";
import TopSellingProducts from "../../features/admin/dashboard/components/TopSellingProducts.jsx";
import NewCustomers from "../../features/admin/dashboard/components/NewCustomers.jsx";
import DashboardStats from "@/features/admin/dashboard/components/DashboardStats.jsx";

const Dashboard = () => {


  return (
    <main className=" flex flex-col gap-2.5 h-full">
     
      {/* Start stats cards */}
      <DashboardStats  />
      {/* Start Statistics area */}
      <div className="statistics-area flex flex-col xl:flex-row gap-2.5 flex-wrap">
        <SalesOverview />
        <OrderOverview />
        <LowStockProducts />
      </div>
      {/* Start Queck info */}
      <div className="grid grid-cols-1 2xl:grid-cols-3 gap-2.5 flex-wrap grow">
        <RecentOrder />
        <TopSellingProducts />
        <NewCustomers />
      </div>
    </main>
  );
};

export default Dashboard;
