import React from "react";
import { motion } from "framer-motion";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import ProductSummary from "@/features/admin/product-form/steps/step5-components/ProductSummary";
import PriceAndInventorySummary from "@/features/admin/product-form/steps/step5-components/PriceAndInventorySummary";
import RelatedProducts from "@/features/admin/product-form/steps/step5-components/RelatedProducts";
import VisibilityAndMarketing from "@/features/admin/product-form/steps/step5-components/VisibilityAndMarketing";

const Step5 = ({ setCurrentStep, ...props }) => {
  return (
    <motion.section
      {...props}
      className="w-full min-h-full h-full text-sm flex-start-col gap-4 grow "
    >
      <ProductSummary setCurrentStep={setCurrentStep} />
      <PriceAndInventorySummary setCurrentStep={setCurrentStep} />
      <RelatedProducts />
      <VisibilityAndMarketing />
    </motion.section>
  );
};

const SkeletonLoading = () => {
  return (
    <div className="box-form-style max-w-full">
      <Skeleton width={100} height={15} />
      <Skeleton className="w-30! md:w-50!" height={35} />
    </div>
  );
};

export default React.memo(Step5);
