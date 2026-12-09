import { createContext, useContext } from "react";

export const ProductsTableControlContext = createContext(null);

export const useProductsTableControlContext = () => {
  const context = useContext(ProductsTableControlContext);
  if (!context) throw new Error("This must be used in provider");
  return context;
};
