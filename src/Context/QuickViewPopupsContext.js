import { createContext, useContext } from "react";

export const QuickViewPopupContext = createContext();

export const useQuickViewPopupContext = () => {
  const context = useContext(QuickViewPopupContext);
  if (!context) throw new Error("This must be used in provider");
  return context;
};
