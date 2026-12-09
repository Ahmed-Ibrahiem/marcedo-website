import { createContext, useContext } from "react";

export const FavoriteContext = createContext([]);

export const useFavoriteContext = () => {
  const Context = useContext(FavoriteContext);
  if (!Context) throw new Error("This must be used in provider");
  return Context;
};
