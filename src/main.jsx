import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./animations/custom-animation.css";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import FavoriteProvider from "./Context/FavoriteMenuProvider.jsx";
import CartMenuProvider from "./Context/CartMenuProvider.jsx";
import Auth_provider from "./Context/AuthProvider.jsx";
import QuickViewPopupsProvider from "./Context/QuickViewPopupsProvider.jsx";
import NotificationProvider from "./Context/NotificationProvider.jsx";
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
