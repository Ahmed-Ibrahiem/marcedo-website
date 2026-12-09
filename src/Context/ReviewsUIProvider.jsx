import { useState } from "react";
import { ReviewsUIContext } from "./ReviewsUIContext";

const ReviewsUIProvider = ({ children }) => {
  const [userRated, setUserRated] = useState(-1);
  const [isClicked, setIsClicked] = useState(false);
  const [isUserRated, setIsUserRated] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [isOpenReviewForm, setIsOpenReviewForm] = useState(false);

  return (
    <ReviewsUIContext.Provider
      value={{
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
      }}
    >
      {children}
    </ReviewsUIContext.Provider>
  );
};

export default ReviewsUIProvider;
