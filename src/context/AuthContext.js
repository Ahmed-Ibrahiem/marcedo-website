import { createContext, useContext } from "react";

// Create a Context for authentication
export const AuthContext = createContext();

// Custom hook to access auth Context
export const useAuthContext = () => {
  return useContext(AuthContext);
};
