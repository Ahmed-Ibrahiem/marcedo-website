import Cart_popup from "@/features/cart/components/CartPopup";
import QuickViewPopup from "@/features/products/components/QuickViewPopup";
import UserProfilePopup from "@/features/auth/components/UserProfilePopup";
import Custom_message_toast from "@/components/ui/coming-soon/CustomMessageToast";
import LoadingScreen from "@/components/ui/loading/LoadingScreen";
import Scroll_button from "@/components/ui/ScrollButton";
import { useAuthContext } from "@/features/auth/context/AuthContext";
import Checkout_provider from "@/features/checkout/context/CheckoutProvider";
import AboutUs from "@/pages/about-us-page/AboutUs";
import Customers from "@/pages/admin/Customers";
import Dashboard from "@/pages/admin/Dashboard";
import OrderDetails from "@/pages/admin/OrderDetails";
import Orders from "@/pages/admin/Orders";
import NewProductForm from "@/features/admin/product-form/NewProductForm";
import ProductsAdmin from "@/pages/admin/ProductsAdmin";
import ProductsListing from "@/pages/products-listing/ProductsListing";
import ProductsListingProvider from "@/features/products-listing/context/ProductsListingProvider";
import Checkout_page from "@/pages/checkout/CheckoutPage";
import ShopPage from "@/pages/shop/ShopPage";
import Contact_page from "@/pages/contact-page/ContactPage";
import Home from "@/pages/home/Home.jsx";
import AdminLayout from "@/pages/layout/AdminLayout";
import MainLayout from "@/pages/layout/MainLayout";
import OrderSuccessfull from "@/pages/order-successful/OrderSuccessful";
import ProductDetailsPage from "@/pages/product-details/ProductDetailsPage";
import WishlistPage from "@/pages/wishlist/WishlistPage";
import { Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Auth_popup from "@/features/auth/components/AuthPopup";

const App = () => {
  const { is_loading } = useAuthContext();

  if (is_loading) {
    return <LoadingScreen />;
  }

  return (
    <div className="app">
      <ToastContainer position="top-right" autoClose={3000} />

      <Custom_message_toast />
      <QuickViewPopup />

      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route
            path="/product_detials/:productSlug"
            element={<ProductDetailsPage />}
          />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/contact-us" element={<Contact_page />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route
            path="/categories/:categorySlug"
            element={
              <ProductsListingProvider>
                <ProductsListing />
              </ProductsListingProvider>
            }
          />
          <Route
            path="/shop/:categorySlug"
            element={
              <ProductsListingProvider>
                <ProductsListing />
              </ProductsListingProvider>
            }
          />

          <Route path="/order-success" element={<OrderSuccessfull />} />
        </Route>

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="orders" element={<Orders />} />
          <Route path="products" element={<ProductsAdmin />} />
          <Route path="products/add_new_product" element={<NewProductForm />} />
          <Route
            path="products/add_new_product/:product_id"
            element={<NewProductForm />}
          />
          <Route path="customers" element={<Customers />} />
          <Route path="orders/order/:orderId" element={<OrderDetails />} />
        </Route>
        <Route
          path="/checkout"
          element={
            <Checkout_provider>
              <Checkout_page />
            </Checkout_provider>
          }
        />
      </Routes>

      <Scroll_button />
      <Cart_popup />
      <Auth_popup />
      <UserProfilePopup />
    </div>
  );
};

export default App;
