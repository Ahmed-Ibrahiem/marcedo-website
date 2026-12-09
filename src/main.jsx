import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./animations/custom-animation.css";
import { BrowserRouter } from "react-router-dom";
import Auth_provider from "@/Context/AuthProvider";
import QuickViewPopupsProvider from "@/Context/QuickViewPopupsProvider";
import CartMenuProvider from "@/Context/CartMenuProvider";
import NotificationProvider from "@/Context/NotificationProvider";
import FavoriteProvider from "@/Context/FavoriteMenuProvider";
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
