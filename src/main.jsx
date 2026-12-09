import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./animations/custom-animation.css";
import { BrowserRouter } from "react-router-dom";
import Auth_provider from "@/context/AuthProvider";
import QuickViewPopupsProvider from "@/context/QuickViewPopupsProvider";
import CartMenuProvider from "@/context/CartMenuProvider";
import NotificationProvider from "@/context/NotificationProvider";
import FavoriteProvider from "@/context/FavoriteMenuProvider";
import App from "@/App";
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
