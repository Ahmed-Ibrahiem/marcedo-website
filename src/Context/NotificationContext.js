import { createContext, useContext } from "react";

export const NotificationContext = createContext();

// Custom hook to use notification context بسهولة
export const useNotificationContext = () => {
  const context = useContext(NotificationContext);
  if (!context) throw new Error("This must be used in provider");
  return context;
};
