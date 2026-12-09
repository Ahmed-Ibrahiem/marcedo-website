import { createContext, useContext } from "react";

// contexts/ReviewsUIContext.jsx
export const ReviewsUIContext = createContext(null);

export const useReviewsUIContext = () => {
  const context = ReviewsUIContext;
  if (!context) {
    throw new Error(
      "reviewsUIContext context must culled in ReviewsUIProvider",
    );
  }

  return useContext(context);
};
