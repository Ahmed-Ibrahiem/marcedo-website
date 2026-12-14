import { ReviewsUIContext } from "@/features/reviews/context/ReviewsUIContext";
import { useMemo, useState } from "react";

const ReviewsUIProvider = ({ children }) => {
  const [userRated, setUserRated] = useState(-1);
  const [isClicked, setIsClicked] = useState(false);
  const [isUserRated, setIsUserRated] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [isOpenReviewForm, setIsOpenReviewForm] = useState(false);

  const value = useMemo(
    () => ({
      userRated,
      setUserRated,
      isClicked,
      setIsClicked,
      isUserRated,
      setIsUserRated,
      currentStep,
      setCurrentStep,
      isOpenReviewForm,
      setIsOpenReviewForm,
    }),
    [userRated, isClicked, isUserRated, currentStep, isOpenReviewForm],
  );

  return (
    <ReviewsUIContext.Provider value={value}>{children}</ReviewsUIContext.Provider>
  );
};

export default ReviewsUIProvider;