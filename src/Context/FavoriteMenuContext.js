import { createContext, useContext } from "react";

export const FavoriteContext = createContext([]);

export const useFavoriteContext = () => {
  const context = useContext(FavoriteContext);
  if (!context) throw new Error("This must be used in provider");
  return context;
};
