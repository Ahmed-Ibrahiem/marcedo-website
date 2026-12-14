import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";

// Shared UI that must be available on every page (kept static)
import Cart_popup from "@/features/cart/components/CartPopup";
import QuickViewPopup from "@/features/products/components/QuickViewPopup";
import UserProfilePopup from "@/features/auth/components/UserProfilePopup";
import Auth_popup from "@/features/auth/components/AuthPopup";
import Custom_message_toast from "@/components/ui/coming-soon/CustomMessageToast";
import LoadingScreen from "@/components/ui/loading/LoadingScreen";
import Scroll_button from "@/components/ui/ScrollButton";
import MainLayout from "@/pages/layout/MainLayout";
import Checkout_provider from "@/features/checkout/context/CheckoutProvider";
import ProductsListingProvider from "@/features/products-listing/context/ProductsListingProvider";

// Public pages: each one becomes its own chunk
const Home = lazy(() => import("@/pages/home/Home"));
const ShopPage = lazy(() => import("@/pages/shop/ShopPage"));
const ProductDetailsPage = lazy(
  () => import("@/pages/product-details/ProductDetailsPage"),
);
const ProductsListing = lazy(
  () => import("@/pages/products-listing/ProductsListing"),
);
const AboutUs = lazy(() => import("@/pages/about-us-page/AboutUs"));
const Contact_page = lazy(() => import("@/pages/contact-page/ContactPage"));
const WishlistPage = lazy(() => import("@/pages/wishlist/WishlistPage"));
const OrderSuccessfull = lazy(
  () => import("@/pages/order-successful/OrderSuccessful"),
);
const Checkout_page = lazy(() => import("@/pages/checkout/CheckoutPage"));

// Admin pages: never downloaded for normal visitors
const AdminLayout = lazy(() => import("@/pages/layout/AdminLayout"));
const Dashboard = lazy(() => import("@/pages/admin/Dashboard"));
const Orders = lazy(() => import("@/pages/admin/Orders"));
const OrderDetails = lazy(() => import("@/pages/admin/OrderDetails"));
const ProductsAdmin = lazy(() => import("@/pages/admin/ProductsAdmin"));
const Customers = lazy(() => import("@/pages/admin/Customers"));
const NewProductForm = lazy(
  () => import("@/features/admin/product-form/NewProductForm"),
);

// Listing page wrapped once so both routes share the same element
const listingElement = (
  <ProductsListingProvider>
    <ProductsListing />
  </ProductsListingProvider>
);

const App = () => {
  return (
    <div className="app">
      <ToastContainer position="top-right" autoClose={3000} />

      <Custom_message_toast />
      <QuickViewPopup />

      {/* Suspense shows the fallback while a lazy page chunk is downloading */}
      <Suspense fallback={<LoadingScreen />}>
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
            <Route path="/categories/:categorySlug" element={listingElement} />
            <Route path="/shop/:categorySlug" element={listingElement} />
            <Route path="/order-success" element={<OrderSuccessfull />} />
          </Route>

          {/* AdminLayout itself waits for auth and checks the admin role */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="orders" element={<Orders />} />
            <Route path="products" element={<ProductsAdmin />} />
            <Route
              path="products/add_new_product"
              element={<NewProductForm />}
            />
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
      </Suspense>

      <Scroll_button />
      <Cart_popup />
      <Auth_popup />
      <UserProfilePopup />
    </div>
  );
};

export default App;