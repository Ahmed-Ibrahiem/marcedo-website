import { createContext, useContext } from "react";

export const ReviewsContext = createContext(null);

export const useReviewsContext = () => {
  const context = useContext(ReviewsContext);
  if (!context) {
    throw new Error("reviewsContext context must culled in Reviews Provider");
  }

  return context;
};
