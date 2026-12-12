// SelectionCheckbox.jsx
import { useProductsTableControlContext } from "@/features/admin/products/context/ProductsTableContext";
import React from "react";

const SelectionCheckbox = ({ productId, style }) => {
  const { handleSelectedProducts, selectedProductsIds } =
    useProductsTableControlContext();

  return (
    <input
      checked={selectedProductsIds.includes(productId)}
      onChange={() => handleSelectedProducts(productId)}
      type="checkbox"
      className={`w-5! h-5! z-20 border-gray-300! checkbox ${style || ""}`}
    />
  );
};

export default React.memo(SelectionCheckbox);
