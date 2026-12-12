import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { UpdateFavoriteStorage } from "@/services/UpdateLocalStorage";
import SuccessToast from "@/components/ui/SuccessToast";
import { FavoriteContext } from "@/features/favorites/context/FavoriteMenuContext";
import { readStorage } from "@/utils/readStorage";

const FavoriteProvider = ({ children }) => {
  // Lazy initializer: reads from localStorage once, and falls back to [] safely
  const [favoriteItems, setFavoriteItems] = useState(() =>
    readStorage("FavoriteStorage", []),
  );

  // Create function to remove the favorite product from favoriteItems menu
  const removeFromFavorites = (data) => {
    setFavoriteItems((prev) => prev.filter((item) => item.id !== data.id));
  };

  // Create function to add the favorite product to favoriteItems menu
  const addToFavorites = (data) => {
    setFavoriteItems((prev) => [...prev, data]);
  };

  // Handle adding and removing a product in the favoriteItems menu
  const handleFavoriteItems = (data) => {
    // If the product is not in the favorites yet, add it
    const item = favoriteItems.find((pro) => pro.id === data.id);
    if (!item) {
      addToFavorites(data);
      toast(
        <SuccessToast message={"The product has been added to wishlist "} />,
      );
    }
    // If the product is already in the favorites, remove it
    else {
      removeFromFavorites(data);
      toast(
        <SuccessToast message={"The Product Has Been Deleted From Wishlist"} />,
      );
    }
  };

  // Update Local Storage when favoriteItems has changed
  useEffect(() => {
    UpdateFavoriteStorage(favoriteItems);
  }, [favoriteItems]);

  const value = {
    favoriteItems,
    handleFavoriteItems,
  };

  return (
    <FavoriteContext.Provider value={value}>
      {children}
    </FavoriteContext.Provider>
  );
};

export default FavoriteProvider;
