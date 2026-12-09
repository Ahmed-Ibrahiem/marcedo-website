import { createContext, useContext } from "react";

// Contexts/ReviewsUIContext.jsx
export const ReviewsUIContext = createContext(null);

export const useReviewsUIContext = () => {
  const Context = ReviewsUIContext;
  if (!Context) {
    throw new Error(
      "reviewsUIContext Context must culled in ReviewsUIProvider",
    );
  }

  return useContext(Context);
};
