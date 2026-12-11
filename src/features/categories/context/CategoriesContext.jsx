import { createContext, useContext } from "react";

// Create Categories Context
export const CategoriesContext = createContext(null);

export const useCategoriesContext = () => {
  const Context = useContext(CategoriesContext);
  if (!Context) {
    throw new Error(
      "useCategoriesContext must be used within CategoriesProvider",
    );
  }
  return Context;
};
