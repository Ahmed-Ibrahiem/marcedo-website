import { createContext, useContext } from "react";

export const PaginationContext = createContext();

// Custom hook to easily access pagination Context
export const usePavigationContext = () => {
  return useContext(PaginationContext);
};
