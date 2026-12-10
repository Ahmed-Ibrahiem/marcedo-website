import { createContext, useContext } from "react";

export const ProductDetailsContext = createContext(null);

export const useProductDetailsContext = () => {
  const Context = useContext(ProductDetailsContext);
  if (!Context) throw new Error("This must be used in provider");
  return Context;
};
