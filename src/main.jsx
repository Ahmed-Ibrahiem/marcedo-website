import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./animations/custom-animation.css";
import { BrowserRouter } from "react-router-dom";
import QuickViewPopupsProvider from "@/features/products/context/QuickViewPopupsProvider";
import NotificationProvider from "@/context/NotificationProvider";
import App from "@/App";
import FavoriteProvider from "@/features/favorites/context/FavoriteMenuProvider";
import CartMenuProvider from "@/features/cart/context/CartMenuProvider";
import Auth_provider from "@/features/auth/context/AuthProvider";
// import { seedAllData } from "./services/seedData.js";

// seedAllData()

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Auth_provider>
        <QuickViewPopupsProvider>
          <CartMenuProvider>
            <NotificationProvider>
              <FavoriteProvider>
                <App />
              </FavoriteProvider>
            </NotificationProvider>
          </CartMenuProvider>
        </QuickViewPopupsProvider>
      </Auth_provider>
    </BrowserRouter>
  </StrictMode>,
);
