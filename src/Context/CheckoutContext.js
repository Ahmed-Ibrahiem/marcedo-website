import { createContext, useContext } from "react";

export const CheckoutContext = createContext(null);

export const useCheckoutContext = () => {
  const context = useContext(CheckoutContext);
  if (!context) throw new Error("This must be used in provider");
  return context;
};
