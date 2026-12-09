import { useState } from "react";
import { QuickViewPopupContext } from "./QuickViewPopupsContext";

const QuickViewPopupsProvider = ({ children }) => {
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [productData, setProductData] = useState(null);

  const value = {
    isQuickViewOpen,
    productData,
    setIsQuickViewOpen,
    setProductData,
  };
  return (
    <QuickViewPopupContext.Provider value={value}>
      {children}
    </QuickViewPopupContext.Provider>
  );
};

export default QuickViewPopupsProvider;
