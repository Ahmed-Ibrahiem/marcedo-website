import React from "react";

import SocialMediaActions from "./components/SocialMediaActions";
import ProductBasicInfo from "./components/ProductBasicInfo";
import OurFeatures from "./components/OurFeatures";
import ProductVariants from "./components/ProductVariants";
import ProductShipping from "./components/ProductShipping";
import ProductActions from "./components/ProductActions";
import { useProductDetailsContext } from "../../context/ProductDetailsContext";

const ProductInfo = ({ productData }) => {
  const {
    selectedOptions,
    setSelectedOptions,
    productVariants,
    validOptions,
    updateValidOptions,
  } = useProductDetailsContext();
  return (
    <>
      <div className="w-full lg:pl-10 flex flex-col gap-7.5 mt-12.5 lg:mt-0">
        <ProductBasicInfo productData={productData} />

        {/* Start select options */}
        <ProductVariants
          productVariants={productVariants}
          selectedOptions={selectedOptions}
          setSelectedOptions={setSelectedOptions}
          updateValidOptions={updateValidOptions}
          validOptions={validOptions}
        />

        {/* Start Actions Btn */}
        <ProductActions productData={productData} />

        {/* Start social media actions */}
        <SocialMediaActions />

        {/* Start Product Features */}
        <OurFeatures />

        {/* Start Order info */}
        <ProductShipping productData={productData} />
      </div>
    </>
  );
};

export default React.memo(ProductInfo);
