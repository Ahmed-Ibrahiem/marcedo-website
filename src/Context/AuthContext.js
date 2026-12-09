import { createContext, useContext } from "react";

// Create a context for authentication
export const AuthContext = createContext();

// Custom hook to access auth context
export const useAuthContext = () => {
  return useContext(AuthContext);
};
