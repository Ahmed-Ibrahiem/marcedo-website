import { useEffect, useMemo, useState } from "react";
import {
  getProductReviews,
  getProductRatings,
} from "@/features/products/services/ProductDetailsServices";
import { ReviewsContext } from "@/features/reviews/context/ReviewsContext";

const ReviewsProvider = ({ productData, children }) => {
  const [productReviews, setProductReviews] = useState(null);
  const [productRatings, setProductRatings] = useState(null);

  useEffect(() => {
    if (!productData) return;
    const getReviews = async () => {
      const reviews = await getProductReviews(productData.id);
      // if (!reviews) return;
      setProductReviews(reviews ?? []);
    };

    const getRatings = async () => {
      const ratings = await getProductRatings(productData.id);
      if (!ratings) return;
      setProductRatings(ratings);
    };

    getReviews();
    getRatings();
  }, [productData]);

  const value = useMemo(
    () => ({
      productData,
      productReviews,
      productRatings,
    }),
    [productData, productReviews, productRatings],
  );

  return (
    <ReviewsContext.Provider value={value}>{children}</ReviewsContext.Provider>
  );
};

export default ReviewsProvider;
