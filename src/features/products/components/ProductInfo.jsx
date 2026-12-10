import { useProductDetailsContext } from "@/features/products/context/ProductDetailsContext";
import OurFeatures from "@/features/products/components/OurFeatures";
import ProductActions from "@/features/products/components/ProductActions";
import ProductBasicInfo from "@/features/products/components/ProductBasicInfo";
import ProductShipping from "@/features/products/components/ProductShipping";
import ProductVariants from "@/features/products/components/ProductVariants";
import SocialMediaActions from "@/features/products/components/SocialMediaActions";
import React from "react";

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
