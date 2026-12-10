import { QuickViewPopupContext } from "@/features/products/context/QuickViewPopupsContext";
import { useState } from "react";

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
