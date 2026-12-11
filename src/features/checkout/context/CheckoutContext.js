import { createContext, useContext } from "react";

export const CheckoutContext = createContext(null);

export const useCheckoutContext = () => {
  const Context = useContext(CheckoutContext);
  if (!Context) throw new Error("This must be used in provider");
  return Context;
};
