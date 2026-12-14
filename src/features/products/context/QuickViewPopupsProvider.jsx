import { QuickViewPopupContext } from "@/features/products/context/QuickViewPopupsContext";
import { useMemo, useState } from "react";

const QuickViewPopupsProvider = ({ children }) => {
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [productData, setProductData] = useState(null);

  const value = useMemo(
    () => ({
      isQuickViewOpen,
      productData,
      setIsQuickViewOpen,
      setProductData,
    }),
    [isQuickViewOpen, productData],
  );

  return (
    <QuickViewPopupContext.Provider value={value}>
      {children}
    </QuickViewPopupContext.Provider>
  );
};

export default QuickViewPopupsProvider;
