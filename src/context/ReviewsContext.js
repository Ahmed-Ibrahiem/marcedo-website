import { createContext, useContext } from "react";

export const ReviewsContext = createContext(null);

export const useReviewsContext = () => {
  const Context = useContext(ReviewsContext);
  if (!Context) {
    throw new Error("reviewsContext Context must culled in Reviews Provider");
  }

  return Context;
};
