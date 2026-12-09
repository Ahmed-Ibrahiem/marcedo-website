import { createContext, useContext } from "react";

export const ProductDetailsContext = createContext(null);

export const useProductDetailsContext = () => {
  const context = useContext(ProductDetailsContext);
  if (!context) throw new Error("This must be used in provider");
  return context;
};
