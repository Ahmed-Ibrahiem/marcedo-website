import { createContext, useContext } from "react";

// Create Categories Context
export const ProductsListingContext = createContext(null);

export const useProductsListingContext = () => {
  const Context = useContext(ProductsListingContext);
  if (!Context) {
    throw new Error(
      "useProductsListingContext must be used within ProductsListingProvider",
    );
  }
  return Context;
};
