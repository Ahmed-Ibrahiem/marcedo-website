import { createContext, useContext } from "react";

export const ProductsTableControlContext = createContext(null);

export const useProductsTableControlContext = () => {
  const Context = useContext(ProductsTableControlContext);
  if (!Context) throw new Error("This must be used in provider");
  return Context;
};
