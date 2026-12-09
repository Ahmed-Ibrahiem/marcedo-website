import { createContext, useContext } from "react";

// Create Categories Context
export const CategoriesContext = createContext(null);

export const useCategoriesContext = () => {
  const context = useContext(CategoriesContext);
  if (!context) {
    throw new Error(
      "useCategoriesContext must be used within CategoriesProvider",
    );
  }
  return context;
};
