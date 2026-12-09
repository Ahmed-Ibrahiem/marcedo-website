import { createContext, useContext } from "react";

export const QuickViewPopupContext = createContext();

export const useQuickViewPopupContext = () => {
  const Context = useContext(QuickViewPopupContext);
  if (!Context) throw new Error("This must be used in provider");
  return Context;
};
