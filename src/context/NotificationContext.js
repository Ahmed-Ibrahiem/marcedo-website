import { createContext, useContext } from "react";

export const NotificationContext = createContext();

// Custom hook to use notification Context بسهولة
export const useNotificationContext = () => {
  const Context = useContext(NotificationContext);
  if (!Context) throw new Error("This must be used in provider");
  return Context;
};
